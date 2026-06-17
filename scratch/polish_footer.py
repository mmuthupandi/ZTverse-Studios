import os
from bs4 import BeautifulSoup

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            html = f.read()
            
        soup = BeautifulSoup(html, 'html.parser')
        changed = False
        
        # 1. Fix the footer background so it's unified and clean (White)
        footer = soup.find('footer')
        if footer:
            footer['style'] = "background-color: #ffffff; border-top: 1px solid #f0f0f0; padding-top: 60px;"
            changed = True
            
        # 2. Fix the grid layout
        grids = soup.find_all('div', class_=lambda c: c and 'footer-section-grid' in c)
        for grid in grids:
            # A clean 3-column layout. The left column (logo) gets 2 fractions of space, the others get 1.
            grid['style'] = "display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 60px; width: 100%; align-items: start;"
            
            # Remove any inline styles from footer cards to let them flow naturally
            cards = grid.find_all('div', recursive=False)
            for card in cards:
                if 'style' in card.attrs:
                    del card['style']
            changed = True
            
        # 3. Clean up the bottom bar (remove Style Guide, Changelog, Licensing)
        # They are in footer-card-menu-botttom or footer-copyright-left-block
        bottom_left = soup.find('div', class_='footer-copyright-left-block')
        if bottom_left:
            bottom_left.decompose()
            changed = True
            
        # Center the copyright text
        bottom_flex = soup.find('div', class_='footer-bottom-flex')
        if bottom_flex:
            bottom_flex['style'] = "display: flex; justify-content: center; align-items: center; padding: 24px 0;"
            changed = True
            
        # 4. Remove any weird fills or borders in the left card
        # footer-fill t, footer-fill
        fills = soup.find_all('div', class_=lambda c: c and 'footer-fill' in c)
        for fill in fills:
            fill.decompose()
            changed = True

        # Make social media block blend cleanly
        socials = soup.find('div', class_='footer-social-media-wrapper')
        if socials:
            socials['style'] = "margin-top: 24px; padding: 0; border: none; background: transparent;"
            changed = True
            
        if changed:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Polished footer in {filename}")

print("Done polishing footer site-wide.")
