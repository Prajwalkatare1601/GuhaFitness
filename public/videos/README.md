# GUHA FITNESS — Hero Video Replacement Guide

The current hero video files (`guha-hero.mp4` and `guha-hero.webm`) are **temporary stock B-roll montage placeholders** sourced from public-domain strength training footage and color-graded to match GUHA FITNESS's dark obsidian palette (`#080808`).

## How to Replace with Official GUHA FITNESS Footage

1. Export a 10–18 second seamless loop showcasing GUHA FITNESS Bengaluru athletes, barbell/dumbbell lifts, functional turf work, and gym floor interiors.
2. Encode both **MP4 (H.264)** and **WebM (VP9)** with no audio track (`-an`) and `+faststart` for instant streaming:
   - `public/videos/guha-hero.mp4` (target 2–5 MB, 1920x1080 or 1280x720)
   - `public/videos/guha-hero.webm` (target 1.5–4 MB, 1920x1080 or 1280x720)
3. Update `public/images/hero-poster.webp` with a sharp high-contrast opening frame from your new footage (used as the immediate LCP poster before video buffers).

Example `ffmpeg` optimization command:

```bash
ffmpeg -i raw-guha-hero.mov -an -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -c:v libx264 -preset slow -crf 23 -movflags +faststart -pix_fmt yuv420p public/videos/guha-hero.mp4

ffmpeg -i raw-guha-hero.mov -an -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -c:v libvpx-vp9 -crf 32 -b:v 0 public/videos/guha-hero.webm
```
