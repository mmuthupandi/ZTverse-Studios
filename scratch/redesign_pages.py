import os

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    html = f.read()

# Extract header and footer wrappers
mian_start = html.find('<div class="mian">')
mian_prefix = html[:mian_start + len('<div class="mian">')]
footer_start = html.find('<footer class="section footer">')
footer_suffix = html[footer_start:]

# Extract the sections
mian_content = html[mian_start + len('<div class="mian">'):footer_start]
sections = []
search_idx = 0
while True:
    sec_start = mian_content.find('<section', search_idx)
    if sec_start == -1: break
    sec_end = mian_content.find('</section>', sec_start) + len('</section>')
    sections.append(mian_content[sec_start:sec_end])
    search_idx = sec_end

# Identifiers based on order in index.html:
hero_sec = sections[0]
logos_sec = sections[1]
banner_sec = sections[2]
services_sec = sections[3]
tabs_sec = sections[4]
metrics_sec = sections[5]
cta_sec = sections[6]

def replace_text(content, old, new):
    return content.replace(old, new)

# ----------------- ABOUT PAGE -----------------
about_hero = hero_sec
about_hero = replace_text(about_hero, "Building Digital Experiences for the Future", "About ZTverse Studios")
about_hero = replace_text(about_hero, "We help startups, creators, and modern brands build stunning digital products, AI-powered tools, and scalable web experiences.", "We are a passionate team of designers, engineers, and strategists. We believe in building digital products that push the boundaries of innovation and creativity.")
about_hero = replace_text(about_hero, "Next Generation Digital Studio", "Our Story")

about_metrics = metrics_sec
about_metrics = replace_text(about_metrics, "Measurable impact", "Our Global Impact")
about_metrics = replace_text(about_metrics, "A look at the numbers that define our success and the value we deliver.", "Since our founding, we've focused on delivering exceptional quality at scale.")
# Let's just leave the numbers as they are or change them slightly if needed.
about_metrics = replace_text(about_metrics, "99%", "150+")
about_metrics = replace_text(about_metrics, "Customer satisfaction rate.", "Successful projects delivered.")
about_metrics = replace_text(about_metrics, "50M+", "2020")
about_metrics = replace_text(about_metrics, "API requests processed monthly.", "Year founded.")
about_metrics = replace_text(about_metrics, "24/7", "40+")
about_metrics = replace_text(about_metrics, "Support availability.", "Expert team members globally.")

about_html = mian_prefix + about_hero + banner_sec + about_metrics + cta_sec + footer_suffix

# ----------------- SERVICES PAGE -----------------
serv_hero = hero_sec
serv_hero = replace_text(serv_hero, "Building Digital Experiences for the Future", "Our Services")
serv_hero = replace_text(serv_hero, "We help startups, creators, and modern brands build stunning digital products, AI-powered tools, and scalable web experiences.", "From high-performance websites to scalable web applications and bespoke AI integrations, we offer end-to-end digital solutions tailored to your business.")
serv_hero = replace_text(serv_hero, "Next Generation Digital Studio", "What We Do")

# To make services look bigger, let's duplicate the cards.
# The cards are inside a grid. We'll just append two more cards.
# First, let's grab one card HTML to duplicate.
card_start = services_sec.find('<div id="w-node')
if card_start != -1:
    card_end = services_sec.find('</div></div></div>', card_start) + len('</div></div></div>')
    card_html = services_sec[card_start:card_end]
    
    # Let's make Card 5
    card5 = replace_text(card_html, "Website Development", "Cloud Architecture")
    card5 = replace_text(card5, "Custom, responsive, and high-performance websites", "Scalable cloud infrastructure and DevOps pipelines optimized for security.")
    
    # Let's make Card 6
    card6 = replace_text(card_html, "Website Development", "SEO & Digital Marketing")
    card6 = replace_text(card6, "Custom, responsive, and high-performance websites", "Data-driven strategies to increase visibility, engagement, and conversion rates.")
    
    # Insert them before the end of the grid
    grid_end = services_sec.find('</div>', card_end)
    # Actually, we can just replace the closing of the grid list.
    grid_close_idx = services_sec.rfind('</div></div></section>')
    # Let's just append to the content
    new_services_sec = services_sec.replace('</div></div></section>', f'{card5}{card6}</div></div></section>')
else:
    new_services_sec = services_sec

serv_html = mian_prefix + serv_hero + new_services_sec + cta_sec + footer_suffix

# ----------------- PROJECTS PAGE -----------------
proj_hero = hero_sec
proj_hero = replace_text(proj_hero, "Building Digital Experiences for the Future", "Our Featured Projects")
proj_hero = replace_text(proj_hero, "We help startups, creators, and modern brands build stunning digital products, AI-powered tools, and scalable web experiences.", "Explore our latest case studies and see how we've helped leading brands achieve their digital goals.")
proj_hero = replace_text(proj_hero, "Next Generation Digital Studio", "Portfolio")

proj_tabs = tabs_sec
proj_tabs = replace_text(proj_tabs, "Discover insightful resources", "Recent Case Studies")
proj_tabs = replace_text(proj_tabs, "Explore our library of articles, guides, and tutorials", "Filter through our web applications, design systems, and AI implementations.")
# Change tab names
proj_tabs = replace_text(proj_tabs, "Product", "Web Apps")
proj_tabs = replace_text(proj_tabs, "Engineering", "Design")
proj_tabs = replace_text(proj_tabs, "Design", "AI Tools")

# Change project names
proj_tabs = replace_text(proj_tabs, "Optimizing Lamatic for High Performance", "Global Fintech Dashboard redesign")
proj_tabs = replace_text(proj_tabs, "Designing Intuitive Interfaces with Lamatic", "E-Commerce Mobile App Development")
proj_tabs = replace_text(proj_tabs, "A Comprehensive Guide to Lamatic API", "AI-Powered CRM Integration")

proj_html = mian_prefix + proj_hero + proj_tabs + cta_sec + footer_suffix

# ----------------- CONTACT PAGE -----------------
cont_hero = cta_sec
cont_hero = replace_text(cont_hero, "Let’s turn your ideas into unforgettable digital experiences", "Get in Touch with ZTverse")
cont_hero = replace_text(cont_hero, "Book a discovery call and let’s build something exceptional together.", "Whether you have a question, a project idea, or just want to say hi, our inbox is always open. Reach us at hello@ztverse.com")
cont_hero = replace_text(cont_hero, "Introducing Lamatic 3", "Contact Us")
cont_hero = replace_text(cont_hero, "Start Risk Free", "Send Us an Email")

cont_html = mian_prefix + cont_hero + logos_sec + footer_suffix

# Write all files
directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'
with open(os.path.join(directory, 'about.html'), 'w', encoding='utf-8') as f: f.write(about_html)
with open(os.path.join(directory, 'services.html'), 'w', encoding='utf-8') as f: f.write(serv_html)
with open(os.path.join(directory, 'projects.html'), 'w', encoding='utf-8') as f: f.write(proj_html)
with open(os.path.join(directory, 'contact.html'), 'w', encoding='utf-8') as f: f.write(cont_html)

print("Successfully redesigned the content of all 4 pages!")
