import os
from bs4 import BeautifulSoup

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            html = f.read()
            
        soup = BeautifulSoup(html, 'html.parser')
        
        # 1. Fix grid layout
        grids = soup.find_all('div', class_='footer-section-grid')
        changed = False
        
        for grid in grids:
            # Overwrite the CSS class rules with a beautiful 3-column inline layout
            grid['style'] = "display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 40px; width: 100%;"
            
            # The left card might have grid column span logic in Webflow, let's clear its inline ID/Style if it restricts width
            left_card = grid.find('div', class_='footer-card-left')
            if left_card:
                left_card['style'] = "width: 100%;"
                
            changed = True
            
        # 2. Fix duplicate "Pricing" links
        # Find product column
        product_col = soup.find(string='Product')
        if product_col:
            card_menu = product_col.find_parent('div', class_='footer-card-item')
            if card_menu:
                links = card_menu.find_all('a')
                pricing_seen = False
                for link in links:
                    if 'Pricing' in link.get_text():
                        if pricing_seen:
                            link.decompose()
                            changed = True
                        else:
                            pricing_seen = True
                            
        # 3. Enhance overall footer background aesthetic (make it look premium)
        footer = soup.find('footer')
        if footer:
            footer['style'] = "background-color: #fafafa; border-top: 1px solid #eaeaea;"
            changed = True
                            
        if changed:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Improved footer in {filename}")

print("Done improving footer site-wide.")
