from bs4 import BeautifulSoup
import os

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html', 'r', encoding='utf-8') as f:
    index_soup = BeautifulSoup(f.read(), 'html.parser')

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/contact.html', 'r', encoding='utf-8') as f:
    contact_soup = BeautifulSoup(f.read(), 'html.parser')

# 1. Fix the navbar in contact.html
correct_nav_buttons = index_soup.find('div', class_='navbar-button-group')
contact_nav_right = contact_soup.find('div', class_='nav-right-content')

# Remove the broken form block from the navbar
broken_form = contact_nav_right.find('div', class_='analysis-form-block')
if broken_form:
    broken_form.decompose()
    
# Insert the correct nav buttons before the menu icon
menu_icon = contact_nav_right.find('div', class_='menu-icon-block')
if menu_icon and correct_nav_buttons:
    import copy
    contact_nav_right.insert(0, copy.copy(correct_nav_buttons))

# 2. Add the proper Contact Form to the hero section
hero_sec = contact_soup.find('section', id='Contact')
# Remove the old buttons
old_buttons = hero_sec.find('div', class_='footer-hero-button-block')
if old_buttons:
    old_buttons.decompose()
    
# Find the short text block to insert the form after
short_text = hero_sec.find('div', class_='footer-short-text-block')

form_html = """
<div style="max-width: 500px; margin: 40px auto; background: white; padding: 40px; border-radius: 24px; box-shadow: 0 10px 40px rgba(0,0,0,0.08); text-align: left; border: 1px solid rgba(0,0,0,0.05); position: relative; z-index: 10;">
  <form id="contact-form" name="contact-form" data-name="Contact Form">
     <div style="margin-bottom: 24px;">
       <label style="display:block; margin-bottom: 8px; font-weight: 500; color: #333;">Name</label>
       <input type="text" style="width: 100%; padding: 14px 16px; border: 1px solid #e0e0e0; border-radius: 12px; font-size: 1rem; outline: none; transition: border-color 0.2s;" placeholder="Your Name" required>
     </div>
     <div style="margin-bottom: 24px;">
       <label style="display:block; margin-bottom: 8px; font-weight: 500; color: #333;">Email Address</label>
       <input type="email" style="width: 100%; padding: 14px 16px; border: 1px solid #e0e0e0; border-radius: 12px; font-size: 1rem; outline: none; transition: border-color 0.2s;" placeholder="you@company.com" required>
     </div>
     <div style="margin-bottom: 32px;">
       <label style="display:block; margin-bottom: 8px; font-weight: 500; color: #333;">Project Details</label>
       <textarea rows="4" style="width: 100%; padding: 14px 16px; border: 1px solid #e0e0e0; border-radius: 12px; font-size: 1rem; font-family: inherit; outline: none; transition: border-color 0.2s; resize: vertical;" placeholder="Tell us about what you want to build..." required></textarea>
     </div>
     <button type="submit" style="background: #ef4444; color: white; border: none; padding: 16px 32px; border-radius: 100px; font-size: 1.125rem; font-weight: 600; width: 100%; cursor: pointer; transition: transform 0.2s, background 0.2s;" onmouseover="this.style.background='#dc2626'; this.style.transform='scale(1.02)';" onmouseout="this.style.background='#ef4444'; this.style.transform='scale(1)';">Submit Request</button>
  </form>
</div>
"""
form_soup = BeautifulSoup(form_html, 'html.parser')

if short_text:
    short_text.insert_after(form_soup)
    
with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/contact.html', 'w', encoding='utf-8') as f:
    f.write(str(contact_soup))
    
print("Fixed contact.html navbar and added custom contact form!")
