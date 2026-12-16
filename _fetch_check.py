import urllib.request
import re
import json

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}

def fetch(url):
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=15) as r:
        return r.read().decode('utf-8', 'ignore')

for u in ['https://jsit.id/', 'https://jsit.id/halaman/7/logo-logo', 'https://sditalhudawonogiri.sch.id/blog/2022/06/04/logo-resmi-jsit-indonesia/']:
    try:
        html = fetch(u)
        imgs = re.findall(r'(?:src|href)=["\']([^"\']+(?:\.png|\.svg|\.jpg|\.webp|logo)[^"\']*)["\']', html, re.I)
        print("===", u, "===")
        for img in sorted(set(imgs))[:30]:
            if any(k in img.lower() for k in ['logo', 'jsit', 'upload', 'media', 'wp-content']):
                print("  ", img)
    except Exception as e:
        print("ERR", u, e)
