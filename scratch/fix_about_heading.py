import os

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html'
with open(filepath, 'r', encoding='utf-8') as f:
    html = f.read()

# Replace the heading tag
html = html.replace('Design it. Build it. Launch it.', 'Who We Are')

# Replace the description paragraph below it
html = html.replace('We create modern digital experiences that combine strategy, design, development, and AI innovation.', 'The principles that drive our team and shape our digital experiences.')

# There might also be a small badge text saying "Studio Services" or similar.
# Let's see if we can find it. The user said "Studio Services" but the text might have a span or div separating them.
# I will do a regex to catch "Studio" and "Services" in the badge area, or just replace them directly.
html = html.replace('>Studio<', '>About Us<')
html = html.replace('>Services<', '>Services<')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(html)
print("Updated text in about.html")
