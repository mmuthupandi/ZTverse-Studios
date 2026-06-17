import os
import re

COMPONENTS_DIR = r"d:\Projects\ZT_Projects\ZTverse_Studios\src\components"

for f in os.listdir(COMPONENTS_DIR):
    if not f.endswith('.tsx'):
        continue
    filepath = os.path.join(COMPONENTS_DIR, f)
    with open(filepath, 'r', encoding='utf-8') as file:
        content = file.read()
        
    new_content = content
    # Fix srcSet
    new_content = re.sub(r'\bsrcset=', 'srcSet=', new_content)
    # Fix msTransform
    new_content = re.sub(r'\bMsTransform\b', 'msTransform', new_content)
    # Remove custom attributes
    new_content = re.sub(r'\bsection(?:-0[1-9])?="[^"]*"', '', new_content)
    new_content = re.sub(r'\bhero(?:-[a-z]+)?="[^"]*"', '', new_content)
    
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as file:
            file.write(new_content)
print("Fixed TS errors.")
