import os
import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# The cards are inside <div class="w-layout-grid ...">
# We can find all instances of <div id="w-node-... > ... </div></div></div>
# Actually, it's easier to just use regex to find the 4 cards and replace them.

grid_start = text.find('<div class="w-layout-grid')
if grid_start != -1:
    grid_content_start = text.find('>', grid_start) + 1
    # We will just find the first card to use as a template
    card_start = text.find('<div id="w-node', grid_content_start)
    card_end = text.find('</div></div></div>', card_start) + len('</div></div></div>')
    
    card_template = text[card_start:card_end]
    
    # 1. Remove the image wrapper from the card template
    # The image wrapper is <div class="analysis-image-wrapper"> ... </div>
    card_template = re.sub(r'<div class="analysis-image-wrapper">.*?</div>', '', card_template, flags=re.DOTALL)
    
    # 2. Extract the H2 and the paragraph so we can replace them securely
    # <h2 class="analysis-card-title">...</h2>
    # <div class="text-regular">...</div>
    
    def make_card(title, desc):
        c = re.sub(r'<h2 class="analysis-card-title">.*?</h2>', f'<h2 class="analysis-card-title">{title}</h2>', card_template, flags=re.DOTALL)
        c = re.sub(r'<div class="text-regular">.*?</div>', f'<div class="text-regular">{desc}</div>', c, flags=re.DOTALL)
        # Also remove the "Build Now" buttons at the bottom of the card if they exist
        c = re.sub(r'<div class="analysis-button-flex">.*?</div>', '', c, flags=re.DOTALL)
        return c
        
    card1 = make_card("Our Mission", "To empower businesses by building seamless, high-performance digital tools that users love.")
    card2 = make_card("Our Vision", "To become the leading digital studio shaping the next generation of the internet.")
    card3 = make_card("Our Approach", "We blend aesthetic design with robust engineering, ensuring every product is scalable and beautiful.")
    
    # Find the end of the grid
    # Since there are multiple cards, let's just find the closing tag of the section or the grid wrapper
    grid_end = text.find('</div></div></section>', grid_content_start)
    
    # Replace the entire grid contents with our 3 new cards
    new_html = text[:grid_content_start] + card1 + card2 + card3 + text[grid_end:]
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_html)
    print("Fixed about.html cards successfully!")
else:
    print("Grid not found.")
