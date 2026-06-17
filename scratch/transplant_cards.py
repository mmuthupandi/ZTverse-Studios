from bs4 import BeautifulSoup

# Load index.html
with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html', 'r', encoding='utf-8') as f:
    index_soup = BeautifulSoup(f.read(), 'html.parser')

# Find the "Solutions" section in index
solutions_sec = index_soup.find(id='Solutions')

# Find the grid
grid = solutions_sec.find('div', class_=lambda c: c and 'w-layout-grid' in c)
cards = grid.find_all('div', id=lambda i: i and i.startswith('w-node'))

# Keep first card as template, clear grid
template_card = cards[0]
grid.clear()

# Remove images and buttons from template
img_wrapper = template_card.find('div', class_='analysis-image-wrapper')
if img_wrapper: img_wrapper.decompose()
btn_wrapper = template_card.find('div', class_='analysis-button-flex')
if btn_wrapper: btn_wrapper.decompose()

import copy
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

# Load about.html
with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'r', encoding='utf-8') as f:
    about_soup = BeautifulSoup(f.read(), 'html.parser')

# Find the broken section in about.html by looking for "Who We Are"
heading = about_soup.find(string="Who We Are")
about_sec = heading.find_parent('section')

# We need to change the heading of the solutions_sec to "Who We Are" 
sol_heading = solutions_sec.find('h2', class_='section-sub-title')
if sol_heading:
    sol_heading.string = "Who We Are"
sol_desc = solutions_sec.find('p', class_='text-regular')
if sol_desc:
    sol_desc.string = "The principles that drive our team and shape our digital experiences."
sol_badge = solutions_sec.find('div', class_='sugestion-pills-container')
if sol_badge:
    # Just clear the badge text and put new text
    for div in sol_badge.find_all('div'):
        if "Solutions" in div.text:
            div.string = "About Us"
            
# Now replace about_sec with solutions_sec
about_sec.replace_with(solutions_sec)

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'w', encoding='utf-8') as f:
    f.write(str(about_soup))

print("Perfectly transplanted cards using BeautifulSoup!")
