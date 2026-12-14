# Pulse Studio · Campaign Kit

Turn a brief into four channel drafts, four original poster layouts and a silent motion graphic. Runs locally in the browser. No account, API key, package install or server required.

**[Download the ZIP](https://github.com/FibonacciAi/pulse-studio-kit/archive/refs/heads/main.zip)**, extract the folder and open **index.html** in a recent desktop Chrome. Keep the JS and CSS files beside it.

Or clone the kit:

```sh
git clone https://github.com/FibonacciAi/pulse-studio-kit.git
cd pulse-studio-kit
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000.

## Try a campaign

1. Choose a sample or start blank. Set your brand, headline, details, call to action and source note. You can supply your own PNG, JPEG or WebP.
2. Inspect square, feed, vertical and wide layouts. Select a destination to edit its caption. Suggestions are templates. Edited captions stay independent until you restore the suggestion.
3. Review the four captions and check your source and image permissions. Download the ZIP for four PNG files, an unpublished content-pack JSON draft and handoff notes.
4. For a silent six-second animation, select a layout, choose **Save video**, review it and keep the tab visible. Video requires canvas capture and MediaRecorder support. The browser chooses WebM or MP4. Use the PNGs if video is unavailable.

This is the standalone campaign editor. It does not connect to social accounts, publish anything, call a model or verify facts. Review clears on edits. Refreshing closes your session, so export first. Only include source notes you intend to share with the recipient of the ZIP.

## Adapt it

Edit brand.js for sample briefs and colors. art.js draws the poster and motion frames. editor.js manages checks and local exports. zip.js packages files in the browser. No build step.

Smoke test by changing a headline, editing a single caption and switching layouts. A missing source or overlong X caption should block export. Try **Reset** to return to the selected sample.
