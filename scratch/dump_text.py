import os
from bs4 import BeautifulSoup

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

print("=== HEADINGS ===")
for i in range(1, 4):
    for tag in soup.find_all(f'h{i}'):
        print(f"H{i}:", tag.text.strip())

print("\n=== PARAGRAPHS ===")
for tag in soup.find_all('p'):
    print("P:", tag.text.strip())

print("\n=== BUTTONS / TAGS ===")
for tag in soup.find_all('div', class_=lambda x: x and ('button' in x or 'tag' in x)):
    text = tag.text.strip()
    if text:
        print("BTN/TAG:", text)
