import re

def html_to_jsx(html):
    # Replace class= with className=
    html = re.sub(r'\bclass=', 'className=', html)
    # Replace for= with htmlFor=
    html = re.sub(r'\bfor=', 'htmlFor=', html)
    # Replace inline styles: style="text-align: center; max-width: 800px; ..."
    def style_replacer(match):
        style_str = match.group(1)
        # Parse CSS to object
        rules = [r.strip() for r in style_str.split(';') if r.strip()]
        obj_props = []
        for rule in rules:
            if ':' not in rule: continue
            k, v = rule.split(':', 1)
            k = k.strip()
            v = v.strip()
            # kebab to camel
            k_camel = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), k)
            obj_props.append(f'{k_camel}: "{v}"')
        return f"style={{{{ {', '.join(obj_props)} }}}}"
    html = re.sub(r'style="([^"]*)"', style_replacer, html)
    
    # Self-close img and input tags
    html = re.sub(r'(<(?:img|input|br|hr)[^>]*?)(?<!/)>', r'\1 />', html)
    
    # Remove HTML comments
    html = re.sub(r'<!--.*?-->', '', html, flags=re.DOTALL)
    
    # Convert SVG attributes to camelCase (basic)
    svg_attrs = ['viewBox', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill-rule', 'clip-rule', 'stroke-miterlimit']
    for attr in svg_attrs:
        camel = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), attr)
        html = re.sub(rf'\b{attr}=', f'{camel}=', html)
        
    return html

# test
print(html_to_jsx('<div class="a" style="margin-top: 24px; font-size: 1.125rem;"><img src="a.png"><input type="text"></div>'))
