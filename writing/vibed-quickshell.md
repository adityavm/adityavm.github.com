---
title: vibed quickshell and my new desktop
date: 2026-12-05
slug: vibed-quickshell-new-desktop
category: longform
---

Last weekend I saw a [Reddit post on r/unixporn](https://www.reddit.com/r/unixporn/comments/1y6j6ip/aerospace_fuck_my_computer_quickshell_running_on/) about someone having ported [Quickshell][] over to MacOS. I've been using [Ubersicht][] to draw widgets on my desktop for years, but it's pretty limited in what it can do and I've missed the Linux cosmetic bells and whistles[^1]. So the idea of being able to use Quickshell was very tempting.

[^1]: So much so that I've tried installing Arch on a couple of my other (previously Windows) machines. I wouldn't have bothered earlier, but now with LLMs for help, the process is really smooth.

So a weekend, and about A$50 later, I have both [quickshell-macos][] and [quickshell-widgets][][^3].

[^3]: Neither being _released_ here. They're public and can be used for reference, but use at your own discretion and risk.

![gif recorded purely by my pi btw](../../images/quickshell-macos-rice.gif)

My visuals are heavily borrowed from the original Reddit post that triggered all of this, but I am going to slowly iterate on this to make it more mine. Like every new tool, it's not immediately clear what I can do with it, but being able to vibe-code custom command line tools and then using them via Quickshell in some way or another seems pretty powerful.

---

With LLMs, I've felt the inertia of moving between tools reduce. LLMs are pretty good at helping port settings and behaviour over to the new tool, preserving old habits and workflows as much as possible while being able to take advantage of newer tech. I already [rewrote my Neovim config][] making it a lot faster. Then I replaced [Yabai][] with [OmniWM][], getting Sonnet to update my [skhd][] keybinds to work with OmniWM, making that transition seamless. Now I've moved from Ubersicht to Quickshell, allowing me to also remove [JankyBorders][]. I have the same widgets as before, now more supercharged due to better system integration, and using less resources[^2].

[^2]: ... in most cases. With more capabilities come more carelessness, so my active focus ring is now an animated dithered border which uses more resources than anything the previous set up did.

If there is nothing to move to, I can (usually) just build it. All this freedom has done is illustrate how bad I am at writing specs.

[Quickshell]: https://github.com/quickshell-mirror/quickshell
[Ubersicht]: https://github.com/felixhageloh/uebersicht
[quickshell-macos]: https://github.com/adityavm/quickshell-macos
[quickshell-widgets]: https://github.com/adityavm/quickshell-widgets
[rewrote my Neovim config]: /writing/llm-neovim-config/
[Yabai]: https://github.com/koekeishiya/yabai
[OmniWM]: https://github.com/BarutSRB/OmniWM
[skhd]: https://github.com/koekeishiya/skhd
[JankyBorders]: https://github.com/FelixKratz/JankyBorders
