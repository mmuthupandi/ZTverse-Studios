import os

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

start = text.find('<div id="w-node')
end = text.find('</div></div></div>', start) + len('</div></div></div>')
print(text[start:end])
