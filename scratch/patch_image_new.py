from PIL import Image, ImageDraw, ImageFont
import urllib.request
import os

img_path = 'scratch/dashboard.png'
out_path = 'images/dashboard_patched.png'

# Create images folder if not exists
os.makedirs('images', exist_ok=True)

img = Image.open(img_path)
draw = ImageDraw.Draw(img)

# The image is 2776 x 1644
# Top left white header area where the logo sits
# We'll white out a safe box: x=20 to x=600, y=20 to y=100
draw.rectangle([20, 20, 600, 100], fill=(255, 255, 255))

# Draw the two overlapping ellipses for the logo (approximate)
logo_x = 55
logo_y = 55

# Draw first ellipse (tilted left-to-right)
# In PIL, drawing tilted ellipses directly is not supported by ImageDraw.
# We will draw lines in a shape of an infinity symbol or just 2 circles.
# Let's draw two overlapping circles for the "intersecting loops" look
draw.ellipse([logo_x - 30, logo_y - 15, logo_x + 5, logo_y + 15], outline=(0, 0, 0), width=6)
draw.ellipse([logo_x - 5, logo_y - 15, logo_x + 30, logo_y + 15], outline=(0, 0, 0), width=6)

# Load fonts
try:
    font_main = ImageFont.truetype("C:\\Windows\\Fonts\\arialbd.ttf", 34)
    font_sub = ImageFont.truetype("C:\\Windows\\Fonts\\arialbd.ttf", 12)
except:
    font_main = ImageFont.load_default()
    font_sub = ImageFont.load_default()

# Draw 'ZTverse'
text_x = logo_x + 45
text_y = logo_y - 18
draw.text((text_x, text_y), "ZTverse", fill=(0, 0, 0), font=font_main)

# Draw '— S T U D I O S —'
text_sub_y = text_y + 36
draw.text((text_x + 5, text_sub_y), "— S T U D I O S —", fill=(0, 0, 0), font=font_sub)

img.save(out_path)
print(f"Saved newly patched image to {out_path}")
