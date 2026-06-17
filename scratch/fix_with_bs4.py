from bs4 import BeautifulSoup
import os

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html'
with open(filepath, 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

# Find the grid section
# It has the heading "Who We Are"
heading = soup.find(string="Who We Are")
if not heading:
    print("Could not find 'Who We Are'")
    exit()

# Find the section containing this heading
section = heading.find_parent('section')
if not section:
    print("Could not find parent section")
    exit()

# Find the grid inside this section
grid = section.find('div', class_=lambda c: c and 'w-layout-grid' in c)
if not grid:
    print("Could not find w-layout-grid inside section")
    exit()

# The grid has cards starting with id="w-node..."
cards = grid.find_all('div', id=lambda i: i and i.startswith('w-node'))
if not cards:
    print("Could not find cards")
    exit()

# Keep the first card as a template, remove the rest
template_card = cards[0]
for card in cards[1:]:
    card.decompose()

# Clean up the template card
# Remove the image wrapper
img_wrapper = template_card.find('div', class_='analysis-image-wrapper')
if img_wrapper:
    img_wrapper.decompose()

# Remove the buttons wrapper
btn_wrapper = template_card.find('div', class_='analysis-button-flex')
if btn_wrapper:
    btn_wrapper.decompose()

import copy

def add_card(title, desc):
    new_card = copy.copy(template_card)
    
    # Update title
    h2 = new_card.find('h2', class_='analysis-card-title')
    if h2:
        h2.string = title
        h2['style'] = "margin-top: 0px;"
        
    # Update text
    # Usually it's in a <div class="text-regular">
    txt_div = new_card.find('div', class_=lambda c: c and 'text-regular' in c)
    if txt_div:
        txt_div.string = desc
        txt_div['style'] = "font-size: 1.1rem; line-height: 1.6; margin-top: 12px; color: #555;"
        
    grid.append(new_card)

# Remove the template itself from the grid
template_card.decompose()

# Add our 3 cards
add_card("Our Mission", "To empower businesses by building seamless, high-performance digital tools that users love. We aim to bridge the gap between complex engineering and beautiful design.")
add_card("Our Vision", "To become the leading digital studio shaping the next generation of the internet, driving the integration of AI, modern web frameworks, and creative direction.")
add_card("Our Approach", "We blend aesthetic design with robust engineering, ensuring every product is scalable, lightning-fast, and beautiful from the ground up.")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(str(soup))
    
print("Successfully redesigned the cards in about.html using BeautifulSoup!")
