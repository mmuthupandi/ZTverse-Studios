import re
import os

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

match = re.search(r'<div class="nav-menu">(.*?)</div></div></nav>', text)
if match:
    print(match.group(1))
