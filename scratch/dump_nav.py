from bs4 import BeautifulSoup
import os

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

nav_right = soup.find('div', class_='nav-right-content')
if nav_right:
    print(nav_right.prettify())
