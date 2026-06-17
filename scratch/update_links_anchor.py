import os
import re

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

# We'll use a regex that handles the anchor tags regardless of their internal spacing.
# The structure is: <a ... href="..." ... >...<div ...>About</div>...</a>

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
    
    # Let's find all <a href="..."> tags
    # and if they contain one of the link_texts inside them before the closing </a>
    # we replace the href.
    
    # We find <a ...> ... </a>
    # Actually, the non-greedy .*? works well if we isolate anchor tags.
    # Split content by "<a " and "</a>" to process each anchor individually.
    
    parts = content.split('<a ')
    new_parts = [parts[0]]
    changed = False
    
    for part in parts[1:]:
        # part starts right after '<a '
        # find the end of the anchor tag closing
        end_a = part.find('</a>')
        if end_a != -1:
            anchor_content = part[:end_a]
            rest = part[end_a:]
            
            # Check if one of our keys is in the text of the anchor content
            # We must be careful not to match random text. 
            # The text is strictly inside <div class="text-regular black-500">About</div>
            
            for key, val in links_map.items():
                if f'>{key}<' in anchor_content:
                    # We found the target anchor!
                    # Now replace the href inside anchor_content.
                    # anchor_content has the attributes up to '>' then the inner HTML.
                    # We just regex replace href="..."
                    new_anchor_content = re.sub(r'href="[^"]*"', f'href="{val}"', anchor_content, count=1)
                    if new_anchor_content != anchor_content:
                        anchor_content = new_anchor_content
                        changed = True
                    break
            
            new_parts.append('<a ' + anchor_content + rest)
        else:
            new_parts.append('<a ' + part)
            
    if changed:
        new_content = ''.join(new_parts)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated links in {filepath}")

