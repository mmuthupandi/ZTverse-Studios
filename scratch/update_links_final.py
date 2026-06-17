import os

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

replacements = [
    # About
    ('href="/"><div class="secondary-link-wrapper"><div class="text-regular black-500">About</div>', 
     'href="about.html"><div class="secondary-link-wrapper"><div class="text-regular black-500">About</div>'),
    # Services
    ('href="#Solutions"><div class="secondary-link-wrapper"><div class="text-regular black-500">Services</div>', 
     'href="services.html"><div class="secondary-link-wrapper"><div class="text-regular black-500">Services</div>'),
    ('href="/"><div class="secondary-link-wrapper"><div class="text-regular black-500">Services</div>', 
     'href="services.html"><div class="secondary-link-wrapper"><div class="text-regular black-500">Services</div>'),
    # Projects
    ('href="/"><div class="secondary-link-wrapper"><div class="text-regular black-500">Projects</div>', 
     'href="projects.html"><div class="secondary-link-wrapper"><div class="text-regular black-500">Projects</div>'),
    ('href="#Resources"><div class="secondary-link-wrapper"><div class="text-regular black-500">Projects</div>', 
     'href="projects.html"><div class="secondary-link-wrapper"><div class="text-regular black-500">Projects</div>'),
    # Contact
    ('href="contact.html"><div class="secondary-link-wrapper"><div class="text-regular black-500">Contact</div>', 
     'href="contact.html"><div class="secondary-link-wrapper"><div class="text-regular black-500">Contact</div>'),
    ('href="/"><div class="secondary-link-wrapper"><div class="text-regular black-500">Contact</div>', 
     'href="contact.html"><div class="secondary-link-wrapper"><div class="text-regular black-500">Contact</div>'),
]

for filename in os.listdir(directory):
    if filename.endswith(".html"):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
            
        original = content
        for old_txt, new_txt in replacements:
            content = content.replace(old_txt, new_txt)
            
        if content != original:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Updated links in {filepath}")
