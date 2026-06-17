import os
import re
import urllib.parse

# The raw SVG strings
svg_desk_raw = """<svg width="240" height="70" viewBox="0 0 240 70" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(35, 35) rotate(-30)" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 0,0 C 20,-25 40,-25 40,0 C 40,25 20,25 0,0 C -20,-25 -40,-25 -40,0 C -40,25 -20,25 0,0 Z" />
    <path d="M 0,0 C 25,-20 25,20 0,0 C -25,-20 -25,20 0,0 Z" stroke-width="2" opacity="0.3"/>
  </g>
  <text x="80" y="40" font-family="system-ui, -apple-system, sans-serif" font-size="32" font-weight="900" fill="#000000" letter-spacing="1">ZTverse</text>
  <text x="85" y="60" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#000000" letter-spacing="4">&#8212; S T U D I O S &#8212;</text>
</svg>"""

svg_tab_raw = """<svg width="70" height="70" viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(35, 35) rotate(-30)" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 0,0 C 20,-25 40,-25 40,0 C 40,25 20,25 0,0 C -20,-25 -40,-25 -40,0 C -40,25 -20,25 0,0 Z" />
  </g>
</svg>"""

# URL encode them
svg_desk = "data:image/svg+xml," + urllib.parse.quote(svg_desk_raw)
svg_tab = "data:image/svg+xml," + urllib.parse.quote(svg_tab_raw)

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    original = content
    
    # We want to replace the previous SVG data URIs with the new ones.
    # The previous ones started with data:image/svg+xml,%3Csvg%20width%3D'240'
    # Wait, the previous script replaced the src with exact strings.
    # We can just use regex to match data:image/svg+xml... inside src=""
    
    # Desktop Navbar & Footer Logo (width='240')
    content = re.sub(
        r'src="data:image/svg\+xml,[^"]*240[^"]*"',
        f'src="{svg_desk}"',
        content
    )
    
    # Tab Navbar Logo (width='40')
    content = re.sub(
        r'src="data:image/svg\+xml,[^"]*40[^"]*"',
        f'src="{svg_tab}"',
        content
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
