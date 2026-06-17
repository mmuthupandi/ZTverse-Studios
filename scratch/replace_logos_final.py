import os
import re

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'
new_src = "images/ztverse_logo.png"

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    original = content
    
    # We want to replace the SVG data URIs with the actual image path.
    # The previous ones started with data:image/svg+xml,...
    content = re.sub(
        r'src="data:image/svg\+xml,[^"]*"',
        f'src="{new_src}"',
        content
    )
    
    # We might need to ensure the width is appropriate using an inline style, 
    # but webflow classes probably handle it. If the image looks too big, webflow css usually limits it.
    # Let's also add style="height: 32px;" just in case it blows up.
    # We'll target the img tag that has our new_src
    # Actually, the original svg had a height and width defined, or the img tag was sized by classes.
    # "navbar-logo desktob" and "footer-logo" have styling. We'll leave it as is.
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")
    else:
        print(f"No changes in {filepath}")

for filename in os.listdir(directory):
    if filename.endswith(".html"):
        process_file(os.path.join(directory, filename))
