import os
import json

MEDIA_DIR = 'assets/media'
OUTPUT_FILE = 'assets.json'

ALLOWED_EXTENSIONS = {
    'image': ['.jpg', '.jpeg', '.png', '.heic', '.webp'],
    'video': ['.mp4', '.mov', '.webm']
}

def get_file_type(filename):
    ext = os.path.splitext(filename)[1].lower()
    for type_name, extensions in ALLOWED_EXTENSIONS.items():
        if ext in extensions:
            return type_name
    return None

def generate_assets():
    assets = []
    if not os.path.exists(MEDIA_DIR):
        print(f"Directory {MEDIA_DIR} not found.")
        return

    for filename in os.listdir(MEDIA_DIR):
        file_type = get_file_type(filename)
        if file_type:
            assets.append({
                'src': f"{MEDIA_DIR}/{filename}",
                'type': file_type,
                'name': filename
            })
    
    # Sort assets to ensure consistent order (optional, maybe by date if possible, but name for now)
    assets.sort(key=lambda x: x['name'])

    with open(OUTPUT_FILE, 'w') as f:
        json.dump(assets, f, indent=2)
    
    print(f"Generated {OUTPUT_FILE} with {len(assets)} items.")

if __name__ == "__main__":
    generate_assets()
