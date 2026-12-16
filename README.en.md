# After Rain · Linchuan 2353

[中文](README.md) · [Community guide](COMMUNITY.md) · [Report a problem](https://github.com/sioneden520-ai/AfterRain/issues/new/choose)

After Rain was inspired by *Girls’ Last Tour*. I love the quiet stretches when the two of them wander through an empty city, stop for a bite to eat, or listen to the rain tapping on their helmets.

I’m trying to make a walking simulator that feels a little like that. When you’ve got some time to kill, drop in and wander around. Poke your head into a shop, go upstairs to look out the window, or take the subway and get off somewhere new. Go as far as you feel like.

I’m new to game development. I’ve been building this city with AI and learning as I go. It’s still pretty rough. Some buildings look too much alike, whole streets feel empty, and you’ll sometimes see objects clipping through walls or textures flickering.

I’ve opened up the project so we can build the city together. Remodel a building, furnish an empty room, or leave a handwritten note on a desk. If you don’t code, you’re just as welcome to share an idea in [Issues](https://github.com/sioneden520-ai/AfterRain/issues).

## How to play

[Download the offline game · 7.2.0 (ZIP)](https://github.com/sioneden520-ai/AfterRain/releases/download/v7.2.0/AfterRain-Offline-7.2.0.zip)

Unzip the offline package, open `index.html` in a desktop browser and click **进入旧城**. The game is in Chinese.

| Controls | Action |
| --- | --- |
| WASD | Move |
| Mouse or arrow keys | Look around |
| Hold right mouse button | Zoom in |
| Shift / Space | Run / jump |
| E | Interact, inspect or confirm |
| F | Toggle flashlight |
| M | Open map and select a destination |
| K / J | Investigation board / journal |
| A / D | Tune the receiver, then press E when the signal stabilizes |
| V | Stop playback |
| L | Track streetlights |
| G / R / T | Change season / weather / time of day |
| H | Toggle interface |
| Esc / P | Pause or go back |

<details>
<summary>Building from a GitHub source download</summary>

Install Node.js 22 or later. Open a terminal in the folder containing `package.json` and run the following commands.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

Open `dist/index.html` to play offline.

</details>

**No political elements are accepted in the official repository.** Read the [content rules](CONTENT_RULES.md) and [contribution guide](CONTRIBUTING.md) before submitting work.

[GPL-3.0-only](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
