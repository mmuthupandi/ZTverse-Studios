import os
import re

svg_desk = "data:image/svg+xml,%3Csvg width='240' height='40' viewBox='0 0 240 40' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='0' y='0' width='40' height='40' rx='10' fill='%23f03838'/%3E%3Ctext x='20' y='27' fill='white' font-family='sans-serif' font-size='20' font-weight='900' text-anchor='middle'%3EZT%3C/text%3E%3Ctext x='50' y='28' fill='%23111827' font-family='sans-serif' font-size='22' font-weight='bold'%3EZTverse Studios%3C/text%3E%3C/svg%3E"

svg_tab = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='0' y='0' width='40' height='40' rx='10' fill='%23f03838'/%3E%3Ctext x='20' y='27' fill='white' font-family='sans-serif' font-size='20' font-weight='900' text-anchor='middle'%3EZT%3C/text%3E%3C/svg%3E"

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    original = content
    
    # Desktop Navbar Logo
    content = re.sub(
        r'src="https://cdn\.prod\.website-files\.com/[^"]+Navbar[^"]+Logo\.svg"',
        f'src="{svg_desk}"',
        content,
        flags=re.IGNORECASE
    )
    
    # Tab Navbar Logo
    content = re.sub(
        r'src="https://cdn\.prod\.website-files\.com/[^"]+Brand%20Logo\.svg"',
        f'src="{svg_tab}"',
        content,
        flags=re.IGNORECASE
    )
    
    # Footer Logo
    content = re.sub(
        r'src="https://cdn\.prod\.website-files\.com/[^"]+Footer[^"]+Logo\.svg"',
        f'src="{svg_desk}"',
        content,
        flags=re.IGNORECASE
    )
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")
    else:
        print(f"No changes in {filepath}")

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

for filename in os.listdir(directory):
    if filename.endswith(".html"):
        process_file(os.path.join(directory, filename))
