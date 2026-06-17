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
# In the original, the red icon is around x=30, y=30, and the text follows.
# We'll just white out a safe box: x=20 to x=600, y=20 to y=100
draw.rectangle([20, 20, 600, 100], fill=(255, 255, 255))

# Now we draw our ZTverse Studios logo
# Let's draw the red rounded square
def draw_rounded_rect(draw, xy, rad, fill):
    x0, y0, x1, y1 = xy
    draw.rectangle([x0, y0 + rad, x1, y1 - rad], fill=fill)
    draw.rectangle([x0 + rad, y0, x1 - rad, y1], fill=fill)
    draw.pieslice([x0, y0, x0 + rad * 2, y0 + rad * 2], 180, 270, fill=fill)
    draw.pieslice([x1 - rad * 2, y0, x1, y0 + rad * 2], 270, 360, fill=fill)
    draw.pieslice([x0, y1 - rad * 2, x0 + rad * 2, y1], 90, 180, fill=fill)
    draw.pieslice([x1 - rad * 2, y1 - rad * 2, x1, y1], 0, 90, fill=fill)

# Draw red box (scaled up a bit since the image is 2776px wide, things are high-res)
box_x = 38
box_y = 30
box_size = 56
draw_rounded_rect(draw, [box_x, box_y, box_x + box_size, box_y + box_size], 12, fill=(240, 56, 56))

# Load font
try:
    font_zt = ImageFont.truetype("C:\\Windows\\Fonts\\arialbd.ttf", 32)
    font_text = ImageFont.truetype("C:\\Windows\\Fonts\\arialbd.ttf", 36)
except:
    font_zt = ImageFont.load_default()
    font_text = ImageFont.load_default()

# Draw 'ZT' in the box
draw.text((box_x + 9, box_y + 10), "ZT", fill=(255, 255, 255), font=font_zt)

# Draw 'ZTverse Studios'
text_x = box_x + box_size + 16
text_y = box_y + 8
draw.text((text_x, text_y), "ZTverse Studios", fill=(17, 24, 39), font=font_text)

img.save(out_path)
print(f"Saved patched image to {out_path}")
