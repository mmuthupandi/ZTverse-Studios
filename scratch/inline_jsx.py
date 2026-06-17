import os
import re
import urllib.request
import hashlib
from urllib.parse import urlparse

PAGES_DIR = r"d:\Projects\ZT_Projects\ZTverse_Studios\src\pages"
ASSETS_DIR = r"d:\Projects\ZT_Projects\ZTverse_Studios\src\assets"
DOWNLOADED_DIR = os.path.join(ASSETS_DIR, "downloaded")

if not os.path.exists(DOWNLOADED_DIR):
    os.makedirs(DOWNLOADED_DIR)

def html_to_jsx(html):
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
        
    html = re.sub(r'\bsrcset=', 'srcSet=', html)
    html = re.sub(r'\bMsTransform\b', 'msTransform', html)
    html = re.sub(r'\bsection(?:-0[1-9])?="[^"]*"', '', html)
    html = re.sub(r'\bhero(?:-[a-z]+)?="[^"]*"', '', html)
    html = re.sub(r'required=""', 'required', html)
    html = re.sub(r'required="[^"]*"', 'required', html)
    html = re.sub(r'rows="(\d+)"', r'rows={\1}', html)
    html = re.sub(r'maxlength="(\d+)"', r'maxLength={\1}', html)
    
    # fix inline scripts
    html = re.sub(r'<script>.*?</script>', '', html, flags=re.DOTALL)
    html = re.sub(r'\bonmouseout="[^"]*"', '', html)
    html = re.sub(r'\bonmouseover="[^"]*"', '', html)
        
    return html

def download_image(url):
    if url.startswith('/images/'):
        return os.path.basename(url)
    if url.startswith('/assets/'):
        return os.path.basename(url)
    if not url.startswith('http'):
        return None
        
    parsed = urlparse(url)
    basename = os.path.basename(parsed.path)
    if not basename:
        basename = "image.png"
    
    import urllib.parse
    basename = urllib.parse.unquote(basename)
    safe_name = re.sub(r'[^a-zA-Z0-9_\-\.]', '_', basename)
    hash_str = hashlib.md5(url.encode()).hexdigest()[:6]
    final_name = f"{hash_str}_{safe_name}"
    local_path = os.path.join(DOWNLOADED_DIR, final_name)
    
    if not os.path.exists(local_path):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req) as response, open(local_path, 'wb') as out_file:
                out_file.write(response.read())
        except Exception as e:
            pass
    return "downloaded/" + final_name

def process_page(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    match = re.search(r'const html\s*=\s*`([\s\S]*?)`;', content)
    if not match:
        return
        
    html_block = match.group(1)
    
    media_imports = []
    
    def src_replacer(m):
        full_tag = m.group(0)
        src_val = m.group(1)
        local_rel = download_image(src_val)
        if local_rel:
            var_name = f"media{len(media_imports)}"
            media_imports.append((var_name, f"../assets/{local_rel}"))
            return full_tag.replace(f'src="{src_val}"', f'src={{{var_name}}}')
        return full_tag
        
    html_block = re.sub(r'<img[^>]+src="([^"]+)"[^>]*>', src_replacer, html_block)
    
    jsx = html_to_jsx(html_block)
    
    imports_str = "\n".join([f"import {var} from '{path}';" for var, path in media_imports])
    
    new_content = re.sub(r'const html\s*=\s*`[\s\S]*?`;', '', content)
    
    # replace parse(html) with JSX
    # Sometimes it's {parse(html)}, sometimes just parse(html)
    new_content = re.sub(r'\{\s*parse\(html\)\s*\}', jsx, new_content)
    new_content = re.sub(r'parse\(html\)', jsx, new_content)
    
    # remove import parse from 'html-react-parser';
    new_content = re.sub(r"import parse from 'html-react-parser';\n?", "", new_content)
    
    # prepend imports
    if imports_str:
        new_content = imports_str + "\n" + new_content
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
for f in os.listdir(PAGES_DIR):
    if f.endswith('.tsx'):
        print(f"Processing {f}...")
        process_page(os.path.join(PAGES_DIR, f))
print("Done inline JSX conversion!")
