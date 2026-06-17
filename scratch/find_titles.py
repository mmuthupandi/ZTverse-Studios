import os
import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

matches = re.findall(r'<h2 class="analysis-card-title">([^<]+)</h2>', text)
for m in matches:
    print(m)
