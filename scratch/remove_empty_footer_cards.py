import os
from bs4 import BeautifulSoup

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            html = f.read()
            
        soup = BeautifulSoup(html, 'html.parser')
        
        footer = soup.find('footer')
        if not footer:
            footer = soup.find('div', class_=lambda c: c and 'footer' in c.lower())
            
        if footer:
            changed = False
            # Find all footer-card divs
            cards = footer.find_all('div', class_=lambda c: c and 'footer-card' in c)
            for card in cards:
                # If it's a wrapper and it's practically empty (only whitespace/empty text)
                # But be careful not to delete footer-card-left which might have logos
                if 'footer-card-left' not in (card.get('class') or []):
                    # We just check if it has no text or if we decomposed its contents earlier
                    # Some cards might have an empty class list, but we matched 'footer-card'
                    if not card.get_text(strip=True):
                        # Empty! Remove it.
                        card.decompose()
                        changed = True
                        
            if changed:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(str(soup))
                print(f"Removed empty spaces in {filename}")

print("Done removing empty spaces.")
