"""Stiahne fotky balení z obrazky_produktov.sql, vyreže obal (rembg) a uloží priehľadné WebP 1000x1000.

Použitie: python vyrez.py <shard> <pocet_shardov> <vystupny_priecinok>
Výstup: vyrez/<slug>.webp, povodne/<slug>.<ext>, manifest-<shard>.tsv
"""
import io, os, re, sys, time
import requests
from PIL import Image, ImageOps

SQL = os.path.join(os.path.dirname(__file__), '..', '..', 'supabase', 'data', 'obrazky_produktov.sql')
UA = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/131.0 Safari/537.36')
C, BOX = 1000, 800
START = time.time()
LIMIT = 150 * 60  # potom zabalí, čo stihol


def nacitaj_zoznam():
    txt = open(SQL, encoding='utf-8').read()
    return re.findall(r"\('([^']+)',\s*'(https?://[^']+)'\)", txt)


def kandidati(url):
    """Väčšie verzie tej istej fotky, od najväčšej. Pôvodná URL je vždy posledná."""
    k = []
    m = re.search(r'(media\.zooplus\.com/bilder/\d+/)(\d+)(/)', url)
    if m:
        k += [url.replace(m.group(0), f'{m.group(1)}{s}{m.group(3)}') for s in ('1600', '1000', '800')]
    if 'bbzoo.sk' in url and re.search(r'/_vyrn?_', url):
        base = re.sub(r'/_vyrn?_', '/', url)
        stem = re.sub(r'\.(webp|jpe?g|png)$', '', base)
        k += [stem + e for e in ('.jpg', '.png', '.webp', '.jpeg')]
    if '/user/shop/big/' in url:
        k.append(url.replace('/user/shop/big/', '/user/shop/orig/').split('?')[0])
    if 'yoggies.cz' in url and 'width=' in url:
        k.append(re.sub(r'width=\d+', 'width=1600', url))
    k.append(url)
    seen, out = set(), []
    for u in k:
        if u not in seen:
            seen.add(u); out.append(u)
    return out


def stiahni(s, url):
    try:
        t0 = time.time()
        with s.get(url, timeout=(5, 10), stream=True) as r:
            if r.status_code != 200:
                return None
            buf = io.BytesIO()
            for ch in r.iter_content(65536):
                buf.write(ch)
                if time.time() - t0 > 25 or buf.tell() > 25_000_000:
                    return None
        raw = buf.getvalue()
        if len(raw) < 2000:
            return None
        im = Image.open(io.BytesIO(raw)); im.load()
        return im, raw
    except Exception:
        return None


def najlepsia(s, url):
    best = None
    for u in kandidati(url):
        res = stiahni(s, u)
        time.sleep(0.3)
        if not res:
            continue
        im, raw = res
        if not best or im.width * im.height > best[0].width * best[0].height:
            best = (im, raw, u)
        if min(im.size) >= 1000:
            break
    return best


def zjednot_jas(rgba):
    """Jemne natiahne úrovne, ak je obal zašednutý. Odtieň nemení. Vráti (obrázok, upravené?)."""
    a = rgba.split()[3]
    l = rgba.convert('L')
    hist = [0] * 256
    for v, al in zip(l.getdata(), a.getdata()):
        if al > 200:
            hist[v] += 1
    n = sum(hist)
    if n < 1000:
        return rgba, False
    acc, p995 = 0, 255
    for v in range(256):
        acc += hist[v]
        if acc >= n * 0.995:
            p995 = v; break
    if p995 >= 235:
        return rgba, False
    gain = min(245 / max(p995, 1), 1.15)
    rgb = rgba.convert('RGB').point(lambda v: min(255, round(v * gain)))
    out = rgb.convert('RGBA'); out.putalpha(a)
    return out, True


def vyrez(im, session):
    from rembg import remove
    im = ImageOps.exif_transpose(im).convert('RGB')
    im = im.crop((1, 1, im.width - 1, im.height - 1))
    cut = remove(im, session=session)
    bb = cut.split()[3].point(lambda v: 255 if v > 40 else 0).getbbox()
    if not bb:
        return None, False
    cut = cut.crop(bb)
    cut, upravene = zjednot_jas(cut)
    s = min(BOX / cut.width, BOX / cut.height)
    cut = cut.resize((round(cut.width * s), round(cut.height * s)), Image.LANCZOS)
    can = Image.new('RGBA', (C, C), (0, 0, 0, 0))
    can.paste(cut, ((C - cut.width) // 2, (C - cut.height) // 2), cut)
    return can, upravene


def main():
    shard, pocet, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
    from rembg import new_session
    session = new_session('isnet-general-use')
    os.makedirs(f'{out}/vyrez', exist_ok=True); os.makedirs(f'{out}/povodne', exist_ok=True)
    s = requests.Session(); s.headers.update({'User-Agent': UA, 'Accept': 'image/avif,image/webp,image/*,*/*;q=0.8'})
    rows = [r for i, r in enumerate(nacitaj_zoznam()) if i % pocet == shard]
    man = open(f'{out}/manifest-{shard}.tsv', 'w', encoding='utf-8')
    man.write('slug\tzdroj_host\tpovodna_url\tpouzita_url\tsirka\tvyska\tstav\tjas_upraveny\n')
    for i, (slug, url) in enumerate(rows):
        host = re.sub(r'^https?://([^/]+).*', r'\1', url)
        if time.time() - START > LIMIT:
            print(f'::warning::shard {shard}: časový limit, spracovaných {i}/{len(rows)}', flush=True); break
        best = najlepsia(s, url)
        if not best:
            man.write(f'{slug}\t{host}\t{url}\t\t\t\tstiahnutie_zlyhalo\t\n'); continue
        im, raw, used = best
        ext = (im.format or 'png').lower().replace('jpeg', 'jpg')
        open(f'{out}/povodne/{slug}.{ext}', 'wb').write(raw)
        try:
            can, upr = vyrez(im, session)
        except Exception as e:
            can, upr = None, False
        if can is None:
            man.write(f'{slug}\t{host}\t{url}\t{used}\t{im.width}\t{im.height}\tvyrez_zlyhal\t\n'); continue
        can.save(f'{out}/vyrez/{slug}.webp', 'WEBP', quality=90, method=6)
        man.write(f'{slug}\t{host}\t{url}\t{used}\t{im.width}\t{im.height}\tok\t{int(upr)}\n')
        man.flush()
        if i % 50 == 0:
            print(f'::notice::shard {shard}: {i}/{len(rows)}', flush=True)
    man.close()


if __name__ == '__main__':
    main()
