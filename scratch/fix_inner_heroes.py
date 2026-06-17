import os
import re

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

pages = {
    'services.html': ("What We Do", "From high-performance websites to scalable web applications and AI integrations, we offer end-to-end digital solutions tailored to your business."),
    'projects.html': ("Our Portfolio", "Explore our latest case studies and see how we've helped leading brands achieve their digital goals.")
}

for page, (title, subtitle) in pages.items():
    filepath = os.path.join(directory, page)
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()
        
    start = html.find('<section class="section hero"')
    end = html.find('</section>', start) + len('</section>')
    
    safe_hero = f'''<section class="section hero">
  <div class="container-1440">
    <div class="hero-contant-wrapper" style="text-align: center; max-width: 800px; margin: 0 auto; padding: 100px 20px 40px 20px;">
      <h1 class="heading-h1">{title}</h1>
      <p class="text-regular" style="margin-top: 24px; font-size: 1.125rem;">{subtitle}</p>
    </div>
  </div>
</section>'''

    new_html = html[:start] + safe_hero + html[end:]
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_html)
        
    print(f"Fixed hero layout in {page}")
