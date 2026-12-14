# Pulse Studio

**[Open Pulse Studio](https://pulse-studio-sevenfourone.dimitri-base-eth.chatgpt.site/)** · **[Download the full runtime and plugin](https://pulse-studio-sevenfourone.dimitri-base-eth.chatgpt.site/download/pulse-studio.zip)**

Pulse Studio is a working editorial production app. Open the hosted Studio for research, projects, revision history, agent tools, media, review and publishing handoffs. Sign in to save. The public preview uses examples.

For a local workspace, extract the full runtime ZIP, open the directory containing its package.json and use Node 22.13 or newer. On macOS or Linux run:

```sh
PULSE_LOCAL_MODE=true npm start
```

Open http://127.0.0.1:8787. Keep this process on loopback. Local mode grants workspace access to local callers. The runtime README covers plugin installation, rendering dependencies, model adapters and editorial gates.

## Optional companion in this repository

This repository contains the small offline Campaign Kit. The full Studio is distributed separately through the links above.

Turn a brief into four channel drafts, four original poster layouts and a silent motion graphic. Runs locally in the browser. No account, API key, package install or server required.

**[Download the companion ZIP](https://github.com/FibonacciAi/pulse-studio-kit/archive/refs/heads/main.zip)**, extract the folder and open **index.html** in a recent desktop Chrome. Keep the JS and CSS files beside it.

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

## Save a companion draft in local Studio

1. In local Pulse Studio create a uniquely named creator project with X, TikTok and YouTube enabled.
2. Export and extract a campaign ZIP. Inspect content-pack.json. Use public sources only.
3. From this repository run the following with your file path and project name:

```sh
node handoff.mjs /path/to/content-pack.json "My project"
```

The command contacts only local Studio. It checks the project, then submits an unscheduled draft with the native save tool. Matching content is reused. Review the draft in Studio. No review, payment or publication is performed. The Instagram caption stays in handoff.txt because the native creator contract does not accept it. The graphics, source notes and video stay in your exported files. The command imports copy, script, card text and supported source links only.
