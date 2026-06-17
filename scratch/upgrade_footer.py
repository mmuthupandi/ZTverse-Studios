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
        
        # 1. Let's make the absolute parent wrappers entirely white
        for section in soup.find_all('footer'):
            section['style'] = "background-color: #ffffff !important; border-top: 1px solid #eaeaea;"
            changed = True
            
        # There's also footer-bottom-block and footer-bottom-wrap
        for wrap in soup.find_all('div', class_=lambda c: c and 'footer' in c):
            # We want to make sure no intermediate wrapper has that gray background
            if 'footer-bottom-block' in wrap.get('class', []) or 'footer-bottom-wrap' in wrap.get('class', []) or 'footer-bottom-bg' in wrap.get('class', []):
                wrap['style'] = "background-color: #ffffff !important;"
                changed = True
        
        # 2. Fix the grid and cards
        grids = soup.find_all('div', class_=lambda c: c and 'footer-section-grid' in c)
        for grid in grids:
            # Nice responsive 3-column layout without aggressive gaps
            grid['style'] = "display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 40px; width: 100%; align-items: start; padding-bottom: 40px;"
            
            cards = grid.find_all('div', recursive=False)
            for card in cards:
                # Force the individual cards to have no background and no border radius,
                # so they look like simple columns rather than disjointed floating boxes.
                card['style'] = "background-color: transparent !important; box-shadow: none !important; border: none !important; padding: 0 !important; margin: 0 !important;"
                
            # The social media wrapper should also be transparent
            socials = grid.find('div', class_='footer-social-media-wrapper')
            if socials:
                socials['style'] = "background-color: transparent !important; box-shadow: none !important; padding-top: 20px; border: none !important;"
            
            changed = True
            
        if changed:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Upgraded footer in {filename}")

print("Done upgrading footer.")
