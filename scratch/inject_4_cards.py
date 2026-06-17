from bs4 import BeautifulSoup
import copy

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

# Find the section containing "Design it"
heading = soup.find(string=lambda s: s and 'Design it' in s)
if not heading:
    print("Heading not found")
    exit()

section = heading.find_parent('section')

# Now find the cards. In index, they are usually in analysis-flex
cards = section.find_all('div', class_='analysis-card')

if cards:
    print("Found cards in index.html:", len(cards))
    
    # We will grab exactly 4 cards from index as templates, strip them, and put them in about.html!
    with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'r', encoding='utf-8') as f:
        about_soup = BeautifulSoup(f.read(), 'html.parser')
        
    about_heading = about_soup.find(string=lambda s: s and 'Who We Are' in s)
    if not about_heading:
        print("Who We Are not found in about.html")
        exit()
        
    about_section = about_heading.find_parent('section')
    
    # Let's just completely replace the about_section with a fresh copy of section from index!
    # And then carefully modify the text in the fresh copy.
    fresh_section = copy.copy(section)
    
    # Update fresh section header
    h2 = fresh_section.find(lambda t: t.name in ['h1', 'h2', 'h3'] and 'Design it' in t.text)
    if h2: h2.string = "Who We Are"
    
    p = fresh_section.find('p', class_='text-regular')
    if p: p.string = "The principles that drive our team and shape our digital experiences."
    
    badge = fresh_section.find('div', class_='sugestion-pills-container')
    if badge:
        for d in badge.find_all('div'):
            if d.string and d.string.strip():
                d.string = "About Us"
                
    # Now clear images from all cards in the fresh section
    fresh_cards = fresh_section.find_all('div', class_='analysis-card')
    for c in fresh_cards:
        img_wrap = c.find('div', class_='analysis-image-wrapper')
        if img_wrap: img_wrap.decompose()
        btn_wrap = c.find('div', class_='analysis-button-flex')
        if btn_wrap: btn_wrap.decompose()
        
    # Set the 4 cards texts
    texts = [
        ("Our Mission", "To empower businesses by building seamless, high-performance digital tools that users love."),
        ("Our Vision", "To become the leading digital studio shaping the next generation of the internet, integrating modern frameworks and AI."),
        ("Our Approach", "We blend aesthetic design with robust engineering, ensuring every product is scalable, fast, and beautiful."),
        ("Our Values", "Innovation, transparency, and relentless dedication to quality in every single pixel we deliver.")
    ]
    
    for i, (title, desc) in enumerate(texts):
        if i < len(fresh_cards):
            card = fresh_cards[i]
            ctitle = card.find(class_='analysis-card-title')
            if ctitle: ctitle.string = title
            cdesc = card.find(class_=lambda c: c and 'text-regular' in c)
            if cdesc: cdesc.string = desc
            
    # Remove any extra cards if there are more than 4
    for c in fresh_cards[4:]:
        c.decompose()
        
    about_section.replace_with(fresh_section)
    
    with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'w', encoding='utf-8') as f:
        f.write(str(about_soup))
        
    print("Perfectly injected 4 text-only cards into about.html!")
