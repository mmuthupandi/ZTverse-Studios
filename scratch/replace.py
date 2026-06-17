import os
import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

def repl(old, new, count=-1):
    global content
    if old not in content:
        print(f"WARNING: Could not find '{old}'")
    else:
        content = content.replace(old, new, count)
        print(f"Replaced: '{old[:30]}...' -> '{new[:30]}...'")

# Nav Links
repl('<div class="text-regular black-500">Product</div><div class="text-regular primary-500">Product</div>', '<div class="text-regular black-500">About</div><div class="text-regular primary-500">About</div>')
repl('<div class="text-regular black-500">Solutions</div><div class="text-regular primary-500">Solutions</div>', '<div class="text-regular black-500">Services</div><div class="text-regular primary-500">Services</div>')
repl('<div class="text-regular black-500">Docs</div><div class="text-regular primary-500">Docs</div>', '<div class="text-regular black-500">Projects</div><div class="text-regular primary-500">Projects</div>')
repl('<div class="text-regular black-500">Resources</div><div class="text-regular primary-500">Resources</div>', '<div class="text-regular black-500">Open Source</div><div class="text-regular primary-500">Open Source</div>')
repl('<div class="text-regular black-500">Pricing</div><div class="text-regular primary-500">Pricing</div>', '<div class="text-regular black-500">Contact</div><div class="text-regular primary-500">Contact</div>')

# Nav Button
repl('<div class="text-regular white-500">Talk to Sales</div><div class="text-regular white-500">Talk to Sales</div>', '<div class="text-regular white-500">Start Project</div><div class="text-regular white-500">Start Project</div>')

# Hero Section Badge
repl('<div class="text-regular white-500">Introducing</div>', '<div class="text-regular white-500">Next Generation</div>')
repl('<div class="text-regular tomato-500">Lamatic 3</div>', '<div class="text-regular tomato-500">Digital Studio</div>')

# Hero Heading
repl('Turn Domain Expertise into Reliable <span class="red-color">AI\xa0Agents</span>', 'Building Digital Experiences for the Future')
repl('Turn Domain Expertise into Reliable <span class="red-color">AI&nbsp;Agents</span>', 'Building Digital Experiences for the Future')

# Hero Subheading
repl('AI middleware for teams to build Agents visually, Deploy on Serverless, and Optimize<br/>continuously while we handle the rest.', 'We help startups, creators, and modern brands build stunning digital products, AI-powered tools, and scalable web experiences.')

# Hero Buttons
repl('<div class="text-regular white-500 gray-fil-rgb-4">Watch Video </div>', '<div class="text-regular white-500 gray-fil-rgb-4">Explore Projects</div>')
# Note: "Talk to Sales" in Hero will be replaced by the previous rule which replaces all "Talk to Sales" with "Start Project". 
# Wait, the prompt says secondary button: "Contact Us" (but earlier it was "Start Project" for Nav). 
# Let me fix that. The Nav rule replaced all of them. I will manually adjust the one in the Hero section.

# Search Placeholder
repl('placeholder="Make me a bot that automatically replies to Slack messages"', 'placeholder="Describe your idea or project vision…"')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Saved updates.")
