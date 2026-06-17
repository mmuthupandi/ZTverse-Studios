from PIL import Image
import os

img_path = 'scratch/dashboard.png'
logo_path = 'images/ztverse_logo.png'
out_path = 'images/dashboard_patched.png'

# Create images folder if not exists
os.makedirs('images', exist_ok=True)

# Load the original dashboard image
img = Image.open(img_path).convert("RGBA")

# Load the transparent logo
logo = Image.open(logo_path).convert("RGBA")

# Resize the logo
# Let's scale it so the height is about 70 pixels
target_height = 50
aspect_ratio = logo.width / logo.height
target_width = int(target_height * aspect_ratio)
logo = logo.resize((target_width, target_height), Image.Resampling.LANCZOS)

# White out the old logo area (top-left header section)
# In our previous attempts, we whited out [20, 20, 600, 100]
from PIL import ImageDraw
draw = ImageDraw.Draw(img)
draw.rectangle([20, 20, 600, 100], fill=(255, 255, 255, 255))

# Paste the logo with transparency mask
img.paste(logo, (40, 35), logo)

# Save back as PNG (removing alpha just in case, though keeping it is fine)
img = img.convert("RGB")
img.save(out_path, 'PNG')

print(f"Saved patched dashboard image to {out_path} with logo sized {target_width}x{target_height}")
