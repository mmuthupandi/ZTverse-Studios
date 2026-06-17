import os
import re
import urllib.request
import hashlib
from urllib.parse import urlparse

PAGES_DIR = r"d:\Projects\ZT_Projects\ZTverse_Studios\src\pages"
COMPONENTS_DIR = r"d:\Projects\ZT_Projects\ZTverse_Studios\src\components"
ASSETS_DIR = r"d:\Projects\ZT_Projects\ZTverse_Studios\src\assets"
DOWNLOADED_DIR = os.path.join(ASSETS_DIR, "downloaded")

if not os.path.exists(DOWNLOADED_DIR):
    os.makedirs(DOWNLOADED_DIR)

def html_to_jsx(html):
    # Fix self closing first
    html = re.sub(r'(<(?:img|input|br|hr|source)[^>]*?)(?<!/)>', r'\1 />', html)
    html = re.sub(r'\bclass=', 'className=', html)
    html = re.sub(r'\bfor=', 'htmlFor=', html)
    
    def style_replacer(match):
        style_str = match.group(1)
        rules = [r.strip() for r in style_str.split(';') if r.strip()]
        obj_props = []
        for rule in rules:
            if ':' not in rule: continue
            k, v = rule.split(':', 1)
            k = k.strip()
            v = v.strip()
            k_camel = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), k)
            # handle cases where v has double quotes
            v = v.replace('"', "'")
            obj_props.append(f'{k_camel}: "{v}"')
        return f"style={{{{ {', '.join(obj_props)} }}}}"
    html = re.sub(r'style="([^"]*)"', style_replacer, html)
    
    html = re.sub(r'<!--.*?-->', '', html, flags=re.DOTALL)
    html = re.sub(r'\bxmlns:xlink=', 'xmlnsXlink=', html)
    html = re.sub(r'\bxml:space=', 'xmlSpace=', html)
    
    svg_attrs = ['viewBox', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill-rule', 'clip-rule', 'stroke-miterlimit', 'stroke-dasharray', 'stroke-dashoffset']
    for attr in svg_attrs:
        camel = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), attr)
        html = re.sub(rf'\b{attr}=', f'{camel}=', html)
        
    return html

def download_image(url):
    # Returns local filename
    if url.startswith('/images/'):
        # It's a local image that we moved to assets
        filename = os.path.basename(url)
        return filename
    if url.startswith('/assets/'):
        return os.path.basename(url)
    if not url.startswith('http'):
        return None
        
    parsed = urlparse(url)
    basename = os.path.basename(parsed.path)
    if not basename:
        basename = "image.png"
    
    # decode URL encoded characters
    import urllib.parse
    basename = urllib.parse.unquote(basename)
    
    # safe filename
    safe_name = re.sub(r'[^a-zA-Z0-9_\-\.]', '_', basename)
    
    # unique name
    hash_str = hashlib.md5(url.encode()).hexdigest()[:6]
    final_name = f"{hash_str}_{safe_name}"
    
    local_path = os.path.join(DOWNLOADED_DIR, final_name)
    if not os.path.exists(local_path):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req) as response, open(local_path, 'wb') as out_file:
                out_file.write(response.read())
        except Exception as e:
            print(f"Failed to download {url}: {e}")
            return None
    return "downloaded/" + final_name

def process_page(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Find the const html = `...`; block
    match = re.search(r'const html\s*=\s*`([\s\S]*?)`;', content)
    if not match:
        return
        
    html_block = match.group(1)
    
    # Split into sections. Naive approach: find <section ...> ... </section>
    sections = []
    # Using a simple iterative finding, assuming sections are top-level in the html block
    # (No nested sections)
    for m in re.finditer(r'(<section[^>]*>)([\s\S]*?)(</section>)', html_block):
        sections.append({
            'full': m.group(0),
            'open': m.group(1),
            'inner': m.group(2),
            'close': m.group(3)
        })
        
    if not sections:
        return
        
    page_name = os.path.splitext(os.path.basename(filepath))[0]
    component_names = []
    
    for i, sec in enumerate(sections):
        # determine a name
        name_match = re.search(r'id="([^"]+)"', sec['open'])
        if name_match:
            comp_name = f"{page_name}{name_match.group(1).replace('-', '').title()}Section"
        else:
            class_match = re.search(r'class="([^"]+)"', sec['open'])
            if class_match and 'hero' in class_match.group(1):
                comp_name = f"{page_name}HeroSection"
            else:
                comp_name = f"{page_name}Section{i+1}"
                
        # sanitize name
        comp_name = re.sub(r'[^a-zA-Z0-9]', '', comp_name)
        component_names.append(comp_name)
        
        sec_html = sec['full']
        
        # find all images and replace
        # <img ... src="URL" ...>
        media_imports = []
        import_statements = []
        
        def src_replacer(m):
            full_tag = m.group(0)
            src_val = m.group(1)
            local_rel = download_image(src_val)
            if local_rel:
                var_name = f"media{len(media_imports)}"
                media_imports.append((var_name, f"../assets/{local_rel}"))
                # replace src="URL" with src={var_name}
                return full_tag.replace(f'src="{src_val}"', f'src={{{var_name}}}')
            return full_tag
            
        sec_html = re.sub(r'<img[^>]+src="([^"]+)"[^>]*>', src_replacer, sec_html)
        
        # Also check for inline styles with background-image: url(...)
        # Skipping for now to keep it simple, unless necessary.
        
        # convert to JSX
        jsx = html_to_jsx(sec_html)
        
        # Write component
        imports_str = "\n".join([f"import {var} from '{path}';" for var, path in media_imports])
        comp_code = f"""{imports_str}
{"" if not imports_str else "\n"}import React from 'react';

export default function {comp_name}() {{
  return (
    {jsx}
  );
}}
"""
        with open(os.path.join(COMPONENTS_DIR, f"{comp_name}.tsx"), 'w', encoding='utf-8') as f:
            f.write(comp_code)
            
    # update page file
    # Replace the html block and parse(html) with component imports and usage
    imports_to_add = "\n".join([f"import {name} from '../components/{name}';" for name in component_names])
    components_usage = "\n      ".join([f"<{name} />" for name in component_names])
    
    # remove const html
    new_content = re.sub(r'const html\s*=\s*`[\s\S]*?`;', '', content)
    
    # remove parse(html)
    new_content = re.sub(r'\{\s*parse\(html\)\s*\}', components_usage, new_content)
    
    # replace import parse from 'html-react-parser';
    new_content = re.sub(r'import parse from \'html-react-parser\';', imports_to_add, new_content)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
for f in os.listdir(PAGES_DIR):
    if f.endswith('.tsx'):
        print(f"Processing {f}...")
        process_page(os.path.join(PAGES_DIR, f))
print("Done!")
