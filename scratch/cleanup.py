import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    html = f.read()

# Replace Lamatic with ZTverse Studios
html = re.sub(r'Lamatic GenAi - Webflow HTML Website Template', 'ZTverse Studios ', html, flags=re.IGNORECASE)
html = re.sub(r'Lamatic GenAi', 'ZTverse Studios', html, flags=re.IGNORECASE)
html = re.sub(r'Lamatic\u2019s', 'ZTverse Studios\'', html, flags=re.IGNORECASE)
html = re.sub(r'Lamatic\'s', 'ZTverse Studios\'', html, flags=re.IGNORECASE)
html = re.sub(r'Lamatic', 'ZTverse Studios', html, flags=re.IGNORECASE)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(html)
