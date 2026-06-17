import os
import copy
from bs4 import BeautifulSoup

directory = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2'

for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            html = f.read()
            
        soup = BeautifulSoup(html, 'html.parser')
        
        footer = soup.find('footer')
        if not footer:
            footer = soup.find('div', class_=lambda c: c and 'footer' in c.lower())
            
        if footer:
            # 1. Extract the critical pieces before we wipe the footer
            logo_tag = footer.find('a', class_=lambda c: c and 'footer-logo' in c)
            if logo_tag:
                logo_tag = copy.copy(logo_tag)
                # Remove any stray inline styles from the logo wrapper
                if 'style' in logo_tag.attrs: del logo_tag['style']
                logo_img = logo_tag.find('img')
                if logo_img and 'style' in logo_img.attrs: del logo_img['style']
            
            socials_wrapper = footer.find('div', class_=lambda c: c and 'social' in c)
            social_links = []
            if socials_wrapper:
                for a in socials_wrapper.find_all('a'):
                    a_copy = copy.copy(a)
                    if 'style' in a_copy.attrs: del a_copy['style']
                    social_links.append(a_copy)
                    
            # 2. Clear the footer entirely
            footer.clear()
            
            # 3. Apply base footer styles
            footer['style'] = "background-color: #ffffff; padding: 80px 20px 40px 20px; border-top: 1px solid #eaeaea;"
            
            # 4. Build the new centered layout
            container = soup.new_tag('div')
            container['style'] = "display: flex; flex-direction: column; align-items: center; max-width: 600px; margin: 0 auto; text-align: center;"
            
            # Add logo
            if logo_tag:
                container.append(logo_tag)
                
            # Add text
            text_div = soup.new_tag('div')
            text_div['style'] = "color: #555; font-size: 1.1rem; line-height: 1.6; margin: 32px 0; font-weight: 400;"
            text_div.string = "ZTverse Studios AI builds premium websites, AI products, and digital experiences for ambitious brands."
            container.append(text_div)
            
            # Add social icons
            if social_links:
                soc_div = soup.new_tag('div')
                soc_div['style'] = "display: flex; gap: 24px; margin-bottom: 60px; justify-content: center; align-items: center;"
                for link in social_links:
                    soc_div.append(link)
                container.append(soc_div)
                
            # Add copyright
            copy_div = soup.new_tag('div')
            copy_div['style'] = "color: #999; font-size: 0.95rem; border-top: 1px solid #eaeaea; width: 100%; padding-top: 32px;"
            copy_div.string = "© 2026 ZTverse Studios AI. All rights reserved."
            container.append(copy_div)
            
            footer.append(container)
            
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Redesigned and centered footer in {filename}")

print("Done minimalizing footer site-wide.")
