import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    html = f.read()

# Replace src for the banner image
old_src = r'https://cdn\.prod\.website-files\.com/6a170127f862e8742c8293e5/6a170129f862e8742c829429_Banner%20Image%20\(1\)\.png'
new_src = 'images/dashboard_patched.png'

html = re.sub(old_src, new_src, html)

# Remove the srcset attribute specifically from this image tag. 
# We'll use a regex that matches the srcset property that contains the banner image URL
srcset_pattern = r'srcset="[^"]*6a170129f862e8742c829429[^"]*"'
html = re.sub(srcset_pattern, '', html)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(html)

print("Updated index.html to use patched dashboard image.")
