from bs4 import BeautifulSoup
import copy
import re

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html', 'r', encoding='utf-8') as f:
    index_soup = BeautifulSoup(f.read(), 'html.parser')

# In index.html, the cards are under a grid. Let's find it by looking for the card title.
card_title = index_soup.find(string=re.compile('Website Development'))
if not card_title:
    # Try finding the node directly
    pass

card = card_title.find_parent('div', id=lambda x: x and 'w-node' in x)
grid = card.parent

template_card = card
cards = grid.find_all('div', recursive=False)

# Remove all existing cards from grid
for c in cards:
    c.decompose()

# Clean template card
img_wrapper = template_card.find('div', class_='analysis-image-wrapper')
if img_wrapper: img_wrapper.decompose()
btn_wrapper = template_card.find('div', class_='analysis-button-flex')
if btn_wrapper: btn_wrapper.decompose()

def add_card(title, desc):
    new_card = copy.copy(template_card)
    h2 = new_card.find('h2', class_='analysis-card-title')
    if h2:
        h2.string = title
        h2['style'] = "margin-top: 0px;"
    txt_div = new_card.find('div', class_=lambda c: c and 'text-regular' in c)
    if txt_div:
        txt_div.string = desc
        txt_div['style'] = "font-size: 1.1rem; line-height: 1.6; margin-top: 12px; color: #555;"
    grid.append(new_card)

add_card("Our Mission", "To empower businesses by building seamless, high-performance digital tools that users love. We aim to bridge the gap between complex engineering and beautiful design.")
add_card("Our Vision", "To become the leading digital studio shaping the next generation of the internet, driving the integration of AI, modern web frameworks, and creative direction.")
add_card("Our Approach", "We blend aesthetic design with robust engineering, ensuring every product is scalable, lightning-fast, and beautiful from the ground up.")

section = grid.find_parent('section')
# Fix heading
sol_heading = section.find(['h2', 'h1', 'h3'], text=re.compile('Design it|Discover'))
if sol_heading: sol_heading.string = "Who We Are"
sol_desc = section.find('p', class_='text-regular')
if sol_desc: sol_desc.string = "The principles that drive our team and shape our digital experiences."
badge = section.find('div', class_='sugestion-pills-container')
if badge:
    for div in badge.find_all('div'):
        if div.text.strip():
            div.string = "About Us"

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'r', encoding='utf-8') as f:
    about_soup = BeautifulSoup(f.read(), 'html.parser')

about_heading = about_soup.find(string=re.compile("Who We Are"))
about_sec = about_heading.find_parent('section')

about_sec.replace_with(section)

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'w', encoding='utf-8') as f:
    f.write(str(about_soup))

print("Successfully injected correct grid into about.html!")
