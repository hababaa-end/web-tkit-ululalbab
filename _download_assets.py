import urllib.request
import ssl
import os
import re

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    'Accept': '*/*'
}

IMG_DIR = r'D:\Project\web-tkit-ululalbab\assets\images'
os.makedirs(IMG_DIR, exist_ok=True)

def download_file(url, dest_path, timeout=12):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
        data = resp.read()
    if len(data) < 2000:
        raise ValueError(f'Too small ({len(data)} bytes)')
    with open(dest_path, 'wb') as f:
        f.write(data)
    return len(data)

# 1. Download official JSIT Indonesia logo
jsit_saved = False
jsit_hosts = [
    ('sditalhudawonogiri.sch.id', '/blog/2022/06/04/logo-resmi-jsit-indonesia/'),
    ('jsit.id', '/'),
    ('jsit.id', '/halaman/7/logo-logo'),
    ('websitedulu.jsit.id', '/'),
]
for host, path in jsit_hosts:
    if jsit_saved:
        break
    url = 'https://' + host + path
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        html = urllib.request.urlopen(req, timeout=8, context=ctx).read().decode('utf-8', 'ignore')
        found = re.findall(r'https?://[^\s"\'<>]+\.(?:png|webp|jpg)', html, re.I)
        cands = [u for u in found if ('jsit' in u.lower() or 'logo' in u.lower()) and 'favicon' not in u.lower() and '150x150' not in u.lower()]
        print(f'{host}: {len(cands)} candidates')
        for c in cands[:8]:
            try:
                ext = '.png' if '.png' in c.lower() else ('.webp' if '.webp' in c.lower() else '.jpg')
                out = os.path.join(IMG_DIR, 'logo-jsit' + ext)
                sz = download_file(c, out, timeout=8)
                print(f'  JSIT OK -> {out} ({sz} bytes) from {c}')
                jsit_saved = True
                break
            except Exception as e:
                print('  cand err:', e)
    except Exception as e:
        print(f'Host err {host}: {e}')

# 2. Download curated Pexels photos by ID
pexels_ids = {
    'hero-kids.jpg':          (39722501, 1200),
    'about-learning.jpg':     (8441840, 1000),
    'gallery-drawing.jpg':    (7415985, 900),
    'gallery-painting.jpg':   (8612967, 900),
    'gallery-blocks.jpg':     (8535193, 900),
    'gallery-quran.jpg':      (30253163, 900),
    'gallery-playground.jpg': (16850890, 900),
    'gallery-outdoor.jpg':    (35107543, 900),
    'facility-class.jpg':     (17670369, 900),
    'facility-play.jpg':      (19875334, 900),
    'facility-lego.jpg':      (5435599, 900),
    'facility-perform.jpg':   (13181131, 900),
    'avatar-kepsek.jpg':      (39310500, 400),
    'avatar-guru1.jpg':       (41548631, 400),
    'avatar-guru2.jpg':       (4490420, 400),
    'avatar-guru3.jpg':       (32711399, 400),
    'avatar-guru4.jpg':       (6937753, 400),
    'avatar-yayasan.jpg':     (36298150, 400),
    'avatar-parent1.jpg':     (6937750, 400),
    'avatar-parent2.jpg':     (12023785, 400),
    'avatar-parent3.jpg':     (40392021, 400),
}

base = 'https://' + 'images.pexels.com' + '/photos/'
for fname, (pid, width) in pexels_ids.items():
    dest = os.path.join(IMG_DIR, fname)
    url = f'{base}{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w={width}'
    try:
        sz = download_file(url, dest, timeout=12)
        print(f'OK  {fname:24s} ({sz:,} bytes)')
    except Exception as e:
        print(f'ERR {fname:24s} -> {e}')
