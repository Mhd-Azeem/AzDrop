from pathlib import Path
from PIL import Image, ImageDraw

art = Image.new('RGB', (512, 512), '#151A1B')
draw = ImageDraw.Draw(art)
draw.rounded_rectangle((137, 185, 375, 363), radius=46, fill='#28302E', outline='#B7F34C', width=17)
draw.line([(256, 319), (256, 126)], fill='#B7F34C', width=26)
draw.line([(203, 179), (256, 126), (309, 179)], fill='#B7F34C', width=26, joint='curve')
art.save('docs/az-drop-icon.png')

web_images = Path('web/public/images')
icons = list(web_images.glob('android-chrome-*.png'))
icons += [web_images / name for name in (
    'favicon-96x96.png', 'favicon-96x96-notification.png', 'apple-touch-icon.png', 'mstile-150x150.png'
)]
icons += list(Path('native/app/android/app/src/main/res').glob('mipmap-*/*.png'))
icons += list(Path('native/app/ios/Runner/Assets.xcassets/AppIcon.appiconset').glob('*.png'))
for icon in icons:
    with Image.open(icon) as original:
        dimensions = original.size
    art.resize(dimensions, Image.Resampling.LANCZOS).save(icon)
art.save('native/app/windows/runner/resources/app_icon.ico',
         sizes=[(16, 16), (32, 32), (48, 48), (128, 128), (256, 256)])
