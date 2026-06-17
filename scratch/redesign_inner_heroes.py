import os
import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    html = f.read()

start = html.find('<section class="section hero">')
end = html.find('</section>', start) + 10
hero = html[start:end]

# We need to redesign the inner pages' hero.
# The original hero has:
# - A badge: <a ... class="sugestion-pills-container ...">...</a>
# - A heading: <h1 ...>...</h1>
# - A paragraph: <p ...>...</p>
# - A button container: <div class="hero-button-container">...</div>
# - A form/input container: <div class="hero-input-form-block ...">...</div> (this is the big block)

# Let's create a custom "Inner Page Hero"
# We can remove the form-block entirely.
# We can center the text better and remove the buttons for inner pages (or keep one).
# Let's extract these elements so we can recompose them cleanly.

h1_match = re.search(r'(<h1[^>]*>)(.*?)(</h1>)', hero)
p_match = re.search(r'(<p[^>]*>)(.*?)(</p>)', hero)

# Inner Hero Template
# We'll use a simpler container structure. Webflow usually wraps with <div class="container-1440"> and <div class="hero-content">
container_start = hero.find('<div class="container-1440')
container_end = hero.find('>', container_start) + 1
container_tag = hero[container_start:container_end]

hero_content_start = hero.find('<div class="hero-contant-wrapper')
hero_content_end = hero.find('>', hero_content_start) + 1
hero_content_tag = hero[hero_content_start:hero_content_end]

# Redesign function
def make_inner_hero(title, subtitle):
    # Construct a minimal, elegant hero section
    return f'''
    <section class="section hero" style="padding-top: 120px; padding-bottom: 60px; min-height: 40vh; display: flex; align-items: center;">
      {container_tag}
        {hero_content_tag}
          {h1_match.group(1)}{title}{h1_match.group(3)}
          <p class="text-regular" style="max-width: 600px; margin: 0 auto; margin-top: 24px; font-size: 1.1rem; color: #555;">{subtitle}</p>
        </div>
      </div>
    </section>
    '''

# Now let's read the 3 pages and replace their hero sections
pages = {
    'about.html': ("Our Story", "We are a passionate team of designers, engineers, and strategists dedicated to crafting next-generation digital products."),
    'services.html': ("What We Do", "From high-performance websites to scalable web applications and AI integrations, we offer end-to-end digital solutions."),
    'projects.html': ("Our Portfolio", "Explore our latest case studies and see how we've helped leading brands achieve their digital goals.")
}

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

for page, (title, subtitle) in pages.items():
    p_path = os.path.join(directory, page)
    with open(p_path, 'r', encoding='utf-8') as f:
        p_html = f.read()
        
    p_start = p_html.find('<section class="section hero">')
    p_end = p_html.find('</section>', p_start) + 10
    
    new_hero = make_inner_hero(title, subtitle)
    
    p_html = p_html[:p_start] + new_hero + p_html[p_end:]
    
    with open(p_path, 'w', encoding='utf-8') as f:
        f.write(p_html)
    print(f"Redesigned hero in {page}")

