import re

filepath = 'd:/Projects/11. ZTverse/webite/v3 - webflow2/website-b9eb283a-13b9-479c-a524-97d50cb51bb2/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    html = f.read()

def r(old, new, count=-1):
    global html
    html = html.replace(old, new, count)

def sub(pattern, repl, count=0):
    global html
    html = re.sub(pattern, repl, html, count=count)

# Brand Tagline & Name
# Footer Brand Info
r('Build, deploy, and scale powerful AI agents with a complete stack designed specifically for modern SaaS products.', 'ZTverse Studios AI builds premium websites, AI products, and digital experiences for ambitious brands.')
r('© 2026 <a href="#">Lamatic GenAI</a>. All rights reserved.', '© 2026 ZTverse Studios AI. All rights reserved.')

# Integration Section: Label: "Innovation", Heading: "Integrate modern technologies in a click". Currently: "LAMATIC CYCLE", "Integrate in a click"
r('LAMATIC&nbsp;CYCLE', 'INNOVATION')
r('LAMATIC\xa0CYCLE', 'INNOVATION')
r('LAMATIC CYCLE', 'INNOVATION')
r('LAMATICCYCLE', 'INNOVATION')
r('Integrate in a click', 'Integrate modern technologies in a click')
r('Plug seamlessly into the tools and data you already use, making integration a one-click step instead of a month-long project.', 'We combine design systems, scalable engineering, automation, and AI tools to create future-ready digital experiences.')

# Mid CTA 
r('AgentKit - Pick it, tweak it, ship it.', 'ZTverse Studios — Build bold digital products.') # Replaces both

# Navbar Links
r('<div class="text-regular black-500">Product</div><div class="text-regular primary-500">Product</div>', '<div class="text-regular black-500">About</div><div class="text-regular primary-500">About</div>')
r('<div class="text-regular black-500">Solutions</div><div class="text-regular primary-500">Solutions</div>', '<div class="text-regular black-500">Services</div><div class="text-regular primary-500">Services</div>')
r('<div class="text-regular black-500">Docs</div><div class="text-regular primary-500">Docs</div>', '<div class="text-regular black-500">Projects</div><div class="text-regular primary-500">Projects</div>')
r('<div class="text-regular black-500">Resources</div><div class="text-regular primary-500">Resources</div>', '<div class="text-regular black-500">Open Source</div><div class="text-regular primary-500">Open Source</div>')
r('<div class="text-regular black-500">Pricing</div><div class="text-regular primary-500">Pricing</div>', '<div class="text-regular black-500">Contact</div><div class="text-regular primary-500">Contact</div>')

# Navbar CTA ("Talk to Sales" -> "Start Project", Hero "Talk to Sales" -> "Contact Us")
talk_to_sales_html = '<div class="primary-button-text-block"><div class="text-regular white-500">Talk to Sales</div><div class="text-regular white-500">Talk to Sales</div></div>'
nav_cta = '<div class="primary-button-text-block"><div class="text-regular white-500">Start Project</div><div class="text-regular white-500">Start Project</div></div>'
hero_cta = '<div class="primary-button-text-block"><div class="text-regular white-500">Contact Us</div><div class="text-regular white-500">Contact Us</div></div>'
if html.count(talk_to_sales_html) >= 2:
    html = html.replace(talk_to_sales_html, nav_cta, 1)
    html = html.replace(talk_to_sales_html, hero_cta, 1)

# Hero Section
r('<div class="text-regular white-500">Introducing</div>', '<div class="text-regular white-500">Next Generation</div>')
r('<div class="text-regular tomato-500">Lamatic 3</div>', '<div class="text-regular tomato-500">Digital Studio</div>')
sub(r'Turn Domain Expertise into Reliable <span class="red-color">AI[^<]*Agents</span>', 'Building Digital Experiences for the Future')
r('AI middleware for teams to build Agents visually, Deploy on Serverless, and Optimize<br/>continuously while we handle the rest.', 'We help startups, creators, and modern brands build stunning digital products, AI-powered tools, and scalable web experiences.')
r('<div class="text-regular white-500 gray-fil-rgb-4">Watch Video </div>', '<div class="text-regular white-500 gray-fil-rgb-4">Explore Projects</div>')
r('placeholder="Make me a bot that automatically replies to Slack messages"', 'placeholder="Describe your idea or project vision…"')

# Hero Suggestion Pills (Automate Process x3)
pills = ['AI Website', 'SaaS Dashboard', 'Startup Branding']
for pill in pills:
    html = html.replace('<div class="text-regular">Automate Process</div>', f'<div class="text-regular">{pill}</div>', 1)
# Add 4th pill
html = html.replace('<div class="text-regular">Startup Branding</div></div>', '<div class="text-regular">Startup Branding</div></div><div class="hero-toggle-tag hide-m"><div class="text-regular">Web App</div></div>', 1)

# Features Section
r('<div class="text-regular white-500">New</div></div><div class="section-tag-right"><div class="text-regular tomato-500">Use Cases</div>', '<div class="text-regular white-500">Studio</div></div><div class="section-tag-right"><div class="text-regular tomato-500">Services</div>')
r('New', 'Studio', 1)
r('Use Cases', 'Services', 1)
r('Go live in minutes with pre-built AI solutions that you can fine-tune for your needs. Streamline workflows, delight users, and cut delivery times, all while paying as you go.', 'We create modern digital experiences that combine strategy, design, development, and AI innovation.')
html = html.replace('ZTverse Studios — Build bold digital products.', 'Design it. Build it. Launch it.', 1)

