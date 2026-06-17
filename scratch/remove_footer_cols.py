import os
from bs4 import BeautifulSoup

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            html = f.read()
            
        soup = BeautifulSoup(html, 'html.parser')
        
        # Find the footer
        footer = soup.find('footer')
        if not footer:
            # Fallback if the tag is not <footer> but <div class="footer">
            footer = soup.find('div', class_=lambda c: c and 'footer' in c.lower())
            
        if footer:
            changed = False
            # Look for headers containing "Company" or "Resources"
            headers = footer.find_all(lambda tag: tag.name in ['div', 'h1', 'h2', 'h3', 'h4'] and tag.string and tag.string.strip() in ['Company', 'Resources'])
            
            for header in headers:
                # Find the wrapper card
                # In Webflow it's usually <div class="footer-card">
                card = header.find_parent('div', class_=lambda c: c and 'footer-card' in c)
                if card:
                    card.decompose()
                    changed = True
                    
            if changed:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(str(soup))
                print(f"Removed Company/Resources from {filename}")

print("Done cleaning footers site-wide.")
