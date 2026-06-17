import os
from bs4 import BeautifulSoup

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'
target_href = 'contact.html'

contact_texts = [
    'explore projects',
    'contact us',
    'build now',
    'explore all',
    'start risk free',
    'start project'
]

for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            html = f.read()
            
        soup = BeautifulSoup(html, 'html.parser')
        changed = False
        
        # Find all link blocks / buttons
        # In Webflow, buttons are usually <a> tags. Sometimes they have inner text divs.
        for a in soup.find_all('a'):
            text = a.get_text(strip=True).lower()
            
            # Remove "Read the docs"
            if 'read the docs' in text:
                a.decompose()
                changed = True
                continue
                
            # Check for redirect list
            # Note: The text might be duplicated inside the button for hover effects (e.g. "Start ProjectStart Project")
            for target in contact_texts:
                if target in text:
                    # Found it! Update href.
                    # Be careful not to mess up the actual Navbar 'Contact' link which just says 'Contact'
                    # Wait, the user said "Contact Us", not "Contact". 
                    # If it's a contact_text, update the href!
                    if a.get('href') != target_href:
                        a['href'] = target_href
                        changed = True
                    break
                    
        # Check standard <button> tags just in case
        for btn in soup.find_all('button'):
            text = btn.get_text(strip=True).lower()
            if 'read the docs' in text:
                btn.decompose()
                changed = True
                continue
            
            # Note: standard buttons usually submit forms or use JS. 
            # If they are meant to redirect, they would be wrapped in <a> or we can add onclick.
            # Usually Webflow uses <a> for everything that navigates.
            for target in contact_texts:
                if target in text:
                    # If it's a submit button, don't break it unless we know it's a link.
                    # The user specifically mentioned call to action buttons, which are <a> tags in Webflow.
                    # We'll just leave <button> types alone unless they are "read the docs"
                    pass
        
        if changed:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Updated buttons in {filename}")

print("Done updating buttons site-wide.")
