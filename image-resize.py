import os
from PIL import Image

img_dir = "static/maps/portland_unique_bike_parking/images" # Point this to your qgis2web images folder
max_width = 300

for filename in os.listdir(img_dir):
    if filename.lower().endswith((".jpg", ".jpeg", ".png")):
        filepath = os.path.join(img_dir, filename)
        with Image.open(filepath) as img:
            if img.width > max_width:
                ratio = max_width / float(img.width)
                new_height = int(float(img.height) * ratio)
                img = img.resize((max_width, new_height), Image.Resampling.LANCZOS)
            
            # Convert PNG photos to JPEG or optimize
            if filename.lower().endswith((".jpg", ".jpeg")):
                img.save(filepath, "JPEG", quality=80, optimize=True)
            else:
                img.save(filepath, optimize=True)