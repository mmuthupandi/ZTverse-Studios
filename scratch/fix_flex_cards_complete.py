from bs4 import BeautifulSoup
import copy

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

# Find ALL flex containers
flex_containers = soup.find_all('div', class_='analysis-flex')
if not flex_containers:
    print("Could not find analysis-flex")
    exit()

# We only need one template card from the first container
# Oh wait, my previous script ALREADY replaced the first container's cards with our custom ones!
# So the template is the first card in the first container, which is ALREADY text-only.
# Let's just find the second flex container and decompose it!
if len(flex_containers) > 1:
    for flex in flex_containers[1:]:
        flex.decompose()

# Also remove any leftover AI Integrations or UI/UX Design anywhere just in case
for h2 in soup.find_all('h2', class_='analysis-card-title'):
    if h2.string and ('UI/UX' in h2.string or 'AI Integrations' in h2.string):
        # Find its card wrapper and decompose
        card = h2.find_parent('div', class_='analysis-card')
        if card: card.decompose()

with open('d:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/about.html', 'w', encoding='utf-8') as f:
    f.write(str(soup))

print("Successfully removed second row of cards in about.html!")
