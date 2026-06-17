from bs4 import BeautifulSoup
import copy

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

# The wrapper is analysis-flex
flex_container = soup.find('div', class_='analysis-flex')
if not flex_container:
    print("Could not find analysis-flex")
    exit()

# The children are analysis-card or analysis-item. Let's find all children that represent a card
# In this template, it seems analysis-card is inside analysis-flex (Level 5 vs Level 6)
cards = flex_container.find_all('div', class_='analysis-card', recursive=False)
if not cards:
    # Maybe they are analysis-item ?
    cards = flex_container.find_all('div', recursive=False)

if not cards:
    print("No cards found in analysis-flex")
    exit()

template_card = cards[0]

# Clean up template_card
img_wrapper = template_card.find('div', class_='analysis-image-wrapper')
if img_wrapper: img_wrapper.decompose()
btn_wrapper = template_card.find('div', class_='analysis-button-flex')
if btn_wrapper: btn_wrapper.decompose()

# Empty the flex container
for c in cards:
    c.decompose()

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
    flex_container.append(new_card)

add_card("Our Mission", "To empower businesses by building seamless, high-performance digital tools that users love. We aim to bridge the gap between complex engineering and beautiful design.")
add_card("Our Vision", "To become the leading digital studio shaping the next generation of the internet, driving the integration of AI, modern web frameworks, and creative direction.")
add_card("Our Approach", "We blend aesthetic design with robust engineering, ensuring every product is scalable, lightning-fast, and beautiful from the ground up.")

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'w', encoding='utf-8') as f:
    f.write(str(soup))

print("Successfully replaced flex cards in about.html!")
