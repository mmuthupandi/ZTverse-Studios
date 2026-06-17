import os
import re

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

# We'll replace the href attributes for the main navbar items in all HTML files
# The original links usually look like:
# <a aria-current="page" class="secondary-button w-inline-block w--current" ... href="/">
#   <div class="secondary-link-wrapper">
#     <div class="text-regular black-500">About</div>

# We will just write a regex that matches the anchor tags with specific text inside.

def update_links(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original = content
    
    # Using a simple replacement approach since the HTML is mostly on one line
    # Find '<a ... href="something"> ... About</div>'
    
    links = [
        ("About", "about.html"),
        ("Services", "services.html"),
        ("Projects", "projects.html"),
        ("Contact", "contact.html"),
    ]
    
    for link_text, new_href in links:
        # Regex to find an anchor tag containing our specific link_text in the secondary-link-wrapper
        # and replace its href.
        # This regex looks for `<a ... href="...">` then some stuff up to `>link_text<`
        pattern = r'(<a[^>]*href=")([^"]*)("[^>]*class="secondary-button[^>]*>.*?<div class="text-regular black-500[^"]*">)(' + link_text + r')(</div>)'
        
        # We need to use re.sub with a replacement function or group references
        content = re.sub(pattern, r'\g<1>' + new_href + r'\g<3>\g<4>\g<5>', content, flags=re.IGNORECASE)

    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated links in {filepath}")
        
for filename in os.listdir(directory):
    if filename.endswith(".html"):
        update_links(os.path.join(directory, filename))

