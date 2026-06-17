from bs4 import BeautifulSoup
import copy

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

grid = soup.find('div', class_=lambda c: c and 'w-layout-grid' in c)
if not grid:
    print("No grid found.")
    exit()

cards = grid.find_all('div', recursive=False)
if not cards:
    print("No cards found.")
    exit()

# Take the first card as a template
template = cards[0]

# Remove images and buttons
img_wrapper = template.find('div', class_='analysis-image-wrapper')
if img_wrapper: img_wrapper.decompose()
btn_wrapper = template.find('div', class_='analysis-button-flex')
if btn_wrapper: btn_wrapper.decompose()

# Clear all cards from the grid
for c in cards:
    c.decompose()

def add_card(title, desc):
    new_card = copy.copy(template)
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

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'w', encoding='utf-8') as f:
    f.write(str(soup))

print("Grid in about.html successfully rebuilt!")
