from bs4 import BeautifulSoup

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

# Find the section "Who We Are"
heading = soup.find(string=lambda s: s and 'Who We Are' in s)
section = heading.find_parent('section')

# Find the analysis-flex container (which currently holds the broken cards)
flex_container = section.find('div', class_='analysis-flex')

if not flex_container:
    # Look for any grid
    flex_container = section.find('div', class_=lambda c: c and 'w-layout-grid' in c)

# Completely clear the container
flex_container.clear()
flex_container['class'] = 'w-layout-grid'
flex_container['style'] = 'display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding-top: 40px;'

# Create 4 beautiful cards
cards_data = [
    ("Our Mission", "To empower businesses by building seamless, high-performance digital tools that users love. We aim to bridge the gap between complex engineering and beautiful design."),
    ("Our Vision", "To become the leading digital studio shaping the next generation of the internet, integrating modern frameworks and AI."),
    ("Our Approach", "We blend aesthetic design with robust engineering, ensuring every product is scalable, fast, and beautiful."),
    ("Our Values", "Innovation, transparency, and relentless dedication to quality in every single pixel we deliver.")
]

for title, desc in cards_data:
    card = soup.new_tag('div')
    card['class'] = 'analysis-card'
    # Give it explicit styles so it's absolutely visible and looks premium
    card['style'] = 'background: white; border: 1px solid #eaeaea; border-radius: 20px; padding: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); opacity: 1 !important; transform: none !important;'
    
    h2 = soup.new_tag('h2')
    h2['style'] = 'font-size: 1.5rem; font-weight: 600; margin-bottom: 16px; color: #111;'
    h2.string = title
    
    p = soup.new_tag('p')
    p['style'] = 'font-size: 1.1rem; color: #555; line-height: 1.6; margin: 0;'
    p.string = desc
    
    card.append(h2)
    card.append(p)
    flex_container.append(card)

# Let's also make sure we remove that weird search bar if it was floating somewhere else in the section.
# Actually, if we cleared the flex_container, it should be gone, UNLESS the search bar was in a different container.
# Let's check if there are other analysis-flex containers in the section
other_flex = section.find_all('div', class_='analysis-flex')
for f in other_flex:
    f.decompose()

# The weird search bar is actually inside <div class="analysis-section-grid"> maybe?
# The screenshot showed it on the RIGHT of "Who We Are".
# In index.html, "Who We Are" and the cards are in the same section, maybe side-by-side!
# Actually, the grid `analysis-section-grid` splits the header (left) and the cards (right)!
# Let's just fix the cards to take full width or whatever layout they were supposed to have.

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'w', encoding='utf-8') as f:
    f.write(str(soup))

print("Hard-reset the cards to be 100% visible and correctly styled.")
