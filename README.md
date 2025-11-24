# ruTorrent DoraTheme

Dark theme with **violet/indigo** accents for ruTorrent 4.x

## Preview

- Dark mode deep background (#0a0a0f)
- Indigo accent color (#6366f1)
- Modern Inter font
- Smooth transitions
- Custom progress bars (violet gradient)

## Installation

```bash
cd /var/www/rutorrent/plugins/theme/themes
git clone <repo> DoraTheme
# OR copy files manually

chown -R www-data:www-data /var/www/rutorrent/plugins/theme/themes/DoraTheme
```

Then select **DoraTheme** in ruTorrent Settings > UI > Theme

## Files

- `style.css` - Main styles
- `stable.css` - Table styles
- `plugins.css` - Plugin-specific styles
- `init.js` - Progress bar colors (required!)
- `images/` - Theme images (copy from MaterialDesign or original)

## Customization

### Change accent color

Edit `init.js`:
```javascript
// Change these hex values
this.prgStartColor = new RGBackground("#6366f1");  // Start color
this.prgEndColor = new RGBackground("#818cf8");    // End color
```

Edit CSS files and replace:
- `#6366f1` (main accent)
- `#818cf8` (light accent)
- `#4f46e5` (dark accent)

### Color presets

**Cyan:**
- Main: `#06b6d4`
- Light: `#22d3ee`
- Dark: `#0891b2`

**Green:**
- Main: `#22c55e`
- Light: `#4ade80`
- Dark: `#16a34a`

**Orange:**
- Main: `#f97316`
- Light: `#fb923c`
- Dark: `#ea580c`

## Requirements

- ruTorrent 3.x or 4.x
- Theme plugin enabled

## Credits

Based on ruTorrent-MaterialDesign by Phlo
Modernized by Claude for Yves
