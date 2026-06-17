import os
import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

def clean_html(raw_html):
    cleanr = re.compile('<.*?>')
    return re.sub(cleanr, '', raw_html).replace('&nbsp;', ' ').strip()

print("=== HEADINGS ===")
for i in range(1, 4):
    for match in re.findall(f'<h{i}[^>]*>(.*?)</h{i}>', content):
        print(f"H{i}:", clean_html(match))

print("\n=== PARAGRAPHS ===")
for match in re.findall(r'<p[^>]*>(.*?)</p>', content):
    print("P:", clean_html(match))

print("\n=== DIVS WITH TEXT ===")
# Just find divs that have no nested tags (only text) to find simple labels
for match in re.findall(r'<div[^>]*>([^<]+)</div>', content):
    text = clean_html(match).strip()
    if text and len(text) > 2 and len(text) < 50:
        print("TXT:", text)
