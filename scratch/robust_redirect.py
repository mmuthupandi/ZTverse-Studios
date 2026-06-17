import os
from bs4 import BeautifulSoup

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

contact_texts = [
    'explore projects',
    'contact us',
    'build now',
    'explore all',
    'start risk free',
    'start risk-free',
    'start project'
]

for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            html = f.read()
            
        soup = BeautifulSoup(html, 'html.parser')
        changed = False
        
        for a in soup.find_all('a'):
            # Normalize whitespace: replaces all \n, \t, \xa0 with single spaces
            text = ' '.join(a.get_text().split()).lower()
            
            for target in contact_texts:
                if target in text:
                    # Found it! Update href to contact.html
                    if a.get('href') != 'contact.html':
                        a['href'] = 'contact.html'
                        changed = True
                    break
                    
        if changed:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Updated redirects in {filename}")

print("Done.")
