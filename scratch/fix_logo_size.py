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
        
        # Increase Navbar Logos size for both desktop and mobile
        for img in soup.find_all('img', class_=lambda c: c and 'navbar-logo' in c):
            # 220px is much larger and more legible on mobile, width: 100% helps it scale up
            img['style'] = "width: 100%; max-width: 240px; height: auto; object-fit: contain; margin-top: 5px;"
            changed = True
            
        # Increase Footer Logos size
        for img in soup.find_all('img', class_=lambda c: c and 'footer-logo' in c):
            img['style'] = "width: 100%; max-width: 280px; height: auto; object-fit: contain;"
            changed = True
            
        if changed:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Increased logo size in {filename}")

print("Done increasing logo sizes site-wide.")
