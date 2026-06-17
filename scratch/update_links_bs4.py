import os
from bs4 import BeautifulSoup

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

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
        html = f.read()
        
    soup = BeautifulSoup(html, 'html.parser')
    
    changed = False
    # Find all anchor tags
    for a in soup.find_all('a', class_='secondary-button'):
        # Check text inside
        text_div = a.find('div', class_='text-regular black-500')
        if text_div and text_div.text.strip() in links_map:
            new_href = links_map[text_div.text.strip()]
            if a.get('href') != new_href:
                a['href'] = new_href
                changed = True
                
    if changed:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(str(soup))
        print(f"Updated links in {filepath}")
