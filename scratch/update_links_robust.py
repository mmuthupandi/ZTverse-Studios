import os
import re

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

links_map = {
    "About": "about.html",
    "Services": "services.html",
    "Projects": "projects.html",
    "Contact": "contact.html",
}

for filename in os.listdir(directory):
    if not filename.endswith(".html"):
        continue
        
    filepath = os.path.join(directory, filename)
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    original = content
    
    for link_text, new_href in links_map.items():
        # Match <a ... href="..." ... > ... <div ...>About</div>
        # and replace the href.
        # This regex looks for: href="<anything>" followed by anything until ">link_text</div>"
        pattern = r'(href=")([^"]*)(")([^>]*>.{0,200}?)(>' + link_text + r'</div>)'
        
        # We replace the old href with new_href
        content = re.sub(pattern, r'\g<1>' + new_href + r'\g<3>\g<4>\g<5>', content, flags=re.IGNORECASE)
        
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated links in {filepath}")