# Feature Cards
# Card 1: RAG -> Website Development
r('RAG (Retrival-Augmented)', 'Website Development')
r('Generate accurate responses using large volumes of structured and unstructured data', 'High-performance websites optimized for speed, SEO, and conversions.')
# Card 2: Document Processing -> Web Applications
r('Document Processing', 'Web Applications')
r('Extract valuable insights from documents and unstructured information at scale.', 'Scalable full-stack applications built using modern technologies.')
# Card 3: Semantic Search -> UI/UX Design
r('Semantic Search', 'UI/UX Design')
r('Perform natural language search ( aka vector search ) across structured and unstructured data effortlessly.', 'Beautiful user experiences with clean interfaces and intuitive interactions.')
# Card 4: Internal Assistant ai -> AI Integrations
r('Internal Assistant ai', 'AI Integrations')
r('Build an internal chatbot that finds precise answers within your company’s knowledge base.', 'Automation and AI-powered workflows for smarter businesses.')

# Dashboard Preview Section Labels (Analysis, Content, Engineering, HR, Marketing)
labels_old = ['Analysis', 'Content', 'Engineering', 'HR', 'Marketing']
labels_new = ['Ready to Build', 'Client Portal', 'AI Automation', 'Design System', 'Deployment']
for o, n in zip(labels_old, labels_new):
    html = html.replace(f'<div class="text-regular dem-gray-500">{o}</div>', f'<div class="text-regular dem-gray-500">{n}</div>')
    html = html.replace(f'<option value="{o}">{o}</option>', f'<option value="{n}">{n}</option>')
    html = html.replace(f'<option value="{o[:4]}">{o}</option>', f'<option value="{n[:4]}">{n}</option>')

# Right-side panel labels (Components, Services, Config, Deploy)
html = html.replace('<div class="text-medium">Build</div>', '<div class="text-medium">Components</div>')
html = html.replace('<div class="text-medium">Deploy</div>', '<div class="text-medium">Services</div>', 1)
html = html.replace('<div class="text-medium">Deploy</div>', '<div class="text-medium">Config</div>', 1)
r('<div class="text-mini">Now Build fast</div>', '<div class="text-mini">Components</div>')
r('<div class="text-mini">Stay reliable, even at scale</div>', '<div class="text-mini">Services</div>')
r('<div class="text-mini">Iterate without friction</div>', '<div class="text-mini">Config</div>')

# Metrics Section
r('Q 2.0', 'Success')
r('Teams launch faster, more efficiently, and with significant cost savings using Lamatic', 'We focus on performance, scalability, and user-focused digital solutions.')
r('<div class="text-regular">Faster to Launch &amp; Iterate</div>', '<div class="text-regular">Projects Delivered</div>', 1)
r('<div class="text-regular">Faster to Launch &amp; Iterate</div>', '<div class="text-regular">Open Source Tools</div>', 1)
r('<div class="text-regular">Faster to Launch &amp; Iterate</div>', '<div class="text-regular">Years Experience</div>', 1)
r('<h1 class="measurable-number-row">k</h1>', '<h1 class="measurable-number-row">+</h1>')
r('<div class="text-gray-block"><h1 class="line-gray">/</h1><h2 class="text-gray">Year</h2></div>', '')
r('<h1 class="measurable-number-row">2</h1><h1 class="measurable-number-row">2</h1>', '<h1 class="measurable-number-row">4</h1><h1 class="measurable-number-row">0</h1>', 1)
r('<h1 class="measurable-number-row">4</h1><h1 class="measurable-number-row">2</h1>', '<h1 class="measurable-number-row">1</h1><h1 class="measurable-number-row">2</h1>', 1)
r('<h1 class="measurable-number-row black-fil">0</h1><h1 class="measurable-number-row black-fil">2</h1>', '<h1 class="measurable-number-row black-fil">0</h1><h1 class="measurable-number-row black-fil">6</h1>', 1)

# Final CTA Section
r("Let's turn your expertise into <span class=\"footer-title-s\">AI Agents</span> together", "Let’s turn your ideas into unforgettable digital experiences")
r('Book a demo to see how Lamatic can turn your pain point or idea into a Reliable Agentic Application.', 'Book a discovery call and let’s build something exceptional together.')
r('<div class="text-regular white-500">Start Risk Free</div>', '<div class="text-regular white-500">Start Project</div>')

# Footer Columns
r('<div class="text-regular black-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Build</div>', '<div class="text-regular black-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Services</div>')
r('<div class="text-regular primary-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Build</div>', '<div class="text-regular primary-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Services</div>')
r('<div class="text-regular black-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Deploy</div>', '<div class="text-regular black-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Projects</div>')
r('<div class="text-regular primary-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Deploy</div>', '<div class="text-regular primary-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Projects</div>')
r('<div class="text-regular black-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Optimize</div>', '<div class="text-regular black-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Pricing</div>')
r('<div class="text-regular primary-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Optimize</div>', '<div class="text-regular primary-500 w-variant-854b4bcc-0abd-0e3b-f41c-643028c24e7d">Pricing</div>')
r('<div class="text-large">Solutions</div>', '<div class="text-large">Solutions</div>')
r('>Startups<', '>Web Design<')
r('>Non-profits<', '>SaaS Apps<')
r('>Enterprise<', '>AI Automation<')
r('>Agency<', '>Branding<')
r('<div class="text-large">Company</div>', '<div class="text-large">Company</div>')
r('>Support<', '>Blog<')
r('>Case Studies<', '>Community<')
r('>Lamatic Labs<', '>GitHub<')
r('>News<', '>Privacy Policy<')

r('value="Search Now"', 'value="Launch Project"')
r('value="Submit"', 'value="Explore Projects"') 

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(html)

print("Replacement complete.")
