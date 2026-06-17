import os
import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    html = f.read()

mian_start = html.find('<div class="mian">')
mian_prefix = html[:mian_start + len('<div class="mian">')]
footer_start = html.find('<footer class="section footer">')
footer_suffix = html[footer_start:]

mian_content = html[mian_start + len('<div class="mian">'):footer_start]
sections = []
search_idx = 0
while True:
    sec_start = mian_content.find('<section', search_idx)
    if sec_start == -1: break
    sec_end = mian_content.find('</section>', sec_start) + len('</section>')
    sections.append(mian_content[sec_start:sec_end])
    search_idx = sec_end

hero_sec = sections[0]
services_sec = sections[3]
metrics_sec = sections[5]

def replace_text(content, old, new):
    return content.replace(old, new)

# 1. FIX HERO SECTION
safe_hero = f'''
<section class="section hero">
  <div class="container-1440">
    <div class="hero-contant-wrapper" style="text-align: center; max-width: 800px; margin: 0 auto; padding: 100px 20px 40px 20px;">
      <h1 class="heading-h1">Our Story</h1>
      <p class="text-regular" style="margin-top: 24px; font-size: 1.125rem;">We are a passionate team of designers, engineers, and strategists. We believe in building digital products that push the boundaries of innovation and creativity.</p>
    </div>
  </div>
</section>
'''

# 2. CREATE COMPANY CARDS (from services_sec)
cards_sec = services_sec
cards_sec = replace_text(cards_sec, "Discover our solutions", "Who We Are")
cards_sec = replace_text(cards_sec, "See how Lamatic 3 can help you achieve your goals and drive success.", "The principles that drive our team and shape our digital experiences.")

card_start = cards_sec.find('<div id="w-node')
card_end = cards_sec.find('</div></div></div>', card_start) + len('</div></div></div>')
card_html = cards_sec[card_start:card_end]

card1 = replace_text(card_html, "Website Development", "Our Mission")
card1 = replace_text(card1, "Custom, responsive, and high-performance websites", "To empower businesses by building seamless, high-performance digital tools that users love.")

card2 = replace_text(card_html, "Website Development", "Our Vision")
card2 = replace_text(card2, "Custom, responsive, and high-performance websites", "To become the leading digital studio shaping the next generation of the internet.")

card3 = replace_text(card_html, "Website Development", "Our Approach")
card3 = replace_text(card3, "Custom, responsive, and high-performance websites", "We blend aesthetic design with robust engineering, ensuring every product is scalable and beautiful.")

grid_start = cards_sec.find('<div class="w-layout-grid')
grid_content_start = cards_sec.find('>', grid_start) + 1
grid_end = cards_sec.find('</div></div></section>', grid_content_start)

new_grid_content = card1 + card2 + card3
cards_sec = cards_sec[:grid_content_start] + new_grid_content + cards_sec[grid_end:]

# 3. METRICS SECTION
about_metrics = metrics_sec
about_metrics = replace_text(about_metrics, "Measurable impact", "Our Global Impact")
about_metrics = replace_text(about_metrics, "A look at the numbers that define our success and the value we deliver.", "Since our founding, we've focused on delivering exceptional quality at scale.")
about_metrics = replace_text(about_metrics, "99%", "150+")
about_metrics = replace_text(about_metrics, "Customer satisfaction rate.", "Successful projects delivered.")
about_metrics = replace_text(about_metrics, "50M+", "2020")
about_metrics = replace_text(about_metrics, "API requests processed monthly.", "Year founded.")
about_metrics = replace_text(about_metrics, "24/7", "40+")
about_metrics = replace_text(about_metrics, "Support availability.", "Expert team members globally.")

# COMPOSE ABOUT PAGE - ONLY SHOWING COMPANY INFO, NO CTA!
about_html = mian_prefix + safe_hero + cards_sec + about_metrics + footer_suffix

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'w', encoding='utf-8') as f:
    f.write(about_html)

print("Redesigned about.html successfully without CTA!")
