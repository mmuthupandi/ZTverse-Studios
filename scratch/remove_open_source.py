import os
from bs4 import BeautifulSoup

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

# We want to remove the Open Source link from all html files
for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            html = f.read()
            
        soup = BeautifulSoup(html, 'html.parser')
        
        # Find all a tags containing "Open Source"
        # It's usually inside <div class="text-regular">Open Source</div> which is inside <a>
        changed = False
        nav_links = soup.find_all('a', class_=lambda c: c and 'secondary-button' in c)
        
        for a in nav_links:
            if 'Open Source' in a.get_text():
                # Make sure it's actually in the nav menu, not somewhere else
                # The nav menu has role="navigation" or class "nav-menu"
                parent = a.find_parent('div', class_='nav-menu')
                if parent:
                    a.decompose()
                    changed = True
                    
        if changed:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Removed Open Source from {filename}")

print("Done removing Open Source.")
