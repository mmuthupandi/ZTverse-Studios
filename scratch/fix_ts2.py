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
    # Fix required=""
    new_content = re.sub(r'required=""', 'required', new_content)
    # Fix required="true" or similar if they exist
    new_content = re.sub(r'required="[^"]*"', 'required', new_content)
    # Fix rows="4"
    new_content = re.sub(r'rows="(\d+)"', r'rows={\1}', new_content)
    
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as file:
            file.write(new_content)
print("Fixed TS errors for boolean and number attributes.")
