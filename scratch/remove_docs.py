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
                    
        for a in soup.find_all('a'):
            # get_text returns the text. We split and join to eliminate newlines, spaces, &nbsp;, etc.
            text = ' '.join(a.get_text().split()).lower()
            if 'read the docs' in text:
                a.decompose()
                changed = True
        
        # Also look in regular buttons just in case
        for btn in soup.find_all('button'):
            text = ' '.join(btn.get_text().split()).lower()
            if 'read the docs' in text:
                btn.decompose()
                changed = True
                
        # Look in divs with class button or something similar just in case they aren't anchor tags
        for div in soup.find_all('div', class_=lambda c: c and 'button' in c.lower()):
            text = ' '.join(div.get_text().split()).lower()
            if 'read the docs' in text:
                div.decompose()
                changed = True
                
        if changed:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Removed 'Read the docs' in {filename}")

print("Done.")
