import os
import re

about_path = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html'
services_path = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/services.html'

with open(about_path, 'r', encoding='utf-8') as f:
    about_text = f.read()
    
with open(services_path, 'r', encoding='utf-8') as f:
    serv_text = f.read()

# Get the pristine grid from services
grid_match = re.search(r'<div class="w-layout-grid[^>]*>.*?</div>\s*</div>\s*</section>', serv_text, flags=re.DOTALL)
if not grid_match:
    print("Could not find grid in services.html")
    exit()
    
pristine_grid = grid_match.group(0)

# Extract one clean card from pristine_grid
card_match = re.search(r'<div id="w-node-[^>]*>.*?</div>\s*</div>\s*</div>', pristine_grid, flags=re.DOTALL)
if not card_match:
    print("Could not find card in services.html grid")
    exit()

card_template = card_match.group(0)

# Remove images and buttons
card_template = re.sub(r'<div class="analysis-image-wrapper">.*?</div>', '', card_template, flags=re.DOTALL)
card_template = re.sub(r'<div class="analysis-button-flex">.*?</div>', '', card_template, flags=re.DOTALL)

def make_card(title, desc):
    c = re.sub(r'<h2 class="analysis-card-title">.*?</h2>', f'<h2 class="analysis-card-title" style="margin-top: 0px;">{title}</h2>', card_template, flags=re.DOTALL)
    c = re.sub(r'<div class="text-regular[^>]*>.*?</div>', f'<div class="text-regular" style="font-size: 1.1rem; line-height: 1.6; margin-top: 12px; color: #555;">{desc}</div>', c, flags=re.DOTALL)
    return c

card1 = make_card("Our Mission", "To empower businesses by building seamless, high-performance digital tools that users love. We aim to bridge the gap between complex engineering and beautiful design.")
card2 = make_card("Our Vision", "To become the leading digital studio shaping the next generation of the internet, driving the integration of AI, modern web frameworks, and creative direction.")
card3 = make_card("Our Approach", "We blend aesthetic design with robust engineering, ensuring every product is scalable, lightning-fast, and beautiful from the ground up.")

new_grid_content = card1 + card2 + card3

# Build the new grid structure
grid_start_tag = re.search(r'<div class="w-layout-grid[^>]*>', pristine_grid).group(0)
new_grid = grid_start_tag + new_grid_content + '</div></div></section>'

# Now, find the grid in about.html and replace it.
about_grid_match = re.search(r'<div class="w-layout-grid[^>]*>.*?</div>\s*</div>\s*</section>', about_text, flags=re.DOTALL)
if about_grid_match:
    new_about = about_text[:about_grid_match.start()] + new_grid + about_text[about_grid_match.end():]
    with open(about_path, 'w', encoding='utf-8') as f:
        f.write(new_about)
    print("Replaced cards successfully in about.html!")
else:
    print("Could not find grid in about.html")

