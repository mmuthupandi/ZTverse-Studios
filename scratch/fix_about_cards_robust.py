import os
import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Let's find all cards using regex
# In webflow, the cards usually start with <div id="w-node-...
matches = re.finditer(r'<div id="w-node-[^>]+>.*?</div></div></div>', text, flags=re.DOTALL)

matches_list = list(matches)
if not matches_list:
    # Try a slightly different structure match
    matches = re.finditer(r'<div id="w-node.*?</div></div></div>', text, flags=re.DOTALL)
    matches_list = list(matches)

if matches_list:
    print(f"Found {len(matches_list)} cards.")
    # Use the first one as template
    first_match = matches_list[0]
    card_template = first_match.group(0)
    
    # Remove image wrappers
    card_template = re.sub(r'<div class="analysis-image-wrapper">.*?</div>', '', card_template, flags=re.DOTALL)
    # Remove buttons
    card_template = re.sub(r'<div class="analysis-button-flex">.*?</div>', '', card_template, flags=re.DOTALL)
    
    def make_card(title, desc):
        c = re.sub(r'<h2 class="analysis-card-title">.*?</h2>', f'<h2 class="analysis-card-title" style="margin-top: 0px;">{title}</h2>', card_template, flags=re.DOTALL)
        c = re.sub(r'<div class="text-regular[^>]*>.*?</div>', f'<div class="text-regular" style="font-size: 1.1rem; line-height: 1.6; margin-top: 12px; color: #555;">{desc}</div>', c, flags=re.DOTALL)
        return c

    card1 = make_card("Our Mission", "To empower businesses by building seamless, high-performance digital tools that users love. We aim to bridge the gap between complex engineering and beautiful design.")
    card2 = make_card("Our Vision", "To become the leading digital studio shaping the next generation of the internet, driving the integration of AI, modern web frameworks, and creative direction.")
    card3 = make_card("Our Approach", "We blend aesthetic design with robust engineering, ensuring every product is scalable, lightning-fast, and beautiful from the ground up.")

    # We want to replace all original cards with these 3 new cards.
    # The grid contains all these matches. Let's find the start of the first card and the end of the last card.
    start_idx = matches_list[0].start()
    end_idx = matches_list[-1].end()
    
    new_html = text[:start_idx] + card1 + card2 + card3 + text[end_idx:]
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_html)
        
    print("Replaced cards successfully!")
else:
    print("Could not find card wrappers in about.html")
