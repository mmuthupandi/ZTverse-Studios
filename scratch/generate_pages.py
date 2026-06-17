import os

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    html = f.read()

# Extract sections
mian_start = html.find('<div class="mian">')
mian_prefix = html[:mian_start + len('<div class="mian">')]

footer_start = html.find('<footer class="section footer">')
footer_suffix = html[footer_start:]

# Let's extract the individual sections from inside <div class="mian"> ... </div>
mian_content = html[mian_start + len('<div class="mian">'):footer_start]

# We need to split mian_content into the different <section> blocks.
# The sections are:
# 1. <section class="section hero"> (Main Hero)
# 2. <section class="section"> (Logos)
# 3. <section class="section"> (Banner)
# 4. <section class="section" id="Solutions"> (Services Cards)
# 5. <section class="section" id="Resources"> (Tabs/Projects)
# 6. <section class="section"> (Metrics)
# 7. <section class="section hero" id="Contact"> (Final CTA)

# Let's just use simple split or find
sections = []
search_idx = 0
while True:
    sec_start = mian_content.find('<section', search_idx)
    if sec_start == -1:
        break
    sec_end = mian_content.find('</section>', sec_start) + len('</section>')
    sections.append(mian_content[sec_start:sec_end])
    search_idx = sec_end

hero_sec = sections[0]
logos_sec = sections[1]
banner_sec = sections[2]
services_sec = sections[3]
tabs_sec = sections[4]
metrics_sec = sections[5]
cta_sec = sections[6]

# Utility to replace text in a section
def replace_text(section_html, old_text, new_text):
    return section_html.replace(old_text, new_text)

# CREATE ABOUT PAGE
about_hero = hero_sec
about_hero = replace_text(about_hero, "Building Digital Experiences for the Future", "About ZTverse Studios")
about_hero = replace_text(about_hero, "We help startups, creators, and modern brands build stunning digital products, AI-powered tools, and scalable web experiences.", "We are a team of passionate designers, developers, and strategists dedicated to crafting next-generation digital products.")
about_hero = replace_text(about_hero, "Next Generation", "Our Story")
about_hero = replace_text(about_hero, "Digital Studio", "About Us")

about_html = mian_prefix + about_hero + metrics_sec + cta_sec + footer_suffix
with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'w', encoding='utf-8') as f:
    f.write(about_html)

# CREATE SERVICES PAGE
services_hero = hero_sec
services_hero = replace_text(services_hero, "Building Digital Experiences for the Future", "Our Services")
services_hero = replace_text(services_hero, "We help startups, creators, and modern brands build stunning digital products, AI-powered tools, and scalable web experiences.", "From high-performance websites to scalable web applications and AI integrations, we offer end-to-end digital solutions.")
services_hero = replace_text(services_hero, "Next Generation", "What We Do")
services_hero = replace_text(services_hero, "Digital Studio", "Services")

services_html = mian_prefix + services_hero + services_sec + cta_sec + footer_suffix
with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/services.html', 'w', encoding='utf-8') as f:
    f.write(services_html)

# CREATE PROJECTS PAGE
projects_hero = hero_sec
projects_hero = replace_text(projects_hero, "Building Digital Experiences for the Future", "Our Projects")
projects_hero = replace_text(projects_hero, "We help startups, creators, and modern brands build stunning digital products, AI-powered tools, and scalable web experiences.", "Explore a selection of our most successful web applications, branding projects, and AI-powered deployments.")
projects_hero = replace_text(projects_hero, "Next Generation", "Case Studies")
projects_hero = replace_text(projects_hero, "Digital Studio", "Projects")

projects_html = mian_prefix + projects_hero + banner_sec + tabs_sec + cta_sec + footer_suffix
with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/projects.html', 'w', encoding='utf-8') as f:
    f.write(projects_html)

# CREATE CONTACT PAGE
contact_hero = cta_sec
contact_hero = replace_text(contact_hero, "Let’s turn your ideas into unforgettable digital experiences", "Get in Touch with Us")
contact_hero = replace_text(contact_hero, "Book a discovery call and let’s build something exceptional together.", "Fill out the form below or reach out directly to start a conversation about your next big project.")
contact_hero = replace_text(contact_hero, "Introducing", "Contact")
contact_hero = replace_text(contact_hero, "Lamatic 3", "Support")
contact_hero = replace_text(contact_hero, "Start Risk Free", "Send Message")

contact_html = mian_prefix + contact_hero + logos_sec + footer_suffix
with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/contact.html', 'w', encoding='utf-8') as f:
    f.write(contact_html)

print("Created about.html, services.html, projects.html, and contact.html")
