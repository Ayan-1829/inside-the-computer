# Version Log: Inside the Computer

This file records every update to the project, with the prompts that asked for it.

Times are in UTC, with Dhaka time (UTC+6) in brackets. Prompt times come from the saved conversation record, where they were recorded to the second. Delivery times come from the finished files.

Add a new section at the top of "Versions" for each future update.

From 6.0.0 on, work is done in the `v6` folder. The `v5` folder keeps the site as it was at 5.28.0, as a record of the previous state.

From 7.0.0 on, work is done in the `v7` folder. The `v6` folder keeps the site as it was at 6.10.1, so it can be rolled back to.

From 8.0.0 on, work is done in the `v8` folder. The `v7` folder keeps the site as it was at 7.3.3, so it can be rolled back to.

## Summary

| Version | Date (UTC) | Delivered | Main change |
|---|---|---|---|
| 8.10.1 | 2026-12-07 | — | A small bar at the top of an inside part's details panel: back to the part it is in, and its neighbours there (for the DAC: Speakers, then DAC, Amplifier, Magnet, Voice coil, Cone), staying at the top as the panel scrolls |
| 8.10.0 | 2026-12-07 | — | A speed choice (0.5× to 1.5×) for the narrator's voice; the rating question after 25 pages or 10 minutes; clicking a part in a 3D view flies into its own 3D model (with a trail back out), and new 3D models inside the chips: ALU, logic unit, registers, cache, control unit, DRAM chip |
| 8.9.0 | 2026-12-03 | — | The 3D models open up with every part in its own space, and have many more parts; each part's video is a 3D animation about the computer part (the speakers' phone-speaker video replaced), and all 213 videos rechecked; the analytics reports list every country, city and visitor instead of the first 60 |
| 8.8.3 | 2026-11-28 | — | A video box (the part's YouTube video) under the real photos box; the boxes spread evenly down the left side, sized from the picture so they grow in full screen |
| 8.8.2 | 2026-11-28 | — | In full screen the bar (Real photos, the instruction, 3D view and the "How it works" controls) shows along the picture's bottom; a new photo of a desktop computer for the home page |
| 8.8.1 | 2026-11-28 | — | The "How it works" (and power-on) controls sit in the bar under the picture, at its right end, level with the instruction; on a component's page the instruction moves to the left |
| 8.8.0 | 2026-11-28 | — | On each component's page, small boxes at the top left of the picture: a still of its 3D model (opens the 3D view) and its real photos; they hide while "How it works" plays. The picture's border now also holds the bar under it, with the instruction inside |
| 8.7.2 | 2026-11-28 | — | The game controller's 3D model is laid out like its 2D drawing (D-pad left, buttons right, both thumbsticks in the middle; board, battery and rumble motors inside), with the same labels |
| 8.7.1 | 2026-11-28 | — | The game controller's 3D model has its sticks and buttons where a real one does, all on the body, with the A B X Y letters upright |
| 8.7.0 | 2026-11-28 | — | A "3D view" button on the home page's 18 components (and the SSD and hard drive), and on the home page itself, opens a 3D model to turn, zoom, label and open up; labels lead to each part's page |
| 8.6.0 | 2026-11-21 | — | "How it works" for cooling (6 steps: heat, thermal paste, heat pipes, fins, fan, speed control) and the CPU (7 steps, one per part: clock, bus interface and cache, control unit, decoder, registers, ALU, and the 8086); “8086” is read “eighty eighty-six” |
| 8.5.1 | 2026-11-21 | — | The narrator reads decimal numbers properly (“3.3 volts”, “0.1 milliseconds”, “M dot 2”) instead of stopping at the point; dx and dy, “1 volt”, the doubled “standby”, and abbreviations a voice says wrongly (DRAM, LED, PCIe, UEFI, I/O, GB) fixed; a permanent speech test |
| 8.5.0 | 2026-11-21 | — | The power-on walkthrough works like "How it works": each step's caption in the box above the picture (which moves down and shrinks to make room), read aloud, with the controls on the diagram; the pop-up step window and all its code removed |
| 8.4.0 | 2026-11-21 | — | "How it works" animations for the power button (a new inside view with 4 parts), power supply, motherboard, RAM, graphics card, SSD and hard drive (39 narrated steps); the power-on walkthrough's steps now collect on the Computer page; the rating question opens in the middle of the screen with the page behind it blurred |
| 8.3.0 | 2026-11-21 | — | The DRAM chip and its six parts draw again (blank since v7); real photos for 124 more parts (143 in all, 158 new photos from Wikimedia Commons, each checked by eye and credited), including motherboard parts, drive internals, silicon dies and 29 of the 34 chips; a rating question (1 to 5 stars) after 15 pages or 5 minutes in a visit, shown once; ratings stored in the Feedback tab and analysed in the Summary and a Ratings section of each report |
| 8.2.5 | 2026-10-28 | — | The 8086 accepts textbook-style (MASM/TASM) programs: .MODEL, .STACK, .DATA, .CODE, main PROC / ENDP, MOV AX, @DATA and END main; tested with the 8086 promo video's program and two textbook examples |
| 8.2.4 | 2026-10-26 | — | The step note has one fixed size (the picture's full width, two lines tall), so the picture under it no longer changes size from step to step; all 2,192 notes fit in two lines |
| 8.2.3 | 2026-10-26 | — | Step notes never cover the picture: it moves down below the note while one shows; no note outlives its page (8086 after Step, reset or leaving; the AND gate's note after going home); leaving the 8086 for any other part stops its program |
| 8.2.2 | 2026-10-17 | — | Fixes found while recording the promo video: ?intro and ?tour work again, campaign tags (?utm_…) reach the visit counter, and leaving the 8086 mid-play no longer leaves its note on the next page |
| 8.2.1 | 2026-10-11 | — | Every part's photos start with the real thing as you'd see it, then opened up: 7 new photos (an opened microphone module and a microphone taken apart; outside photos of the keyboard, mouse, printer, game controller and hard drive), and the RAM and storage galleries reordered |
| 8.2.0 | 2026-10-11 | — | A shorter tour (5 steps; its description step shows the part's own description); the "Click me" ring leads Computer → CPU → ALU → Logic unit → AND gate and has you flip its switches; level gauge removed and the instruction centred under the picture; darker page background in both themes; Privacy, credit and Feedback in one slim line at the bottom; after the gate the ring points back to the computer; a distinct natural man's voice at the microphone |
| 8.1.1 | 2026-10-08 | — | Text back on the five sizes (13 px smallest) and the main new texts one size larger; the diagrams back to v7's size (the bar under the picture had shrunk them by up to 10 %) |
| 8.1.0 | 2026-10-08 | — | Fresher emerald green on cool grey; real photos (38, from Wikimedia Commons) for 19 parts in the panel, hover card and a photo viewer; a level gauge, a "Real photos" button and the instruction in a bar under the picture (never over it); level icons in the welcome card, breadcrumb and gauge; animated pictures in the tour; a magnifier on the hovered part |
| 8.0.0 | 2026-10-08 | — | v8: a visitor guide that shows what to do. A "start here" card on the home page, a glow that sweeps across the clickable parts, a "Click me" ring on one part, a bold instruction pill (also on phones), a guided tour with a spotlight (first visit, "How to use"), an explored-parts counter with ticks in the Overview, a note on reaching each new level, and "Go deeper" links near the top of every part |
| 7.3.3 | 2026-10-05 | — | Author links go to the portfolio's new address, https://ayan-1829.github.io/ |
| 7.3.2 | 2026-10-05 | — | Real site address in every page's links and previews; Google Search Console verification tag |
| 7.3.1 | 2026-09-29 | — | Device diagrams: arrows from each name to its part, names moved closer; step captions are one or two plain lines with no heading |
| 7.3.0 | 2026-09-28 | — | Five text sizes across the site (8086 excepted); bigger text in the nine device diagrams, which shrink smoothly while a step's note shows; louder sounds; a louder, 15-second first-visit intro |
| 7.2.0 | 2026-09-28 | — | The nine devices' "How it works" is narrated: each step's title and explanation are read aloud in a natural voice (Google's first), and the next step waits for the voice |
| 7.1.2 | 2026-09-28 | — | The "How it works" controls no longer cover text in the device diagrams; the intro is about 19 seconds |
| 7.1.1 | 2026-09-28 | — | Videos: no "Play" label (a click on the item opens it); the page behind the video window is darker and blurred |
| 7.1.0 | 2026-09-28 | — | Intro: now 25 seconds, with the OS loading from storage into RAM, and a final wide shot that shows the whole system; chip and gate diagrams centred; focus darker and more blurred; no yellow tint in the window corners |
| 7.0.0 | 2026-09-28 | — | v7: a start screen on the first visit (dark, with only the power button lit) that plays a fast boot with nothing else on screen, then reveals the site; parts out of focus now blur as well as fade, in every animation and focus |
| 6.10.1 | 2026-09-28 | — | Fixes: the power-on walkthrough plays again (6.10.0 broke it); the microphone's and speakers' voices start straight away; "Learn more" videos show thumbnails |
| 6.10.0 | 2026-09-28 | — | Site-wide: "Learn more" videos play in a window on the site; a volume slider (one volume for every animation, 100 % by default and louder) replaces the on/off button; power-on dots carry one- or two-word labels; the 8086 shows a short step note, and its effective address travels on its own address wire instead of the data bus |
| 6.9.1 | 2026-09-28 | — | Computer: calmer sounds. The power supply's fan sound is gone, high-pitched and cartoonish sounds are replaced by soft, plain ones, the monitor's last step is silent, and voices come only from natural-sounding speech voices (Google's first), never robotic ones |
| 6.9.0 | 2026-09-27 | — | Computer: sound effects for every animation (the nine I/O devices' "How it works" and the power-on walkthrough), made in the browser with no audio files; the microphone and speakers speak with a real voice; a sound on/off button that is remembered |
| 6.8.0 | 2026-09-27 | — | Computer: a "How it works" button on the inside view of every I/O device plays a step-by-step animation of how it works (for example the microphone: sound waves, the vibrating diaphragm, a tiny voltage, amplification, sampling into numbers, digital data over USB), 45 steps across nine devices |
| 6.7.0 | 2026-09-27 | — | Site-wide: the shared analytics.js gained trackEvent(name, detail), so a site can count its own events (used by the portfolio for course and Art-profile views); the analytics Sheet was rebuilt with one tab per project, a Summary, and a Report tab per project computed by the script; the portfolio's contact form now stores its messages in the same Sheet |
| 6.6.0 | 2026-09-27 | — | Site-wide: the footer's privacy line became a small Privacy button at the bottom left, which opens full privacy notes; on a computer the page no longer scrolls on past the footer |
| 6.5.0 | 2026-09-27 | — | Site-wide: cookieless analytics. Unique visitors per day (an anonymous ID made on the server, changing daily), approximate location, and time on screen and active time for every page opened, not just the first; also browser, device, screen, language, theme, where visits come from, and clicks on outside links. A privacy line in the footer |
| 6.4.0 | 2026-09-22 | — | Phone: a single tap on a part now opens the same details card (with its Inside/Examples/Details buttons) that a right-click opens on a computer, instead of navigating away |
| 6.3.0 | 2026-09-22 | — | Computer: memory and the graphics card go deeper. DRAM, its cell, SRAM, the SPD chip, the CPU caches and NAND flash open up into their parts (24 new parts); the graphics card gains its L2 cache, video engines, PCIe link and power delivery, and its compute units, shader cores, VRAM, memory controller and display outputs open up into 28 more (52 new parts in all, each with examples, a fact and learning links) |
| 6.2.0 | 2026-09-22 | — | All parts: many more real product, chip and standard names in the examples (162 parts), and a "Learn more" list of checked YouTube videos and Wikipedia articles at the bottom of the description |
| 6.1.0 | 2026-09-22 | — | Computer: nine devices now open up. Click the monitor, keyboard, mouse, joystick, game controller, printer, webcam, microphone or speakers to see what is inside it (39 new parts, each with its own page): the drawings show the real path of the signal, for example sound wave to capsule to preamp to ADC to USB |
| 6.0.0 | 2026-09-22 | — | Phone: pressing and holding a part no longer opens the description card; only a tap does (right-click on a mouse is unchanged) |
| 5.28.0 | 2026-09-20 | — | Computer: the black bar at the bottom of the monitor's screen is removed, and a thin ash line now runs around the screen inside the bezel |
| 5.27.0 | 2026-09-20 | — | Computer: in the power-on walkthrough, dots travelling between parts on the motherboard now run along straight horizontal and vertical lines instead of cutting diagonally; the drawn cables and the PWR_SW# wire keep their own shapes |
| 5.26.0 | 2026-09-20 | — | Computer: the "Monitor" label moved off the screen to the middle of the lower bezel, so it no longer sits over the welcome message or the start-up page |
| 5.25.0 | 2026-09-20 | — | Computer: the walkthrough's focus no longer flickers between parts (it used to drop out while a dot was on a wire); the blue/yellow colour key moved from the pop-up to a pill above the tower; the steps pop-up can be resized |
| 5.24.0 | 2026-09-20 | — | Computer: no hover highlighting while a simulation runs; the monitor goes black, then shows the firmware start-up page and finally the welcome message; the steps pop-up can be dragged; webcam and mic flows follow the dotted cables (the mic gained one); the main-rails step notes that output devices have their own plugs |
| 5.23.0 | 2026-09-20 | — | Computer: in the power-on walkthrough, power is blue and signals and data are yellow, each dot leaves a fading comet tail with beads of current that keep flowing (and along the lit cables), dots follow the dotted cables to devices, USB devices get their 5 V in the main-rails step, and the top-left note is removed where the steps already show |
| 5.22.0 | 2026-09-20 | — | Site-wide: a small Feedback button at the bottom right opens a message box; the message is stored in a "Feedback" tab of the analytics Google Sheet through the same Cloudflare Worker (so no secret is in the public code); the switch-on walkthrough gained the CPU's voltage regulators (VRM) and the first picture on the monitor |
| 5.21.0 | 2026-09-20 | — | Computer: the tower's power button is now a real part (hover card, right-click card with "Power on", its own page) and plays a 9-step switch-on walkthrough (standby power, button press, PS_ON#, main rails, PWR_OK and CPU reset, UEFI, hardware initialisation and POST, boot, OS and desktop) with parallel dots wherever a signal reaches several parts; a one-line note sits on top of the diagram and every step is added to a log that keeps the earlier ones, in the details panel or a pop-up beside the tower; small Back / Pause / Step controls; BIOS chip, chipset, 24-pin connector and wall plug added to the tower, and the board laid out evenly |
| 5.20.0 | 2026-09-19 | — | Site-wide: added a lightweight visit/duration tracker (`js/analytics.js`) that reports to a private Google Sheet through a Cloudflare Worker proxy, so the real write-access secret never appears in this (public) repo — the page only knows a public Worker URL and this project's name |
| 5.19.0 | 2026-09-18 | — | Site-wide: the 5.18.0 fix turned out not to actually help — measured again and found the deferred setup work was still landing in the same animation frame as the crossfade's start, and a second stall of the same size in `go()`'s panel/breadcrumb rebuild that 5.18.0 hadn't touched at all; both are now deferred correctly (confirmed with fresh throttled-CPU measurements, not just re-applying the same fix) |
| 5.18.0 | 2026-09-18 | — | Site-wide: measured the mobile transition under a throttled CPU and found the real cause — a 100ms+ main-thread stall building and wiring up the new diagram, blocking the crossfade's first frame — deferred that work by one frame so the fade starts on time regardless; also hardened GPU-compositing hints and fixed a viewport-height unit that could jump when a phone's browser bar shows or hides |
| 5.17.0 | 2026-09-18 | — | Site-wide: fixed the transition flicker on mobile between parts — a page-level smooth-scroll was animating at the same time as the diagram's own cross-fade, competing for the same frames; the transitioning layer now hints the browser to composite it ahead of time; meta-tag lookups on every navigation are now cached instead of re-queried |
| 5.16.0 | 2026-09-18 | — | Site-wide: the "turn your phone sideways" banner removed again — it didn't look right and wasn't reliably dismissible in a mobile browser |
| 5.15.0 | 2026-09-18 | — | Site-wide: a dismissible "turn your phone sideways" banner on narrow touch screens held in portrait |
| 5.14.0 | 2026-09-18 | — | Site-wide: the stale white-chip favicon/app-install icons replaced with the real black-chip-on-green mark, and the logo's "AS" given an actual gold gradient instead of a flat fill |
| 5.13.0 | 2026-09-18 | — | 8086: the animated dot lands on the exact memory row again — reading its real, current on-screen position (the box scrolled to it first) right before each step's dot sets off, instead of a generic point in the box, which is what the scrollable-list redesign had temporarily lost |
| 5.12.0 | 2026-09-18 | — | 8086: the RAM panel's four boxes now use one consistent gap for the panel's left/right/top/bottom margins and the space between boxes, instead of a cramped 14px margin next to a much wider 44px gap between the two columns |
| 5.11.0 | 2026-09-18 | — | 8086: the CS/DS/SS/ES popup and its buttons removed — each RAM-panel box is now a real scrollable list showing every row the program actually touched, in bigger type; fixed a genuine duplicate-animation bug where POP (and any plain register load) sent two dots to the same register; all four segment boxes now share one colour; hover box-shadows added to buttons site-wide |
| 5.10.0 | 2026-09-18 | — | 8086: two real value-updates-too-early bugs found by re-reading buildStory() end to end — a store's destination byte used to flip to its new value two steps before the dot carrying the data arrived, and an instruction changing two registers at once (MUL, XCHG) revealed both immediately even though only one got an animated dot |
| 5.9.0 | 2026-09-18 | — | 8086: fonts sized up across the diagram; SS/ES boxes widened so their full labels fit; the segment memory popup now shows only the part of the 64 KB a program actually uses (with a bigger font), instead of always dumping all 65,536 bytes; every popup's close button is now the same cross-sign icon the rest of the site already uses, instead of some saying "Close" |
| 5.7.0 | 2026-09-18 | — | 8086: the stack box's window no longer snaps back to offset 0 the step after a PUSH scrolled it to SP — it now stays put until something scrolls it again; CS/DS/SS/ES are now clickable, opening a full 64 KB hex dump of that segment |
| 5.6.0 | 2026-09-18 | — | 8086: PUSH/POP direction (stack fills toward lower addresses) now spelled out explicitly, not just "grows downwards"; wider gap between the three bus lines; the four speed-preset buttons replaced with a single slider, slowest setting now well past the old "Slow" preset |
| 5.5.0 | 2026-09-18 | — | 8086: fixed the real reason the stack box never showed a PUSH/POP (its snapshot only ever covered a segment's first 64 bytes, but SP starts at 0100h); every segment/register value shown now comes from that step's own snapshot instead of the program's already-finished end state; fixed a coordinate bug that put the internal data bus line in the wrong place, and moved it to sit cleanly below the control unit |
| 5.4.0 | 2026-09-18 | — | 8086: the chip diagram itself enlarged 18%; CS and DS boxes matched to the same width with wider DS column gaps; CS widened so more of the machine code shows before truncating; the bus-line legend no longer runs into the RAM panel |
| 5.3.0 | 2026-09-18 | — | 8086 layout pass: the four segment labels no longer spill outside the RAM panel, all four boxes are now the same height, DS's name column is left-aligned instead of floating at the right edge, the description box is sized to its own text instead of guessed, the left column is widened and stretched to meet its bottom, and the gaps to the chip on both sides are tightened |
| 5.2.0 | 2026-09-18 | — | 8086 RAM panel redrawn again: CS and DS as two boxed tables sharing the panel's left edge (SS and ES boxed to their right), each shown as a handful of live rows + "…" + the segment's real top address, instead of a long scrolling list; CS narrowed and its text truncated to fit; DS regained a variable-name column; every dot path now finishes inside the correct box |
| 5.1.0 | 2026-09-18 | — | 8086: register-destination flow bug fixed (the dot now travels to the register that's really changing, not always AX); a "Segments & memory" reference overlay added; the RAM panel rebuilt as a 2x2 CS/DS/SS/ES grid, each with its own live 64-byte window and correct segment attribution for reads/writes/stack traffic |
| 5.0.0 | 2026-09-18 | — | v5: touch users can now reach the right-click details card (press and hold); the 8086's three bus lines narrowed, and SS/ES added alongside CS/DS in the RAM view |
| 4.15.0 | 2026-09-18 | — | Motherboard gets real extra components (24-pin, SATA, CMOS battery, fan header, rear I/O); tower reordered (RAM before CPU, cooling beside it); PSU cables routed to specific parts; more decorative traces |
| 4.14.0 | 2026-09-18 | — | Bug sweep: "Inside" button no longer shown where there's nothing to see inside; Escape no longer double-fires; the dashed device cables and the captured photo now paint in the right order; storage sub-parts no longer mislabelled "Digital logic" |
| 4.13.0 | 2026-09-18 | — | Webcam and mic became interactive: right-click "Try it" opens a live camera/mic test, then an animated dot carries the result device → I/O → RAM → CPU → RAM → I/O → screen or speakers, with the current stage highlighted the whole way, computed from the diagram's real geometry so it still works if a part has been dragged |
| 4.12.0 | 2026-09-18 | — | Single click again opens a part (as it did before this session's experiments); right-click keeps the concise-card-with-buttons behaviour; with the details panel hidden, a single click opens that same card instead of navigating |
| 4.11.0 | 2026-09-18 | — | SSD and hard drive gained a real internal layer (controller, NAND, DRAM cache, connector; platter, head, arm, spindle, controller board), each with its own diagram and full write-up |
| 4.10.0 | 2026-09-18 | — | Visual polish: the always-on card shadows on the stage and the details panel removed (shadows now only appear on an actual highlighted part); the purple wire colour replaced; the site logo simplified to a fixed black/green mark in both themes |
| 4.9.0 | 2026-09-17 | — | Site icons (favicon set, apple-touch, android-chrome, maskable) redrawn for the new "AS" logo |
| 4.8.0 | 2026-09-17 | — | The copyright, name and portfolio link in the page footer are highlighted |
| 4.7.0 | 2026-09-17 | — | A copyright-style developer credit added to the foot of every page |
| 4.6.0 | 2026-09-17 | — | Hovering shows a short summary, right-click shows full details; the developer credit gained a title and affiliation |
| 4.5.0 | 2026-09-17 | — | Part details on hover (1.5 s) or right-click, working in full screen; the "Simplified educational model" badge no longer overlaps the full-screen button |
| 4.4.0 | 2026-09-17 | — | The logo's centre dot became "AS", with the chip die enlarged to fit it |
| 4.3.0 | 2026-09-17 | — | A full-screen mode, and a developer credit with a portfolio link |
| 4.2.0 | 2026-09-17 | — | Real gate-level internal views for the 74151 and 74157; popup z-index, wire-tracking and left-column layout fixes |
| 4.1.0 | 2026-09-17 | — | The multiplexer redrawn as a real trapezoid symbol (4-to-1 and, for the 8086 ALU, 8-to-1); the favicon caching problem fixed |
| 4.0.0 | 2026-09-17 | — | v4: both ALU modes restored (4-bit and 8086), the "extra box" hover bug fixed, and an engine-wide bug where one click highlighted every box sharing a part's id |
| 3.5.1 | 2026-09-16 | — | Larger text on the 8086 page; theme back to green, with a colour of its own for each level and for each part of the 8086 |
| 3.5.0 | 2026-09-15 | — | 8086 page redrawn from the reference block diagram, with example selection and the whole flow on the left; vibrant violet-and-tangerine theme |
| 3.4.0 | 2026-09-12 | 02:19 (08:19) | 8086 architecture moved to the 8086 page and runs real programs with an animated data flow; ALU back to 4-bit |
| 3.3.0 | 2026-09-11 | 08:55 (14:55) | 8086 shown as BIU/EU architecture with animated flow; lighter corner labels; shifter 0 inputs; gradients; no overlapping text |
| 3.2.0 | 2026-09-11 | 07:20 (13:20) | 8086 ALU with CX, DX and memory; Back returns to the previous part; level indicator removed |
| 3.1.0 | 2026-09-11 | 03:26 (09:26) | 8086 mode for the ALU with all 59 operand operations; collapsible details panel |
| 3.0.1 | 2026-09-11 | 02:55 (08:55) | Complete icon set and web manifest, refreshed preview image, clearer Power supply label, full package |
| 3.0.0 | 2026-09-11 | 02:35 (08:35) | Working 8086 emulator, 34 real chips with pinouts and internal views, text labels, 1.5 s tooltips |
| 2.1.0 | 2026-09-10 | 20:34 (02:34 next day) | Larger text, WCAG contrast in both themes, draggable parts, input and output devices |
| 2.0.0 | 2026-09-10 | 15:40 (21:40) | Split into separate files with a build step, bigger ALU, one page per part |
| 1.0.0 | 2026-09-10 | 10:49 (16:49) | First version of the interactive website |

---

## Versions

### 8.10.1: A bar to move between the parts of the same component

**Prompt** (2026-12-07 03:29:56 (09:29:56)):
> For some inside components there are buttons in details section . (For speaker,
>
> DAC
> Amplifier
> Magnet
> Voice coil
>
> )
>
> But clicking that buttons losts the navigation to others. You can add small nav bar at the top of the details section (inside) to easily get back or navigate to other components of the same type.

**Changes**
- **A small bar at the top of the details panel** on every inside part (every part below the home page's components), on all 200-odd such pages:
  - A link back to the part it is in: on the DAC's page, "‹ Speakers".
  - A row with all the neighbours in that part, the current one highlighted: DAC, Amplifier, Magnet, Voice coil, Cone. A click goes straight to another, and its page shows the same row.
  - For a real chip (such as the 74LS181 in the ALU), the row lists the other chips there. With no other chip, only the link back shows.
- On a computer the bar stays at the top while the panel scrolls. On a phone it sits at the top of the panel.
- The components on the home page don't get the bar, because their picture is the computer itself.
- Checked: the DAC page at the top and scrolled, on a computer and a phone. A click on Amplifier opened its page with Amplifier highlighted, and the link back opened the speakers. The logic gates list all seven, and a chip page shows only its way back. No errors. All 224 pages build, and the 8086 checks and speech test pass.

### 8.10.0: Voice speed, a later rating question, and going into the parts in 3D

**Prompt** (2026-12-07 02:58:13 (08:58:13)):
> Making the speed of the voice over speaker adjustable, for better understanding pace.
>
> Show the rating a bit later after 25 page view 0r 10 minutes.
>
> These are the suggesstion from a viewer. make it interactive and push the changes.

**Prompt** (2026-12-07 03:00:53 (09:00:53)):
> Also, when we click any part in 3D, take it to the 3D specific page. For example, if anyone clicks mouse in 3D computer view at home, it should take to the 3D view of the mouse. (Add transition annimation in between to look like zooming and going inside). Add more 3D view of the components like (CPU, inside cpu, etc)

**Changes**
- **Voice speed** (a viewer's suggestion). The speaker button in the "How it works" and power-on controls now opens a panel with two columns: the volume as before, and the narrator's **speed**: 1.5×, 1.25×, 1× (normal), 0.75× and 0.5×, the chosen one highlighted.
  - The speed is remembered in this browser (`itc-voice-speed`, like the volume) and applies to every animation, including the voices at the microphone and from the speakers.
  - A change is heard from the next sentence: the narration is now spoken one piece at a time, each started when the one before ends, so the new speed applies without stopping the step. Each piece's time limit grows when the voice is slower, and waits while the animation is paused.
  - When nothing is being read and no animation is playing, the narrator says a short sentence at the new speed, so it can be heard at once.
  - When the speed isn't 1×, the speaker button carries a small badge with it (for example "0.75×"); its tooltip says the volume and the speed. The privacy notes list the speed among the settings kept in the browser.
- **The rating question comes later**: after 25 pages or 10 minutes in a visit (it was 15 pages or 5 minutes). The privacy notes and the README say so.
- **Going into the parts in 3D.** In the 3D view, a click on a part, on the part itself or its label, now flies into it. The camera moves in towards the part, the picture blurs away, and the part's own model comes in from close up, pulling back to its usual view. From the home page's computer, a click on the mouse shows the mouse's 3D model.
  - A **trail** above the title (*Computer › CPU › ALU*) shows where you are. A click on an earlier name flies back out, and the bigger model arrives centred on the part you came from, pulling back to show the whole.
  - Hovering a part shows a pointing hand and lights its label. A drag still turns the model; only a click without a drag goes in.
  - A part without a model of its own opens its page, as labels did before. The new **Open the … page** button in the window's header opens the page of the model being shown.
  - A trail click cuts an arrival short, so you never have to wait for it. With reduced motion the models change at once, without flying.
- **New 3D models inside the chips**, each reached by going into the CPU (or the RAM), and each with its own 3D box on its page:
  - **ALU**: operand registers A and B (16 bits each, lit when 1), the adder with its carry rippling along it, the logic unit, shifter, comparator, operation decoder, result multiplexer and the flags. It also has copper buses, data moving along them, and a layer of copper wiring that lifts off when opened up.
  - **Logic unit**: the seven gates (AND, OR, NOT, NAND, NOR, XOR, XNOR) as their symbols, working. Their inputs step through 00, 01, 10 and 11, and each output lights by its truth table. Opened up, each symbol lifts off its transistors (two to eight, p-type and n-type in two rows).
  - **Registers**: the eight registers of the 8086 (AX to SP), 16 flip-flops each, with the write port and two read ports. Now and then a register is written and its bits change. Opened up, the registers spread apart.
  - **Cache**: four cores, each with its L1 and L2 caches, the shared L3 and the tag array. Opened up, each level rises to its own height, so the hierarchy shows.
  - **Control unit**: the program counter counting up, the instruction register, the decoder, the microcode ROM, the clock input, and control lines fanning out to the ALU, registers, memory and bus with pulses on them.
  - **DRAM chip**: the black package, which lifts off to show the die. Inside are eight banks of cells, each with its row decoder and sense amplifiers, the column decoder and I/O, the control logic, and the data pins.
  - The video box on these pages, and on the parts drawn in their pictures, opens Branch Education's 3D video of the CPU (or, for the DRAM chip, of computer memory).
- Checked:
  - The speed panel in the light and dark themes. A stand-in speech engine confirmed that the sentence after a change is read at the new speed (0.75 × 1.11), and that the choice is kept after a reload.
  - In the 3D view: Computer › Mouse and back, Computer › CPU › ALU › Logic unit and back to the CPU, and clicks on the keyboard and the monitor themselves.
  - The six new models closed and opened up. Their pages show the boxes without covering the drawing.
  - No errors. All 224 pages build. The 8086 checks, the example programs and the speech test pass.

### 8.9.0: 3D models opened up wide and more detailed; 3D videos about the computer; full lists in the analytics

**Prompt** (2026-12-03 14:54:00 (20:54:00)):
> Is there any limit for country counts? Keep the total counts. Don't limit to 50 or 60. I found that after the 60 country it removes the 61 in the list.
>
> For the videos, use computer based 3D videos. I found for speaker, mobile phone speaker youtube video was given. Recheck all other videos
>
> For the 3D views, make the components more sparse to see each one properly. Add more details to each 3D components.
>
> Push it when it's complete to git and github

**Changes**
- **Analytics: no more cut-off lists.** The report script cut its lists short: Countries and Cities at 60 rows, Pages at 100, Visitors at 300, Where visits came from at 40, Browsers and Systems at 30, Outbound links at 60, Custom events at 100, Problems at 150, and the latest ratings at 50. Every list now shows all its rows (the ratings list is renamed "Every rating (newest first)"). The course sites' script had the same limits, and the same fix: Countries and Cities (60), the all-courses Countries table on the Summary (15), Visitors, links, events, tools and revealed answers. Its three "top" tables (Top 20 topics, topics left early, most-used tools) stay short on purpose, because the full lists are in each course's Report tab. Both scripts are outside this repository (`analytics-backend/apps-script.gs` and `Courses/GUB/_analytics/apps-script-courses.gs`, with backups `*.before-full-lists.gs`). They take effect when pasted into each Sheet's Apps Script and deployed as a new version. Nothing in the Worker changes.
- **Videos.** The video box on a component's picture (100 pages) now opens a 3D animation about the computer part, and the part's older video stays after it in "Learn more":
  - Speakers: Animagraffs' *How Speakers Make Sound* (a desktop-style loudspeaker in 3D) replaces Branch Education's video, which was about a phone speaker. It is also first on the DAC, amplifier, magnet, voice coil and cone pages.
  - Motherboard and its parts: Jared Owen's *Understanding Computer Parts*; rear I/O, SATA and the I/O ports: *Motherboard 3D Animation* (Htet Naing Aung).
  - Power supply: Branch Education's *How do Power Supplies Work?*; its rectifier, capacitors, transformer and regulator: *How SMPS Works? … Explained in 3D* (KS Electro).
  - Monitor and its parts: *TFT / LCD Monitor - How it works! (3D Animation)*; backlight: Sabin Civil Engineering's *The CRAZY PHYSICS of LED Displays!*. Printer and its parts: Sabin Civil Engineering's *Inkjet Printers*.
  - Microphone and its parts: *How Condenser Microphone works? (3D)* (Blue Butterfly). Joystick (had no video), its buttons and controller, and the game controller's thumbsticks: LifeAda's *How This Amazing Joystick Technology Works - 3D Animation*. The joystick's sensors: Blue Butterfly's *How 2-Axis Joystick works?* (3D). Power button: *Computer Boot Process animation*.
  - Keys and switches: *How Mechanical Switches Actually Work — in 3D!*; cooling fan: Sabin Civil Engineering's *Brushless DC Motor*; thermal paste: X-Ray Lab's 3D animation; SSD's controller, DRAM cache and M.2 connector: Branch Education's *How does this SSD store 8TB of Data?*; the parts of the CPU, graphics card, hard drive, keyboard, mouse, game controller and webcam: the Branch Education 3D video of their component.
  - Cooling has no fully 3D video that explains a tower cooler; Gamers Nexus' *How Heatpipes & Air Coolers Work (w/ animation)*, a presenter with animations, is first. The webcam keeps Branch Education's *How does a camera work?*, a 3D animation of the same small camera module a webcam uses, shown in a phone.
- **All videos rechecked** (213, each through YouTube's oEmbed service): all exist. The 74373 latch video no longer plays on other sites and is removed. Videos not in English are replaced: the 8086 architecture (Engineering Funda), multiplexer (Neso Academy), cache mapping (Neso Academy), memory interleaving and DRAM arrays (Open Logic), and the 74161 counter (Ben Eater's *Program counter design*, which uses it). The GPU video engine's OBS settings guide is replaced by NVIDIA's *NVENC Streaming Explained*.
- **3D views: opened up wide.** In every model, "Open it up" now gives each part its own space, set out so none hides another from the starting view:
  - Keyboard: keycaps, switches and plate fan out upwards and back, each clear of the layer under it. Speakers: cone, spider, voice coil and magnet come forward in a row beside the speaker. Webcam: lens, filter, sensor and main board in a row in front. Monitor: LCD, optical films and backlight step out to the left, the boards come out to the right. Microphone: the head lifts, the capsule rises clear of the body, the board moves to the side.
  - Opening up is new for the motherboard (the VRM, chipset and M.2 heatsinks, the I/O cover and the socket's load plate lift off) and the I/O panel (the shield lifts off the ports). The power supply's cover (top and sides) lifts and the whole board rises out of the case. The RAM's spreaders lift clear of the chips, and the CPU's die rises off its solder bumps.
  - Every other model opens further: graphics card, SSD, hard drive (platters, arm stack and board each apart), cooler, printer (cover, carriage and its cartridges, rollers, board), mouse (shell, wheel), joystick, game controller and power button.
- **3D views: more detail** (with the same labels):
  - CPU: solder bumps under the die, capacitors, the lid's sealant, pin-1 mark. Motherboard: MOSFETs and thermal pads under the VRM heatsinks, the 8-pin CPU power connector, the chipset chip under its heatsink, an M.2 heatsink, front-panel, USB 2.0, USB 3 and audio headers, two more fan headers, debug lights, clock crystal, gold audio capacitors and small surface-mount parts.
  - RAM: power chip and coils, small parts, thermal pads. Graphics card: thermal pads, capacitors round the GPU, fan motor struts, light strip, bracket screws. SSD: power chip, coil, activity light, capacitors. Hard drive: an arm for each platter side, the flex cable, the upper magnet, an air filter, screw posts, the cover gasket, more chips on the board.
  - Power supply: a U-shaped cover with a rating sticker, the PFC coil, input filter coil and capacitors, fuse, power transistors on the heatsinks, solid capacitors. Cooler: fan struts and motor, rubber corners, wire clips, the fan cable and plug, spring screws. I/O panel: the Wi-Fi card and its antenna cables, LAN, USB and sound chips, gold capacitors.
  - Monitor: optical films, the light-guide's LED strip, controller memory and firmware chips, panel connector, buttons and power light on the bezel, VESA holes, speaker slots, tilt hinge, cable hole. Speakers: the spider, screws, bass port and rear panel. Printer: nozzle plate, carriage motor, encoder strip, feed motor, service station, the board's memory and motor drivers, power button, paper guides.
  - Keyboard: two-part switch housings, stabilisers under the long keys, a diode for every key, plate screws. Mouse: thumb and DPI buttons, feet, crystal and small parts. Joystick: throttle, centring spring, feet, screws. Game controller: Share and Options buttons, light bar, speaker grille, headphone socket. Webcam: autofocus coil, infrared filter, privacy shutter, microphones on the board, USB plug. Microphone: the capsule's back plate and shock ring, headphone socket and volume knob, pattern switch. Power button: front USB ports and audio sockets, drive light, pin names by the header.
  - The stills on the component pages (`img/3d/`) are made again from the new models.
- Checked: all 21 models load and open up with no error, looked at closed and opened up. Seven component pages tested in a browser: the video box shows the new video, the 3D view opens up, and every label shows. All 224 pages build. The 8086 checks, the 12 example programs, the 4 textbook-style checks and the speech test pass.

### 8.8.3: A video box; the boxes evenly spaced and larger in full screen

**Prompt** (2026-11-28 03:05:50 (09:05:50)):
> Also add the youtube video link at the bottom of the real image. Make the 3d box evenly spaced at left (top-bottom). Also enlarge the boxes in full screen mode proportionally.

**Changes**
- **A third box, "Video"**, under the real photos box on a component's picture, of the same shape. It shows the YouTube preview of the part's first "Learn more" video (or that of the part whose picture it is), with a play button and the video's length. A click plays it in the site's video window, in YouTube's privacy-enhanced mode, like the "Learn more" list. The privacy notes say that the preview picture now also loads with this box.
- **Evenly spaced**: the boxes are spread down the left side of the picture from top to bottom, with equal space above, between and below them.
- **Sized from the picture**: a box is about a sixth of the picture's width (148 px on a 1400 px screen, 114 px at 1100), and never bigger than three can fit in its height. The drawing's left margin follows. In full screen they grow with the picture (228 px wide on a 1400 × 900 screen) and stay evenly spaced between the Back and Home buttons and the bar. The drawing stays to their right there too, which before it did not.
- Checked: box sizes and gaps measured at 1400 × 900, at 1100 × 760 and in full screen; the video box plays the mouse's video; no errors.

### 8.8.2: The bar in full screen; a new desktop photo

**Prompt** (2026-11-28 03:00:58 (09:00:58)):
> In the full screen mode for the main components at the homepage, there are no buttons for 3D view, Real photo or label. Add them in full screen mode.
>
> Change the real photo of the desktop of the home page. The photo is very old, burnt out with flash light.

**Changes**
- **Full screen**: the bar under the picture now moves onto the picture, along its bottom, while it is in full screen. That brings in the real photos, the instruction ("Click any part to go inside it"), 3D view and the "How it works" or power-on controls. The drawing sits above the bar, and everything goes back under the picture when full screen ends. The 3D view and the photo viewer open over the full-screen picture. On a component's page the 3D and photo boxes were already on the picture, and now the instruction and controls are too.
- **The home page's first photo** is a new one: a desktop computer on an office desk, with its monitor, keyboard and mouse, evenly lit (Mnicolois, 2026, CC BY 4.0, from Wikimedia Commons, `img/photos/computer-3.jpg`, 45 KB). It replaces the old flash-lit photo (Terraflorin, `computer-1.jpg`, removed). It is credited under the photo, and its caption is updated. A brighter photo of a whole gaming setup was also considered, but its screen shows a large occult symbol.
- Checked: the home page and the mouse page in full screen, with the 3D view and the photos opened from it, then leaving full screen. All 224 pages build, there are no errors, and the speech test passes.

### 8.8.1: "How it works" level with the instruction

**Prompt** (2026-11-28 02:55:53 (08:55:53)):
> Take the how it works button level to the 'Click any part to go inside it' label (bottom right). Take 'Click any part to go inside it' label to the left for the components (except homepage)

**Changes**
- The **"How it works" controls** (and the power-on walkthrough's controls on the home page) moved from the picture's bottom right corner into the bar under it, at its right end, on the same line as the instruction. While an animation plays, its Stop, Back, Pause, Next step and sound buttons stay there. On the home page the "3D view" button steps aside while the walkthrough's controls show.
- In full screen, where the picture shows alone, and on phones, whose bar is already full, the controls stay at the picture's bottom right as before.
- On a **component's page**, the instruction ("Click any part to go inside it") is now at the left end of the bar. The home page keeps it in the middle.
- Checked: the mouse page idle, playing and in full screen; the home page during the power-on walkthrough; the phone layout; no errors. The speech test and the 8086 checks pass.

### 8.8.0: 3D and photo boxes on the picture; the instruction inside the border

**Prompt** (2026-11-28 02:47:06 (08:47:06)):
> For the 3D views make a small box at the top left of the component box and show the 3D model in small view. Clicking that box should pop-up the full 3D mode. When 'How it works' button is pressed, the box should disapear.
>
> Similarly at the bottom of the 3D box show Real photos block with similar shape. This will open the real photos for the components.
>
> This changes should be done except the home page where every components are shown.

**Prompt** (2026-11-28 02:51:40 (08:51:40)):
> 'Click any part to go inside it' take this label inside the booundary and enlarge the boundary in bottom.

**Changes**
- **Two small boxes at the top left of the picture** on every page with a 3D model except the home page: the 18 components, the SSD and hard drive, and the parts drawn inside their pictures (the mouse's sensor shows the mouse).
  - The top box shows a still of the part's 3D model, labelled "3D view". A click opens the full 3D view.
  - Under it, a box of the same shape shows the first real photo, labelled "Real photos" with the count. A click opens the photo viewer.
  - The drawing moves right to make room for them, so they cover nothing.
  - When "How it works" (or the power-on walkthrough) starts, the boxes fade away and the drawing takes the full width back. They return when it stops.
  - On these pages the "3D view" and "Real photos" buttons in the bar are no longer shown, since the boxes do the same.
  - The home page, the pages without a 3D model (they keep the "Real photos" button in the bar) and phones (too narrow for the boxes) are as before.
- **The stills** are pictures of the real models, about 4 to 19 KB each, in `img/3d/`. They are made by the new `build/render-3d-thumbs.mjs`, which needs to be run again after a model changes. The 3D view has a new `snapshot()` for it. Using stills means a part's page doesn't load the 3D code until the 3D view is opened.
- **The instruction ("Click any part to go inside it") is inside the picture's border**: the border now goes round the picture and the bar under it, so it reaches further down. The real photos, the short notes and the home page's 3D button sit in that bar too. The drawing itself keeps its size. In full screen the picture still shows alone.
- Checked: on 15 pages at 1400×900 and on narrower screens (1100 wide), the boxes cover no part of the drawing. Pressing "How it works" hides them and widens the drawing. The home page, the ALU page and the phone layout are right, all 224 pages build, and no page shows an error.

### 8.7.2: The game controller's 3D view matches its 2D drawing

**Prompt** (2026-11-28 02:41:30 (08:41:30)):
> This is the 2D view. Make the 3D view similar to this

(with a screenshot of the game controller's 2D drawing)

**Changes**
- The game controller's 3D model now follows its 2D drawing: the **D-pad** at the far left and the **four buttons** at the far right, level with each other, and the **two thumbsticks side by side in the middle**, lower down. Y is at the top, A at the bottom, X on the left and B on the right, with the letters upright. (8.7.1's layout, with the left stick at the top left, is replaced.)
- **Inside**, as in the drawing: the board with the controller chip at the top and the **battery** under it, traces from the chip out to the D-pad and the buttons, the USB port on the top edge, and a **rumble motor lying across each grip**. The thumbsticks sit on modules on the board, so they stay with the board when the model is opened up, as in the drawing with its top shell removed.
- **Open it up** lifts the top shell up and back, so the board, battery and motors show from above.
- **The labels are the drawing's own**: D-pad, Buttons, Thumbstick (on each), Rumble motor (on each) and Controller and battery. Each still opens its part's page. Labels in a 3D model can now carry their own text instead of the part's name.
- Checked: the model loads with no error, closed and opened up, looked at in screenshots from above.

### 8.7.1: The game controller's buttons

**Prompt** (2026-11-28 02:36:08 (08:36:08)):
> The position of the buttons is not right for the game controller. Fix this.

**Changes**
- The game controller's 3D model now has the usual layout: the left stick and the A B X Y diamond level with each other over the grips, and the D-pad and right stick lower and nearer the middle. The right stick and the D-pad used to hang over the curved edge between the grips. Now everything sits on the body.
- Seen from the player, Y is at the top, A at the bottom, X on the left and B on the right, and the letters read upright (they were turned a quarter).
- The sticks are a little smaller, as on a real controller, and the home button is dark with a light ring instead of plain white.
- The "Buttons and D-pad" label is pinned to the Y button, so it no longer covers A.
- Checked: the model loads with no error, closed and opened up, looked at in a screenshot from the player's side.

### 8.7.0: 3D models of the components

**Prompt** (2026-11-28 00:53:53 (06:53:53)):
> Can you make 3D models for components? At first make 3D models for the home page components. Inside each components like (moust, keyboard, monitor, etc) add a button for 3D view that shows the 3D model of that component.

**Prompt** (2026-11-28 02:17:26 (08:17:26)):
> Continue from where you left off.

**Changes**
- **A "3D view" button** at the right end of the bar under the picture (the real photos are at the left), on every component on the home page: the monitor, keyboard, mouse, joystick, game controller, printer, webcam, microphone, speakers and power button, and the CPU, motherboard, RAM, graphics card, storage, power supply, cooling and I/O ports. The SSD and hard drive have their own models, and the home page shows the whole computer on a desk. The parts drawn inside a component's picture (such as the mouse's optical sensor) show that component's model. On phones the button is a small round icon.
- **The 3D window**: drag to turn the model, scroll or pinch to zoom, right-drag (or two fingers) to move it; arrow keys, + and − and 0 work too. Buttons: **Open it up** (the parts move apart to show what is inside, and back with **Put it together**), **Labels**, **Turn** (a slow turn, off for visitors who prefer reduced motion), **Reset view** and zoom. Fans spin, a hard drive's arm swings over its spinning platters and a printer's carriage runs along its rod.
- **Labels** name the parts in each model, using the same names as the site, and each one opens that part's page. Labels of parts inside show once the model is opened up, and fade when the part is hidden behind the model. Opened from one of a component's parts, the window highlights that part and opens the model up if the part is inside.
- The models are built in code from simple shapes, with their markings, circuit boards and screens drawn on a canvas, so there are no model files to download. They are drawn to show the parts, not to scale with each other. The CPU is drawn 4 times life size and the SSD twice, and the CPU's die shows its cores (ALU, registers, control unit), cache and bus interface.
- The 3D code uses three.js r187 (MIT licence, in `js/vendor/three/`, copied from the npm package, not minified). It and the models (`js/3d/`) load only when a 3D view is first opened, so other pages load as before. The button itself is `js/model3d.js`.
- Opening a 3D view, and following a label from it, is counted like opening the real photos. The privacy notes say so.
- Checked:
  - All 21 models load with no error, closed and opened up, each looked at in a screenshot in a headless browser, in the light and dark themes, and at phone size.
  - All 224 pages build. The 8086 checks, the 12 example programs, the 4 textbook-style checks and the speech test pass.

### 8.6.0: "How it works" for cooling and the CPU

**Prompt** (2026-11-21 16:43:18 (22:43:18)):
> Add description 'how it works' button for cooling, brief description of CPU (describe the parts)

**Changes**
- **Cooling** (*Carrying heat away from the CPU*), 6 steps:
  1. The CPU turns its power into heat (it glows, and heat rises from it).
  2. Thermal paste fills the air gaps, so the heat crosses into the copper base.
  3. In the heat pipes, vapour rises (red) up the outer pipes and liquid comes back (blue).
  4. The heatsink fins warm from the bottom up, spreading the heat over a large surface.
  5. The fan pushes cool air in (blue) and warm air leaves (red).
  6. The motherboard speeds the fan up as the CPU warms and slows it down to stay quiet.
- **CPU** (*How the CPU runs an instruction*), 7 steps, one for each part of the core:
  1. The clock ticks, shown by a dot running along its wave.
  2. The bus interface brings data in from RAM into the L1 and L2 cache, where a row of cells fills.
  3. The control unit moves the instruction through fetch, decode and execute, lit in turn.
  4. The instruction decoder reads the instruction's bits into control signals.
  5. The registers send the two numbers to the ALU.
  6. The ALU works on them, and the result goes back into a register.
  7. The Intel 8086 is pointed out, to watch this with real code.
- Both are narrated and work like the other "How it works" animations: each step lights its parts and shows a two-line caption, and the controls sit on the diagram. Both diagrams gained the same slim strip at the bottom for the controls, so at rest they are slightly smaller (about 9 % less height), like the other diagrams with "How it works". The site now has "How it works" on 18 diagrams.
- **“8086” and “8088” are read “eighty eighty-six” and “eighty eighty-eight”**, instead of “eight thousand and eighty-six”. The speech test checks this, and now covers 106 narrated captions.
- The README lists the new animations.
- Checked:
  - All 13 steps play with no error, light the right parts and stop cleanly. Each step was looked at in a screenshot, and every caption fits two lines at 1280×720 and 1024×700.
  - All nine of the recent "How it works" animations, the power-on walkthrough checks, the speech test, all 224 pages and the 8086 checks pass.


### 8.5.1: The narrator reads numbers and names properly

**Prompt** (2026-11-21 16:34:23 (22:34:23)):
> for 3.3 the voice treats . as full stop. It should be floating point number pronounced (three point three) fix this and this type of voices. Another I noticed was for small movement (dx, dy)

**Changes**
- **Decimal numbers are read as numbers.** Before speaking, the narrator cut its text into sentences at every “.”, so “3.3 V” became “3.” and “3 volts”: a full stop in the middle of the number. A sentence now ends only at a “.”, “!” or “?” followed by a space or the end of the text (`pieces()` in `js/sfx.js`, which `narrate()` now uses). So “3.3 volts” is read “three point three volts”, and “0.1 milliseconds” and “M.2” are no longer cut either. This affected the power supply (steps 4 and 5), the power button (step 5), the power-on walkthrough (step 4), the SSD (steps 1 and 5) and the motherboard (step 3).
- **The mouse’s “dx and dy”** (step 3, how far the mouse moved) is read “D X and D Y”, instead of being said as words.
- **Other words a voice says wrongly**, found by reading what every one of the 93 narrated captions sends to the voice:
  - “about 1 volts” is now “about 1 volt” (motherboard and graphics card, step 1).
  - “+5VSB standby power” no longer says “standby” twice (power-on walkthrough, step 1).
  - Abbreviations a voice tends to say as a word, or not at all, are spelled out: DRAM, SRAM, VRAM (“D RAM”, not the drink), LED (“L E D”), PCIe (“P C I Express”), UEFI (“U E F I”), I/O (“I O”) and M.2 (“M dot 2”).
  - “GB” and “MB/s” are said in words, and “0s and 1s” as “zeros and ones”. Millimetres were added for later captions.
  - The text shown on screen is unchanged; only what the voice hears.
- **A new test, `build/test-speech.mjs`** (run: `node build/test-speech.mjs`). It loads `js/sfx.js` and checks exactly what the voice gets:
  - the cases above, and others like them (“PCIe 4.0”, “USB 3.0”, “Version 1.2?”);
  - that long texts are still cut at sentence ends;
  - that no narrated caption on the site has a decimal cut in two, “1 volts”, a word said twice, a leftover symbol, “dx” or “dy”, one of the abbreviations above, or a unit not in words.
  - Run it before publishing, with the 8086 tests.
- Checked: the speech test passes for all 93 captions, and the browser’s own `sfx.js` gives the same result. All seven “How it works” animations, the power-on walkthrough checks, all 224 pages and the 8086 checks pass.


### 8.5.0: The power-on walkthrough is narrated, like "How it works"; no more pop-up

**Prompt** (2026-11-21 16:09:33 (22:09:33)):
> Like the others parts description, make the power-start description with voice. Instead of pop-up window for description, make similar to other parts (Reduce the space of the components and add details box on top and voice describing each step). Clean the previous pop-up related codes.

**Changes**
- **Each step of the power-on walkthrough is described in the box at the top and read aloud**, as in the devices' "How it works".
  - The nine steps have new captions of one or two lines, written to be spoken. For example: "Pressing the **power button** pulls **PWR_SW#** low. The motherboard’s power logic, in the **chipset**, notices." Signal names are spoken plainly ("power switch", "P S on", "power OK", "5 volt standby").
  - The box sits above the picture, and the picture moves down and becomes smaller to make room. On phones and tablets the box is below the picture, as for the devices. In full screen it stays inside the full-screen view.
- **The next step waits for the voice.** A step moves on once its dots have arrived and its caption has been read, and it stays at least 2.5 seconds. With the sound off, or without a natural voice, the step stays for the time it takes to read its caption (4.5 to 9 seconds).
  - Pause also pauses the voice. Next step and Back stop on that step and read it in full, as in "How it works".
- **The controls are on the diagram** while it plays, in the same bar as "How it works": Stop, Back, Pause, Next step and the sound. The view widens a little at the bottom to make room for them, so they never cover the picture, the wall plug or the legend. This was checked on a computer, a phone and a tablet.
- **The pop-up step window is gone**, with all its code. It was the window that appeared over the picture when the details panel was hidden or in full screen, which could be dragged and resized and had its own close button and controls.
  - Removed from `js/engine.js`: the pop-up and its list, its placing beside the tower, dragging, resizing, the `usePop`, `isFs`, `popClosed`, `popMoved` and `placePop` code, and the resize, full-screen and panel-button listeners that only kept it in place.
  - Removed from `css/styles.css`: every `.flow-pop` and `.fp-…` rule.
  - The timing by word count (`stepDwell`), the old one-line `note` texts and the "holding" state were replaced by the narration-based timing above.
- **The "Power-on steps" list in the Computer page's side panel stays**, with the fuller explanation of each step, as a record of the steps so far.
- The first-visit intro is unchanged: it plays the steps quickly with no captions, voice or controls, and leaves the panel alone.
- The smooth change of view that "How it works" uses (`viewTo`) is now shared by both animations.
- Checked:
  - Every step's caption reaches the narrator, and a step does not move on while its voice is still speaking (tested with a stand-in voice of 6 seconds).
  - Pause holds even after the voice ends, and Play goes on. Next step runs to the end, and Stop removes the box, the controls and the wider view.
  - All nine captions fit the two-line box.
  - With the panel hidden (where the pop-up used to appear) and in full screen, the box and controls show and no pop-up appears. On a phone the box is below the picture, with no sideways scroll.
  - The walkthrough and intro checks, all seven "How it works" animations, the rating checks, all 224 pages, and the 8086 checks (143 instructions, 12 example programs, 4 textbook checks) pass.


### 8.4.0: "How it works" for the power button, power supply, motherboard, RAM, graphics card, SSD and hard drive; a centred rating question

**Prompts**

- 2026-11-21 15:33:06 (21:33:06):
  > Like all input and output devices, add how it works button explaining each part in short with animation (power button, power supply, storage, motherboard, ram, gpu)
- 2026-11-21, about 15:54 (21:54), sent while the first prompt was being worked on:
  > Instead of showing the steps on SSD and HDD at storage level (how these indiviually works) at storage, take 'How it works' to the those indivisual parts section.
  >
  > For the rating part, place it to the middle and blur all others when poped up

**Changes**
- **"How it works" on seven more diagrams**, built like the devices' ones. Each has 5 or 6 steps, one or two lines each, read aloud. Each step lights the part it is about and animates what happens there (data and power moving, glows, a spinning platter, a swinging arm, cells lighting row by row), with sounds. Pause, Back, Next step and Stop work as on the devices.
  - **Power button** (*Switching the computer on*): standby power keeps the power controller awake; the press closes the switch; PWR_SW# is pulled to 0 V through the front-panel header; the controller pulls PS_ON# low and the power supply switches on; main power flows and the power LED lights; pressing again asks for sleep or shut-down, and holding for 4 seconds forces it off.
  - **Power supply** (*Turning mains power into steady DC*): the rectifier, the capacitors (about 325 V DC), switching at about 100,000 times a second and the transformer, regulation, and the 12 V, 5 V and 3.3 V outputs.
  - **Motherboard** (*Connecting every part*): the 24-pin connector and the VRM; the CPU socket and the RAM slots; the PCIe and M.2 slots; the chipset with SATA, USB and the rear I/O; the BIOS chip and CMOS battery; the fan header (a fan appears beside it and speeds up).
  - **RAM** (*Storing and reading bits*): the SPD chip; the address reaching every DRAM chip; a row opening on its word line; cells read through the bit lines; refresh every 64 ms; SRAM's two inverters that need no refresh.
  - **Graphics card** (*Drawing a frame*): the power stages; commands over PCIe; the memory controllers and VRAM; the L2 cache; the compute units all lighting up together; the display engine sending the frame out.
  - **SSD** (*Saving a file on an SSD*): the M.2 connector; the controller splitting the file into pages; the DRAM cache's map; writing into NAND flash; reading back in about 0.1 ms, with wear levelling.
  - **Hard drive** (*Saving and finding data on a hard drive*): the controller board; the spindle motor and platters; the actuator arm swinging; the head writing and reading; about 10 ms to find data.
  - **SSD and hard drive have their own animations**, on their inside views, as the second prompt asked; the Storage overview has none.
- **The power button has an inside view, like the other devices.** It is a cutaway of the button and its circuit, with four new parts, each with its own page: Push switch, Front-panel header, Power controller and Power LED. The site now has 224 parts.
  - Clicking the power button on the desk still starts the power-on walkthrough.
  - Its card's new "Inside" button, the part list and the Overview open the inside view.
  - The power button's page has a "Watch the computer start up" button.
- **The power-on walkthrough's steps collect on the Computer page.** It always played on the whole computer's picture, but it used to switch to the power button's page so the side panel could list the steps. That page now shows the inside view, so the walkthrough stays on the Computer page, whose panel has the "Power-on steps" section. Nothing else about it changed.
  - The first-visit intro (which plays the walkthrough quickly) no longer writes to that list or scrolls the panel. After it, the panel still starts at the "start here" card, and the button reads "Power on".
- **The diagrams with "How it works" have a slim strip at the bottom** for its controls (motherboard, RAM, graphics card, SSD, hard drive, power supply), as on the devices, so the controls never cover the drawing. At rest these diagrams are slightly smaller (about 9 % less height). Parts moved by dragging on the motherboard go back into place when its animation starts, because the effects follow the drawing's own positions.
- **The rating question opens in the middle of the screen, with everything behind it dimmed and blurred.** It is now a true dialog: the keyboard focus moves to its first star, and Escape, "Not now", ✕ or a click outside it closes it. It still waits for the tour, the intro and animations to finish.
- The README describes the animations, the walkthrough and the centred rating question.
- Checked:
  - All 39 steps of the seven new animations play with no error, light the right parts, draw their effects, and stop cleanly. Each step was looked at in a screenshot, and every caption fits the two-line note at 1280×720 and at 1024×700.
  - The power-on walkthrough plays on the Computer page and logs its steps in its panel. The card's "Inside" and "Power on" work, and the power button page's "Watch the computer start up" goes back and plays. Leaving stops it, and the first-visit intro leaves the panel untouched.
  - The power button's inside view and its animation work on a phone, with no sideways scroll. A dragged motherboard part goes back when the animation starts.
  - The rating question opens exactly centred, as a modal with the page blurred, on desktop and on a phone in the dark theme; all five rating cases pass.
  - All 224 pages open with no error, no failed request and no empty picture. All 143 8086 checks, 12 example programs and 4 textbook checks pass.


### 8.3.0: The DRAM pages fixed, real photos for 124 more parts, and a rating question

**Prompts**

- 2026-11-21 13:44:20 (19:44:20):
  > Give me suggestions how I can improve this application.
- 2026-11-21 14:09:07 (20:09:07), with part of the suggestions pasted in first:
  > Fix first: the DRAM pages are blank on the live site
  > The DRAM chip page and its 6 inner parts (banks, row decoder, sense amps, control, column I/O, I/O) show an empty picture, with the error ld is not defined.
  >
  > Cause: memory-deep.js:25 calls a helper called ld, which draws a thin line from a part to its name. That helper was in v6's scenes/devices.js but was removed in v7, probably when the device names got arrows in 7.3.1.
  > Fix: put the one line back. It has been broken for about 7 weeks.
  >
  > Also, add more related pictures of each components from the internet that matches each components.
  >
  > If any person visits more than 15 pages or stays more than 5 minutes on the website show a feedback pop-up with ratings. Adjust the rating in the google sheet analysis.

**Changes**
- **The DRAM chip's pages draw again.** The DRAM chip and its six parts (memory banks, row decoder, sense amplifiers, column I/O, control, data I/O) showed an empty picture on the live site, with the error `ld is not defined`. The DRAM drawing (`js/scenes/memory-deep.js`) still called `ld`, a thin leader line from a part to its name, which v6 defined in `js/scenes/devices.js` and v7 removed. It is back in `js/scenes/devices.js`.
- **Real photos for 124 more parts: 143 in all, up from 19.** There are 158 new photos (16 MB) from Wikimedia Commons, all under free licences (CC0, public domain, CC BY, CC BY-SA), each credited under the photo like the earlier ones. Together with photos reused from the earlier galleries, there are 253 photo entries.
  - **What has photos now:** the computer itself and the power button; every motherboard part except the fan header; the DRAM, SRAM and SPD chips and the DRAM die's banks; the GPU's compute units (die shots), its memory (GDDR5 and HBM), outputs, PCIe connector and power delivery; the M.2 slot, the SSD's controller, DRAM cache and NAND flash (and a NAND die); all five hard-drive parts; the power supply's rectifier, capacitors, transformer and regulation; the heatsink, fan, heat pipes and thermal paste; the USB, video, Ethernet and audio ports; and most of the devices' inner parts (microphone, speakers, monitor, keyboard, mouse, joystick, game controller, printer and webcam).
  - **Chips and gates:** 29 of the 34 real chips have photos, often of that exact part number on a real board (several from a Commodore Amiga 1000's main board), and several have a die shot as well, such as the 7400's die with its pins labelled, the 74LS08's die, and the 8086's die. Six of the seven logic gates show the chip that holds them ("The AND gate as a real part: a 74LS08 chip holds four of them"). So do the ALU (74LS181), the multiplexer, the D flip-flop, the registers (74LS273), the decoder (74LS138) and the bus interface (74LS245). The CPU's cache shows a Pentium II die, whose on-chip L2 cache is easy to see.
  - **No photo yet:** Commons has no usable photo of the 74283, 7485, 74194, 74266 and 62256 chips (so the XNOR gate has none either), the fan header, or a joystick's gimbal. Parts that are only ideas (the 8086's instruction groups, the GPU's schedulers, the floating-point adder's stages, the memory controller's parts) keep their drawings only.
  - Every photo was looked at before it was chosen, and the ones whose captions depend on detail were checked at full size. One candidate, the back of a graphics card's board, was dropped because it shows no memory chips. The captions say what is in each photo and how it relates to the part, for example the SSD board's DRAM cache, controller and flash chip from left to right.
  - The photos are at most 900 px, like the earlier ones, at about 100 KB each.
- **A rating question.** Once a visit passes 15 pages, or 5 minutes with the site on screen, a small card asks "How would you rate Inside the Computer?" with 1 to 5 stars. After a star is chosen, a box opens for an optional comment, then "Send rating".
  - It waits while the tour, the start screen or an animation is running, and while a dialog or the full-screen view is open. It doesn't take the focus away from the visitor; screen readers are told it has appeared. On phones it is a sheet along the bottom of the screen.
  - **It is shown at most once.** After a rating it never comes back; after "Not now", the ✕ or Escape, it waits 30 days. A visit ends after 30 minutes away, and a page counts the way the visit counter counts it.
  - **It only appears once the Worker says it can store ratings**, so nothing changes on the site until the new Worker is deployed.
  - The count and the answer are kept in the visitor's browser only.
  - The visit counter records "rating_prompt" events (shown after 16 pages or 5 minutes, not now, closed, sent and the stars), so the share of people who answer can be worked out.
  - Built into the shared `js/feedback.js`, and turned on by attributes on its script tag (`data-rate-pages`, `data-rate-minutes`, `data-rate-name`, `data-rate-wait`), so the other sites' copies stay as they are unless they turn it on. The Feedback button works as before; its messages now include the part that was open (`#/…`).
- **Ratings in the Google Sheet** (in `analytics-backend`, outside this repo; the previous versions are kept there as `worker.before-ratings.js` and `apps-script.before-ratings.gs`):
  - **Worker:** it accepts a rating of 1 to 5 with an optional message and "asked after", and its status answer now says `ratings: true`.
  - **Feedback tab:** it gains the columns Rating and Asked after, in front of Message. The existing tab is rearranged by itself on the first new message or report refresh, and the old messages stay under Message.
  - **Summary:** it gains the columns Ratings (all time), Average rating (of 5) and Rating question shown.
  - **Each report:** a project with ratings gets two gold sections at the top. **Ratings** has a row for all time and one per month, each with the number of ratings, the average, how often the question was shown, the share answered, the count of each star level, and how many came with a message. **Latest ratings** lists the newest 50 ratings, with stars, page, device and comment.
  - **To use it:** paste `apps-script.gs` into the Sheet's Apps Script and deploy a new version, then paste `worker.js` into the Cloudflare Worker and deploy it. Do it in that order, so no rating reaches the old script.
- The Privacy notes say what the rating question keeps in the browser and sends, and that a message or rating can still be sent with tracking turned off. The README describes the photos and the rating question.
- Checked:
  - All 143 8086 checks, 12 example programs and 4 textbook checks pass.
  - All 220 pages open with no error, no failed request and no empty picture, and every photo they show loads.
  - The rating question was tested in the browser with a simulated Worker, in five cases: after 5 minutes and sent (never asked again); after the 16th page and "Not now"; waiting for the tour to end; not shown by a Worker without ratings; and on a phone in the dark theme, with Escape and the Feedback button.
  - The Apps Script was run against a mock Sheet: the old Feedback tab is rearranged, ratings are saved, bad ones are refused, and the Summary and Ratings figures come out right. The Worker was tested with sample requests.


### 8.2.5: Textbook-style 8086 programs

**Prompt** (2026-10-27, exact time not in the saved record; the two example programs are summarised, not quoted in full):
> make a promo video for i8086.
>
> [an example program: .model small / .stack 100h / .data with msg db 'Hello from the textbook!$', 0Dh, 0Ah / .code / main proc / mov ax, @data / mov ds, ax / mov dx, offset msg / mov ah, 09h / int 21h / mov ah, 4Ch / mov al, 00h / int 21h / main endp / end main, every line commented]
>
> follow this codiing style for custome codes. Another Example:
>
> [a second program in the same style: num1 db 15, num2 db 20, result db ?; mov al, num1 / add al, num2 / mov result, al; then exit with mov ah, 4Ch / int 21h]

**Changes**
- **The 8086's assembler accepts the textbook (MASM/TASM) style** as well as plain code, so a program written the way it is taught in class runs as written in "Write your own":
  - `.MODEL`, `.DATA`, `.CODE` and other dot directives are accepted. `.STACK n` sets the stack size (SP starts at n).
  - `main PROC` (with or without NEAR/FAR) is a label, and `main ENDP` is accepted.
  - `END main` starts the program at `main`, wherever it is in the code, and nothing after `END` is assembled. A misspelled name gives a clear error (`END names MIAN, but there is no such label`).
  - `MOV AX, @DATA` loads the data segment's address (0100h, where DS points), so `MOV DS, AX` works as in a real program. `ASSUME` lines are accepted.
  - A `;` inside quotes is now text, not the start of a comment (`'a;b$'`).
- Both example programs run as given. The first prints "Hello from the textbook!" with real machine code (`B8 00 01`, `8E D8`, `BA 00 00` …). The second stores 35 in `result`. They are now permanent tests in `build/test-8086-examples.mjs`, with a third program for a start label after a subroutine, `.STACK 200h` and `;` inside quotes, and a misspelled `END` label. All 12 example programs, the 4 new checks and the 143 instruction checks pass.
- The "Write your own" window's hint mentions the textbook style.
- The 60-second 8086 promo video (`Intel-8086-promo-16x9.mp4`, `Intel-8086-promo-9x16.mp4`) is in the `Promo video` folder next to `v8`. It types a program in this style and runs it, so this version must be live before the video is posted.


### 8.2.4: A step note of one fixed size

**Prompt** (2026-10-26, exact time not in the saved record):
> The lower part is continuously changing shape on basis of the lines width of the description. It looks annoying. Try to complete the text in 2 lines. and keep the lower simulator width fixed adjusting with the uppder description width.

**Changes**
- **The note above the picture has one fixed size**: the full width of the picture (up to the full-screen button), and always two lines tall (62 px). Before, it was as wide as its text and one to three lines tall, so the picture under it (8.2.3) moved and resized at every step. Now the picture keeps one size and position for as long as the note shows.
- A text that needed more than two lines would be set one size smaller (13 px), and cut short with "…" only if even that were not enough (`.small` in `js/engine.js`, a two-line clamp in `css/styles.css`). Neither was needed: every note was checked at 1280×720 and at 1024×700, the narrowest desktop layout. That is every step of all 101 8086 example programs and all 45 device steps, 2,192 notes in all, and every one fits in two lines at full size.
- The 8086's note is now left-aligned like the devices' notes, instead of centred.


### 8.2.3: Notes that never cover the picture, and never outlive their page

**Prompt** (2026-10-26, exact time not in the saved record):
> for the i8086 simulation, a pop-up text description appears that hides the beneath simulation. Also, if I reset it, the text doesn't disapear rather stays on top. If I even go to another part, the pop-up doesn't stop. Don't cover any parts by the text over it.
>
> Most of the section where pop-up text appears, doesn't stop that if I go to another page (for example after the AND gate simulation inside ALU, if I go to the home page, the text stays). Solve inconsistencies for all the sections.

**Changes**
- **The step note never covers the picture.** The note used by the 8086's Play and Step and by the nine devices' "How it works" sat on top of the diagram. While a note shows, the picture now moves down below it, smoothly, and moves back up when the note goes. The stage gets `.has-note`, and `--note-h` is the note's height, kept up to date by a ResizeObserver. On phones the note was already under the picture, so nothing changes there. The devices' play view no longer adds empty room at the top for the caption (`vbPlay` 0,0,1000,800 instead of 0,−120,1000,900), so the drawings stay as big as before.
- **No note outlives its page.** Problems found by testing every section, all fixed:
  - **8086, Step then leaving:** the step's dot finished arriving after the page had changed, and showed its note over the next page. The note now refuses to appear for a page that has been left or is leaving (`stepNote.show(…, {owner})`), and the 8086 checks the same before every step.
  - **8086, Home button while playing:** the same late note came back over the home page. Fixed by the same check.
  - **8086 → one of its instruction groups:** the program kept playing and its notes kept coming. Going to any other part now stops it, and the button reads Play again.
  - **Any part → another part of the same picture:** the note used to be cleared only when the picture changed. It is now cleared on every navigation (except the power button's own page, whose walkthrough keeps going).
  - **AND gate → Home:** "You made the AND gate work" followed the visitor for up to 7 seconds, over the next pages. The guide's notes now go when the visitor moves on.
- Checked in the browser after the fix: the 8086 (playing, paused then reset, Step then reset, Step then leaving, playing then the Home button, playing then an instruction group), the AND gate, the microphone's "How it works" (playing, then one of its own parts, then home) and the power-on walkthrough. No note is left over in any case, and while one shows it sits 10 px above the picture. All 143 8086 checks and 12 example programs pass.


### 8.2.2: Fixes found while recording the promo video

**Prompts** (2026-10-17, exact times not in the saved record):
> For this website advertising, I want to make a short (1 mins video). Can you write me the script for this? Make it as atrractive as possible.

> Great. now make me a video with these instructions

> Use male voice that is less robotic. You can take help of google/eleven labs voices

> use male voice (aman)

**Changes**
- **`?intro` and `?tour` work again.** The first navigation tidies the address bar, and that happened before the start screen and the tour read the address, so both options were lost. The address's options are now read first (`ITC.query` in `js/engine.js`), so `?intro` replays the start screen and `?tour` the tour.
- **Campaign tags reach the visit counter.** For the same reason, `?utm_source=…`, `?utm_medium=…` and `?utm_campaign=…` were gone before `js/analytics.js` read them. It now uses `ITC.query` when the page has one, so links posted with tags (for example `?utm_source=youtube`) show where visitors came from. Pages without `ITC` (the other sites) are unchanged.
- **The 8086 stops when its page is left.** Leaving the 8086 page while "Play" was running let the program keep stepping, and its short note appeared over the next page. It now stops as soon as its picture leaves. All 143 checks and 12 example programs still pass.
- The promo video itself (60 seconds, 16:9 and 9:16, voiced by macOS's Aman) is in the `Promo video` folder next to `v8`. It is not part of the site.


### 8.2.1: Real photos: outside first, then inside

**Prompt** (2026-10-11, exact time not in the saved record):
> For each components, add the real photo of the image first, then the inside view. For example, mic has real image, then add the internal image shat shows all components. This change is for the real images
>
>
> After adding all the new images, Push it to the github.

**Changes**
- **Every gallery starts with the part as you would see it, then shows it opened up.** 7 new photos from Wikimedia Commons, credited under each:
  - **Microphone**: after the microphone itself, a microphone module opened up (grille, capsule in its foam, circuit board; Raimond Spekking, CC BY-SA 4.0), then a microphone taken apart (grille, capsule, body, cable; Dmitry G, CC BY-SA 3.0). The capsules photo comes last.
  - New outside photos first: **keyboard** (D-Kuru, CC BY-SA 3.0), **mouse** (Raysonho, CC0), **printer** (an HP inkjet; public domain), **game controller** (an Xbox 360 controller; Evan-Amos, public domain), **hard drive** (a closed 3.5-inch drive; Grind24, CC BY-SA 3.0).
  - **RAM**: the module with its heat spreader first, then a bare module showing the memory chips. **Storage**: the SSD outside and inside, then the hard drive outside and opened.
  - The **I/O ports** keep their one photo (the back panel), because no openly licensed photo showed the inside of a port clearly.
- 45 photos in all, 5.7 MB. A page loads only the photos of its own part.
- Pushed to GitHub (Ayan-1829/inside-the-computer).


### 8.2.0: A shorter tour, a "Click me" path down to a gate, a darker background, a one-line footer

**Prompts** (2026-10-11, exact times not in the saved record):
> Remove the step 3, step 4, step 7 in the introduction to different sectinons, for step 5 show the description part (computer, now it's showing the quick use manual notes)
>
> For the click me flow, when use enters CPU, it should point to ALU instead of control unit and go farther to basic gate operations.

Sent while that was in progress:
> Remove the lower left navigation and bring the 'Click any part to go inside it, or drag it to move it' at the middle of the window.
>
> for both the dark and light theme, make the background more darker.

> Take the privacy, developers info and feedback to a single line at the bottom of the webpage. Try to keep the height as small as possible.

> take the privacy and feedback to two sides keeping the developers info at middle.
>
> For the click me navigation, after and gate, show the nav button point to the comuter to bring back to the home page.

> For the mic how to play button, the voice is the same. it should be different. Make the google's suitable voice for the speech. Now it sounds robotic.

**Changes**
- **The tour has 5 steps**: the picture, clicking a part, the part's description, Overview, and "You are ready". "Your path", "How deep you are" and "Press the power button" are gone, along with their two animated pictures. The description step ("Read about the Computer") scrolls the panel past the welcome card and spotlights the part's own description: level, name, summary and "What is it?". The panel goes back to its top when the tour ends.
- **The "Click me" ring follows the way down**: Computer → CPU → ALU (no longer the control unit) → Logic unit → AND gate. On the gate it points at switch A ("Flip A"), then B ("Now flip B"). When both are on, a note says "You made the AND gate work. Both inputs are 1, so the output is 1." (other gates get their own note). Along this path the ring shows for every visitor, not only newcomers, until a gate has been worked. This is remembered as `itc-journey` in the browser, and the Privacy window says so. The ring now sits where a click really reaches the part: inside the ALU, the logic unit's centre is covered by its small gate drawings, so the ring moves to a free spot on the unit.
- **After the gate, the way back**: about 2.5 seconds after the "You made the AND gate work" note, the ring points at "Computer", the first name in the path ("Back to the computer"). On a phone, where that name is scrolled out of sight, it points at the Home button. Reaching the home page ends it. The ring is now placed in window coordinates, so it can point outside the picture.
- **The microphone's voice**: the person talking into the microphone is now a man's natural voice, clearly unlike the narrator: Google UK English Male in Chrome (the narrator is Google US English), Daniel in Safari, and Microsoft Guy (Natural) in Edge. The voice from the speakers is a third natural voice. Before, the microphone's voice was Google UK English Female, close to the narrator's, and a single voice was told apart by raising or lowering its pitch, which sounded robotic. Pitch is now never changed. Apple's robotic "Eloquence" voices (Eddy, Flo, Grandma, Grandpa, Reed, Rocko, Sandy, Shelley) are never used.
- **The level gauge is removed** from the lower left. The instruction ("Click any part to go inside it, or drag it to move it") is centred under the picture, with the "Real photos" button on the left.
- **A darker page background**: light `#EEF2F6` → `#D9E1E9`, dark `#0A1016` → `#04070A`. The white and dark cards stand out more against it. The chip diagrams' input-pin green is a shade darker (`#036B4D`) so it still passes the 4.5:1 contrast check on the new background.
- **One slim line at the bottom**, 32 px high: Privacy at the left, "© Ayan Sarkar, Lecturer, CSE, Green University of Bangladesh · ayan-1829.github.io" in the middle, and Feedback at the right. The Feedback button no longer floats in the corner here. `js/feedback.js` puts it in an element with `data-fbk-slot` when a page has one, and floats it otherwise, so the other sites are unchanged. On phones the credit takes one line, with Privacy and Feedback at the two sides under it. The credit at the foot of the panel (8.1.1) is gone. The top bar's and toolbar's spacing is a little tighter, so the diagrams stay within about 1.5 % of v7's size on laptop screens.

### 8.1.1: Text sizes back on the scale, diagrams back to full size

**Prompt** (2026-10-08, exact time not in the saved record):
> the website looks more atrractive now. but the fonts have become small again.

**Changes**
- **Back on the five text sizes** (13, 15, 17, 20, 30 px, from 7.3.0). Several new labels used 11–14 px: the welcome card's way down, the level gauge, photo credits and the tour's pictures. These are now on the scale, nothing is under 13 px, and the main new texts are one size larger: the welcome card's text, the instruction, the tour, notes and photo captions.
- **The diagrams were smaller than in v7.** The bar under the picture had taken about 54 px of height, so diagrams were drawn up to 10 % smaller (0.687 vs 0.765 at 1280×720). The bar became its own row, and the footer's credit line moved to the foot of the panel; 8.2.0 later replaced that with a one-line footer. Diagrams were back to v7's size or larger.


### 8.1.0: Real photos, a fresher green, and pictures that show how to navigate

**Prompts** (2026-10-08, exact times not in the saved record):
> It's more attractive now. But along with texts, add more visual parts to identify the process to navigate. Check if any farther betterment can be done or not.
>
> I think the theme colour itself is not attractive.

Sent while that was in progress:
> For the inside viewo fo the components, try to add some real life photos, like in webcam, one cannot uderstand what it is . If related photos are there in side, it would be more eye catchy.
>
> The green is not eye catchy itseelf. can you make different shade of green?

> The search buttons look messy. the bottom texts are covering components

**Changes**
- **A fresher green.** The old sage green, with green-tinted greys everywhere, is replaced by a brighter emerald (`#047857` light, `#34D399` dark) on cool, clean greys. The page glow is emerald and sky blue. The level colours are clearer: emerald, cyan, indigo, purple and amber. The diagrams' greys, the circuit board and dark mode follow. Every text colour still passes the build's 4.5:1 contrast check in both themes. The logo (black chip on green, gold "AS") is unchanged. Three palettes were tried along the way (emerald, indigo, ocean); green was chosen, and the other two were removed. `v7` keeps the old colours.
- **Real photos.** 38 photos of 19 parts: webcam, microphone, speakers, keyboard, mouse, monitor, printer, joystick, game controller, CPU, motherboard, RAM, GPU, storage, SSD, hard drive, power supply, cooling and I/O ports. Most parts have one photo of the real thing and one taken apart, matching the drawing. For the webcam: a USB webcam, the camera board with its lens and image processor chip, and the lens, focusing coil and sensor taken apart.
  - In the panel: a large photo with the others as thumbnails, a caption, and a credit line (author, licence, Wikimedia Commons link).
  - In the hover card on the home page: the part's photo at the top.
  - In the bar under the picture: a "Real photos" button with a small round thumbnail. On the parts inside a device, it shows the device's photos.
  - Any photo opens the photo viewer: large, with arrows (← → keys) and thumbnails.
  - All photos are from Wikimedia Commons under free licences (CC0, public domain, CC BY, CC BY-SA), resized to 900 px (5.1 MB in all; a page loads only its own). They are stored in `img/photos/`, with captions and credits in `js/data/photos.js`. A "Photos" note was added to the Privacy window.
- **Nothing covers the picture any more.** The level gauge, the instruction and short notes ("Level 3 of 5 …", "New here?") sit in a bar under the diagram instead of over it.
- **Visual navigation.**
  - A level gauge: five icons (computer, chip, blocks, logic gate, real chip), one per level. The current level is lit, earlier ones can be clicked to climb back, and the next one nudges downward when there is more inside.
  - The welcome card's "way down" is a row of level icons joined by arrows.
  - Breadcrumb names carry a dot in their level's colour.
  - The tour has a new step for the gauge, and five steps have small animated pictures: parts lighting up, a pointer clicking the CPU and the picture zooming in, the path growing and climbing back, the panel filling in, Overview ticking parts off, and the power button sending power, then data, to a monitor.
  - The hover card ends with "Click to go inside" and a magnifier icon.
- **Magnifier badges** were first shown on every part that has an inside. That looked cluttered, so a part's badge now appears only while it is hovered.
- Fixed: on the device pages, the instruction overlapped the "How it works" player.
- Files: new `js/data/photos.js` and `img/photos/`. Icons, photos and the welcome row in `js/panel.js`. Gauge, photo viewer and tour pictures in `js/guide.js`. The bar under the picture and the photo viewer in `build/template.html`. Tokens and styles in `css/styles.css`, and `PHOTO_BASE` in `js/engine.js`.


### 8.0.0: A visitor guide that shows what to do

**Prompt** (2026-10-08, exact time not in the saved record):
> The website is so much informative but still it's not getting reach. I have found out that nobody understand what to do. Less people understand that the components are clickable. No proper visualization to tell them what to do. What can be done to make this website more attracking, eye catchy?
>
> Make new folder v8 for the updates

**Changes**
- **New `v8` folder**, copied from `v7`. `v7` stays as it was at 7.3.3, as the rollback point.
- **The home page's panel opens with a "Start here" card.** It has a one-line pitch: open up a real computer and zoom inside, down to a single chip. It says that every part in the picture is clickable, and it gives the numbers: 5 levels, 220 parts, 34 real chips and a working 8086. It has three buttons (*Take the 30-second tour*, *Watch it boot*, *Run real 8086 code*) and "the way down" as six clickable steps: Computer → CPU → ALU → Logic unit → AND gate → 74LS08 chip. It is part of the built page, so search engines see it too.
- **Parts now show that they can be clicked.** Every few seconds, while the visitor is idle, an amber glow sweeps left to right across every clickable part. A pulsing ring with a hand and a "Click me" label ("Tap me" on touch screens) sits on one suggested part: the CPU on the home page, and an unexplored part on other pages. Both calm down after the first few parts have been explored, and they pause during animations.
- **The instruction pill.** The small grey "Click a part…" line in the corner is now a pill at the bottom centre of the diagram, with a hand icon. It is solid green with a tapping hand for newcomers and turns plain once the visitor has explored a few parts. Phones now show it too, at the top of the diagram, worded for touch: "Tap a part, then press Inside".
- **A guided tour.** It dims the page and puts a spotlight on one thing at a time, with a card that explains it: the picture, a part to click, the path (Back, Home, breadcrumb), the panel, Overview, the power button, and the *How to use* button. Steps that don't apply on the current page are left out. The tour starts by itself once, after the start screen on the first visit. It can be opened again from the new *How to use* button in the top bar or from the welcome card. Keys: → or Enter for next, ← for back, Esc to close. Someone who first arrives on a part's own page (from a search, say) is offered the tour ("New here? Show me how") instead of having it start.
- **Progress.** The top bar counts the parts explored ("12 / 220 explored", with a ring; hidden on phones), and Overview ticks the parts already seen. The first time the visitor reaches each new level, a short note says which level it is ("Level 3 of 5 · Component architecture …").
- **"Go deeper" near the top of every part that has its own picture**: up to four of its clickable parts as links, plus how many more there are.
- **A tagline under the site name**: "Click any part to look inside it" (hidden on phones).
- **Privacy note updated.** The site now also remembers in the browser which parts were explored and that the tour was seen (`itc-visited`, `itc-tour`). These two never leave the device. The "What is recorded" list now also names the guide's events, which go to the existing analytics as `trackEvent('guide', …)`: tour started (and from where), finished or skipped at step N, a level first reached, and the welcome card's boot button. These show which help visitors actually use.
- Files: new `js/guide.js`. Hooks in `js/engine.js` (`window.ITC`, an `itc:nav` event, `itc:intro-done`). The welcome card and "Go deeper" in `js/panel.js`. Top-bar buttons and the script tag in `build/template.html`. Styles at the end of `css/styles.css`. Add `?tour` to the address to see the tour again.


### 7.3.3: The portfolio's new address

**Prompt** (2026-10-05, exact time not in the saved record):
> for the https://ayan-1829.github.io/portfolio repo, make changes that redirects to https://ayan-1829.github.io/
>
> Make necessary changes to all the projects in my Project file of this device.

**Changes**
- The portfolio moved to the site root, https://ayan-1829.github.io/ (repo `Ayan-1829.github.io`). The old `/portfolio/` address now redirects there.
- Every link to it now uses the new address: the footer, the Privacy and Feedback windows, the portfolio window on the monitor in the computer diagram, and the README. The old links would still have worked through the redirect.

### 7.3.2: Real site address, Google verification

**Prompt** (2026-10-05, exact time not in the saved record):
> modify the meta tags where the demo links are given.
>
> original site link: https://ayan-1829.github.io/inside-the-computer/
>
> push it to github
>
> I have also added google search meta link. Guide me what to do next

**Changes**
- **`build/site.config.json` now holds the real address**, `https://ayan-1829.github.io/inside-the-computer/`, instead of the placeholder `https://example.com/`. Every build now writes the real address into each of the 220 pages:
  - the canonical link and `og:url`
  - `og:image` and `twitter:image`
  - the sitemap link and the structured data (JSON-LD)
  - and into `sitemap.xml` and `robots.txt`

  Earlier pushes had the right address only because it was given when building; a plain `node build/build.mjs` gave example.com.
- **The Google Search Console tag** (`google-site-verification`) was added by hand to the built `index.html`, where the next build would have removed it. It is now in `build/template.html`, so every page carries it. The token is public by design: it only proves ownership and grants nothing.

### 7.3.1: Arrows to the parts, plainer captions

**Prompts** (2026-09-29, exact times not in the saved record):
> There are components name written under the components, Use arrow to them for better clarity, try to keep them closer.
>
> The captions have one short heading. then it tell the details that is ambiguous. Remove the short sentence at the begining and just tell one/two lines describing the step.

**Changes**
- **Arrows in the nine device diagrams**:
  - Every part name has a short arrow from the name to its part. Where one name covers two things, it has two arrows: the keyboard's two keys, and the microphone's USB chip and connector.
  - The arrows replace the old thin leader lines.
  - The arrow belongs to the name, so it lights up on hover and dims with the name when another part is in focus.
  - `DLB(..., {to: [x, y]})` in `js/scenes/devices.js`.
- **Names moved closer** to their parts, about 20 to 40 drawing units away. Other changes:
  - The joystick's right-hand button now has its own "Buttons" name.
  - The webcam's "USB and LED" is now "USB chip" (the LED has its own name).
  - The mouse's "up to 10,000 pictures a second" label moved down, clear of "Optical sensor".
- **Captions without a heading**:
  - A step's caption is now just its step number and one or two lines that say what happens, for example "The power board supplies the low voltages and drives the LED backlight, the source of all the light."
  - All 45 captions were rewritten, to at most 107 characters. Before, they were up to 185 characters after a heading.
  - The narrator reads the same lines, so the voice matches the caption.
- Checked for every step of the nine devices at 1440×860, 1280×720, 1100×700 and on a phone: 0 overlaps.

### 7.3.0: Five text sizes, bigger device text, louder sound

**Prompts** (2026-09-28, exact times not in the saved record):
> For the 9 components, enlarge the texts (make sure no text overlap with each other). Make the whole frame smaller when the caption appears (with a smooth animation) otherwise keep the components big as before). Try to make keep the texts big enough to be read clearly.
>
> There are different font sizes for whole website. That makes it unprofessional. Use 4/5 font sizes for all the components, and adjust the texts within this limit. Keep the lowest size big enough (similar as claude website's lowest size). Adjust all the sections with the font sizes. Increase the sound of the components. Intro should have more sound.
>
> skip the 8086 as it is tightly fitted.
>
> Remove the continuous buzzing sound at intro. Make the intro a bit slower (15 seconds in total).
>
> remove the swiping sound in intro while chaning the scene. Only keep the component sounds.
>
> Make the intro parts sound louder.
>
> The click sound is okay. but the last sounds need to be louder a bit. Also reduce the speed of the voice of the persons a bit. show me the code position to edit these

**Changes**
- **Five text sizes for the whole site**, set once at the top of `css/styles.css`:
  - Page text: 13, 15, 17, 20 and 30 px (`--fs-1` to `--fs-5`). The smallest, 13 px, is kept for small print such as hints, counters and the footer. Before this there were 29 different sizes.
  - Diagram text: 16, 18, 20, 24 and 36 drawing units (`--ts-1` to `--ts-5`). A diagram is shown at about 0.85 of its size, so these come out close to the same five sizes on screen.
  - Every rule, the diagrams' own inline sizes, and the feedback box now use these sizes. The smallest diagram text went up from 11–15 to 16.
  - **The 8086 is left as it was**: the simulator page and the ALU's 8086 mode keep their own sizes, because they are packed tight.
- **Text fitted to the new sizes**:
  - The chips' "Inside the chip" block diagrams have more space between lines.
  - The 555's block notes are wrapped onto more lines.
  - Other fixes: the motherboard's "CMOS battery" name, the ALU's "Operation decoder", the CPU decoder's values, the DRAM "Column select + data" block, the memory-controller box and the NAND page rows.
  - Checked on every diagram and view at 1280×720 and on a phone: text against text, text running off the drawing, and text wider than, or sticking out of, its box. There are no new problems. The two already there are in the 8086 diagrams, which were left alone.
- **The nine device diagrams**:
  - Part names are a quarter bigger, and small texts and animation labels are bigger.
  - While "How it works" plays, the drawing smoothly shrinks to make room for the step's note, then grows back when it ends.
  - The notes along the bottom wrap onto two lines when they are long.
  - Labels were moved so nothing overlaps. The monitor's port is now called "Inputs", so its name fits on a phone.
  - Checked for every step at 1440×860, 1280×720, 1100×700 and on a phone: 0 overlaps.
- **Louder sound**:
  - The effects are about twice as loud at the same slider position.
  - The limiter is firmer, so loud moments stay clean.
  - The voices are louder too (the browser's maximum at 100 %).
- **A louder intro**:
  - The first-visit film plays louder than the other animations: `setBoost(15)` in `js/engine.js` (set by hand after 2.6 was tried); the limiter holds the loudest moments down.
  - It plays only the parts' own sounds.
  - Afterwards everything returns to the normal level.
  - The last sounds of the boot are louder everywhere they play: the firmware and OS data ticks (0.035 to 0.06), the POST beep (0.1 to 0.17) and the welcome chime (0.07 to 0.12 per note).
- **The demonstration voices speak slower**: the person talking into the microphone and the voice from the speakers are at 0.9 of normal speed (`DEMO_RATE` in `js/sfx.js`). The narrator is unchanged.
  - A low background chord under the whole film, and a rush of air on each camera move, were tried and then removed.
- **The intro takes about 15 seconds** (measured 14.8 s): the dots move at 2.7 times normal speed, and each shot holds 1.1 seconds (`PACE` in `js/engine.js`).

### 7.2.0: "How it works" is narrated

**Prompts** (2026-09-28, exact times not in the saved record):
> For all the animations, add voices (google voice for more clear sounds). When how it works button is clicked, it should describe each step.
>
> Please try to add the voices again for the 9 components
>
> For the mic and speakers, use different voices for audio recording and delevering to the speaker. Increse the speed of the speech and use less gap between lines.
>
> Some captions are overlapping the components beneath it. Try to avoid them.
>
> For each speech, start with a intro (don't need to add caption on top) like (This is a simplified internal structure of a monitor... it is an output device that helps us... Let's understand how it works....). Then start the focus on each components in each step with the caption on top) For the intro, try to end the animation in 12 seconds. Show me the place where the speed of the speech is controlled. I will adjust myself.

**Changes**
- **A spoken introduction for each device**: "How it works" first says what the diagram shows and what the device does, for example "This is a simplified inside view of a monitor… A monitor is an output device: it turns the computer's video signal into the picture you see. Let's see how it works." Meanwhile the whole diagram shows, with no caption and nothing in focus. Then step 1 starts, with its caption on top and its parts in focus. "Next step" skips the introduction.
- **Nothing covered**:
  - Seven animation labels that sat on a part, board or case were moved to clear space: "× 100 to 1,000", "digital audio", the joystick's "X/Y: 0 to 3.3 V" and "X = 812, Y = 498", "drops of a few picolitres", and the webcam's two labels.
  - The device diagrams now have an empty strip at the top as well, so the step note never covers a part or a name. The diagram's small grey subtitle is hidden while the animation plays, since the note says more.
  - On phones and tablets, where the note sits below the diagram, the strip is at the bottom only, and taller, so the controls never cover the diagram's bottom note there either.
  - Checked for every step of the nine devices at 1440×860, 1280×720 and 1100×700 (the note and the controls against every part, name and label) and on a phone (the controls).
- **The first-visit intro takes about 12 seconds** (measured 11.9 s): dots at 3.4 times normal speed, and each shot holds 0.85 seconds.
- **Speech speed in one place**: `NARRATION_RATE`, `DEMO_RATE` and `PIECE_CHARS` at the top of `js/sfx.js`, and `STEP_GAP_MS` (the pause between steps) in `js/engine.js`.
- **Three voices**: the narrator, the person speaking into the microphone, and the voice coming out of the speakers are different voices where the browser has enough natural ones. In Chrome, for example, that is Google US English, then Google UK English Female, then Google UK English Male. Where there are fewer, the demonstrations are told apart by pitch: higher going into the microphone, deeper from the speakers.
- **Brisker, with fewer pauses**: the narration speaks at 1.15 times normal speed. Sentences are grouped into pieces of up to about 220 characters instead of being sent one by one, so a step is usually one smooth piece. The pause before the next step is 0.25 seconds, and a step now stays at least 2.5 seconds.
- **Every step of the nine devices' "How it works" is read aloud**, its title and then its explanation. The voice is the best natural one available, Google's first, then Microsoft's "Natural" voices, then Apple's, and never a robotic one. Where there is none, or the sound is muted, the steps play as before, without narration.
- **Paced by the voice**: the next step starts once the narration has finished and the step has been on screen for a minimum time, so nothing is cut off. Without narration each step stays for its reading time, as before.
- **The microphone and speakers keep their demonstration voice** ("Hello! Can you hear me?…"): it is spoken first, then the narration.
- **Clear speech**:
  - The sound effects are turned down to about a third while the voice speaks.
  - Symbols and units are spoken as words: "PWR_SW#" as "power switch", "+12 V" as "12 volts", "0x04" as "hex 04", "mV", "GHz" and "ms" in full, and "→" as "to".
  - Long explanations are split into pieces, because Chrome's Google voices stop by themselves after about 15 seconds of one long passage.
- **Controls**:
  - Pause pauses the voice too, and Play goes on from there.
  - Back and Next step speak the new step. While paused, its narration is heard in full and the effects hold.
  - Stop, Escape or opening another part silence it, and the volume slider sets its level too.
- The first-visit intro, the power-on walkthrough and the 8086 simulation are not narrated.

### 7.1.2: Controls clear of the text, a 19-second intro

**Prompts** (2026-09-28, exact times not in the saved record):
> Some texts are overlapped inside the components with the 'how it works' button. adjust them. Try to finish the animation in 18/20 seconds instead of 25 seconds.
>
> push after finish

**Changes**
- **The "How it works" controls no longer cover any text.**
  - A check of the nine device diagrams at 1440×860, 1280×720, 1024×768 and on a phone, with the controls both closed and open, found them over the one-line notes along the bottom of the monitor, mouse, joystick and game-controller diagrams, and over the keyboard's flow captions ("Key code", "USB report").
  - Each device diagram now has an empty strip along the bottom of its drawing area (780 units tall instead of 700), where the controls sit. The same check now finds nothing under them.
- **The intro takes about 19 seconds** (measured 18.9 s from pressing the button to the page settling), down from 25. The dots move at 2.2 times normal speed and each shot holds 1.55 seconds. The same seven scenes are all still there.

### 7.1.1: Cleaner video items, a darker backdrop

**Prompt** (2026-09-28, exact time not in the saved record):
> remove the play button text from the video(simple click should pop up the window. Blur and dark the back when the window is poped up. push all the changes to the github

**Changes**
- "Learn more" video items no longer show a "Play" label. The thumbnail with its play badge already says it is a video, and a click anywhere on the item opens the player window.
- While the video window is open, the page behind it is darker (72 % black) and blurred (8 px), instead of lightly tinted.

### 7.1.0: A 25-second intro, centred diagrams, deeper focus, no yellow corners

**Prompts** (2026-09-28, exact times not in the saved record):
> For ic-74151.html the ic is not positioned at the middle of the window like other chips positions (it is shifted to a bit upward). Fix this and all this type of issues related to other ICs/components.
>
> Also add the bios to storage to ram animation (os load) in the intro, in the animation. Total length will be 25 seconds.
>
> Zoom out the frame (after the OS load to the whole system), so that every components are shown properly.
>
> For the focusing effect of different components, Make the other space a bit darker, a bit more blur.
>
> There is a yellowing shade at the bottom right of the window that looks odd to me. Please remove these shades from the windows.

**Changes**
- **Intro**:
  - It now includes loading the operating system: the firmware finds the boot drive and the "Loading OS" dot travels from storage into RAM. The camera frames the BIOS, the storage and the RAM for it.
  - The scenes are now PWR_SW#, PS_ON#, Main power, Firmware, POST, Loading OS and Drivers.
  - The pace is set to about **25 seconds** from pressing the button to the page settling (measured 25.0 s): the dots move at 1.7 times normal speed and each shot holds 2.15 seconds.
  - The last shot (the operating system reaching every device) now zooms out, so the whole system fits between the letterbox bars. At normal size the bars used to cover the webcam at the top and the device labels at the bottom. Checked at 1440×860, 1280×720 and on a phone.
  - In the normal power-on walkthrough the same dot is now labelled "Loading OS" instead of "Bootloader".
- **Centred diagrams**: every diagram (117 diagrams and views) was measured for where its content sits in its drawing area.
  - **74151 and 74157 pin diagrams**: they used the enlarged drawing area of their "Inside the chip" view, so the chip sat small and high in the top-left. The pin diagram now uses the usual 1000×700 area, and only "Inside the chip" switches to the larger one.
  - **Logic gates** (NOT, AND, OR, NAND, NOR, XOR, XNOR): the switches, gate, formula and chip sat 14 to 17 % below the middle. Their view is moved down to centre them. A scene can now give its view a starting point (`vb: [x, y, w, h]`) as well as a size.
  - **7805 and LM317**: the caption "Front view, legs down" sat far to the right and made the picture lean right. It now sits beside the chip.
  - Everything is now within 5 % of the middle. The registers diagram, 6 % low, looks balanced and was left as it is.
- **Stronger focus**:
  - Parts out of focus are now darker as well as blurred (more than before): less transparent, but dimmed and softer.
  - The diagram window's own background darkens slightly while something is in focus.
  - It applies everywhere focus is used: power-on, "How it works", right-click, and the camera and microphone flows.
- **No yellow tint**: the diagram window's background used to fade to cream in its bottom-right corner, and the page behind had a soft amber glow at the top right. Both are neutral green-white now, in the light and dark themes.

### 7.0.0: A start screen, and a stronger focus

**Prompts** (2026-09-28, exact times not in the saved record):
> Now for making the web interface more interesting, add a dark black screen that only guides to the power button of the cpu. Then the animation starts. or focusing the components, blur the surroundings more for all the sections, animations. start this in a new version v7 as I may need to roll back to v7.
>
> Only for the first intro interaction, don't need to show the details in the sidebar, The names, logos and other buttons should apear after the animation ends. Only for the first intro to this website should show the fast animation of the booting.
>
> Keep the intro animation a bit short (skip some less important details). Take the entire screen for the animation (Right, top is empty). After the animation with a smooth transition, add side details top nav, logo, etc. Try to add cinematography to the animation if possible
>
> For the cinematic animation, hold a bit in each screen a few miliseconds more. Zoom out all the frames a bit
>
> For the last scene of the animation, zoom out the frame a little bit so that webcam is visible. in the animation, add the chip to PSU part too.

**Changes**
- **v7**: a new folder, copied from v6. v6 stays as it was (6.10.1) to roll back to.
- **Start screen** (first visit only):
  - Opening the site for the first time, on the home page, shows the computer in the dark with only the tower's **power button** lit, a pulsing ring around it, and "Press the power button to switch the computer on and watch how it starts".
  - A click anywhere else in the dark just pulses the ring again. Enter presses the button, and Tab moves between it and **Skip**.
  - Pressing the button plays a short, **filmed boot**:
    - Only the main steps play: the button press (PWR_SW#), the chipset telling the power supply to start (PS_ON#), the main power, the firmware, POST (the boot logo on the monitor) and the desktop. Standby power, PWR_OK and the bootloader are left out.
    - The dots travel 3 times as fast, and each shot holds for 1.4 seconds once its dot arrives. The boot takes about 13 seconds, plus under 2 for the ending.
    - The diagram fills the **whole window**, with black letterbox bars at the top and bottom and a soft vignette.
    - A camera frames each step, zoomed in at most 1.8 times and with room around the parts: in close on the button and chipset, wider on the power supply and board, close on the CPU and BIOS, then over to the monitor, framed with the webcam above it, as the boot logo appears. The PS_ON# step frames the chipset and the power supply together. Parts out of focus are blurred, which gives the close-ups a depth-of-field look.
    - At the end the camera pulls back to the whole scene and the bars slide away. The diagram then glides from the full window back to its place in the page, while the site's name and logo, the buttons, breadcrumbs, side panel, parts strip, footer and Feedback button fade in around it.
    - Its place is held by an invisible placeholder the whole time, so nothing else on the page moves. Checked on a computer and a phone: the diagram ends exactly where it started, with nothing left behind.
  - **Skip** (or Escape), on the start screen or during the boot, shows everything straight away.
  - It is remembered in the browser (`itc-intro`), so it appears only once. Adding `?intro` to the address shows it again. The Privacy notes list it with the other settings kept in the browser.
  - Starts and skips are counted as a `start_screen` custom event in the analytics Sheet.
- **Stronger focus everywhere**: whenever parts are brought into focus, everything else now **blurs** as well as fading (a little more than before), with a smooth transition. That covers the power-on walkthrough, the I/O devices' "How it works", right-click focus, and the camera and microphone flows. Reduced-motion settings turn the transition off.

### 6.10.1: The power-on walkthrough works again, faster voices, video thumbnails

**Prompt** (2026-09-28, exact time not in the saved record):
> in the details part for videos, add thumbnails, For mic and the speaker, the voice is starting so late. Start them a bit faster. The power button is not showing the animation. Why?

**Changes**
- **The power-on walkthrough plays again.**
  - Why it stopped: when 6.10.0 removed its note on computers, one new line asked for the current step's note while the walkthrough was still starting, before any step existed. That error stopped the animation at once, both from the power button and from "Power on".
  - The line now waits until there is a step. Both ways of starting were checked with no errors.
- **The voices start straight away.**
  - The microphone's sentence is now spoken the moment "How it works" is pressed; there used to be a 0.35-second pause first.
  - Google's voices are fetched over the network, so for the speakers (whose voice comes in the last step) the chosen voice is now warmed up silently when the animation starts. Its sentence then starts at once.
  - Moving to the next step no longer cancels that warm-up; only a sentence actually being spoken is stopped.
- **Thumbnails for the "Learn more" videos**, in the side panel and in the details card (smaller there), with a play badge that turns red on hover.
  - They come from YouTube's image server (i.ytimg.com) and load lazily.
  - The Privacy notes now say so: the preview pictures load when the list is shown, and the video itself only when it is pressed.

### 6.10.0: Embedded videos, a volume slider, labelled power-on dots, 8086 notes

**Prompts** (2026-09-28, exact times not in the saved record):
> As the flow shows a short notes In the i/Os, similarly use this short notes for power option too. Similarly inside the 8086 microprocessor simulation. Use embadded video on the website for videos
>
> in 8086, sometimes address bus uses internal database line, that should be avoided. make the volume controller. Now it only has two options, on/off. But clicking the icon should pop up a slider for volume control. Make it universal that mean changing one in a component shoulld carry on to others.
>
> For short notes in power/boot animation, I meant the dot should have one/two words for better clarity. Enlarge the text in the notes a bit.
>
> For the boot animation, remove the top text as a pop-up window tells the details.
>
> increase the default 100% volume for components. adjust to 0 accordingly
>
> Use vertical slider for the volume on the top of the volume icon.

**Changes**
- **Videos play on the site**:
  - Pressing a "Learn more" video opens it in a window with YouTube's privacy-enhanced player (youtube-nocookie.com), with a "Watch on YouTube" link.
  - Nothing loads from YouTube until a video is pressed, and closing the window removes the player, which stops it.
  - All 203 videos were checked with YouTube's embed check. The one whose owner doesn't allow embedding (the 74LS373 video) stays an ordinary link.
  - A middle-click or Ctrl/⌘-click still opens YouTube, and opened as a local file (where YouTube refuses to play embeds) the links behave as before.
  - The Privacy notes gained a short "Videos" section.
- **Volume slider**:
  - The speaker button in every animation's controls (the I/O devices and the power-on steps) opens a narrow panel just above it, centred on it: the level in percent on top, a **vertical** slider (up is louder) and a mute button nearest the icon. It opens below the icon only when there is no room above.
  - There is one volume for everything. Every speaker button shows it, a change applies at once (even to sounds already playing), and it is remembered in the browser (`itc-volume`, replacing the old on/off setting; an earlier mute carries over).
  - A soft tick plays while sliding, so the level can be heard.
  - The default is now **100 %**, louder than before: the old default level is about 50 % on the new scale. The slider scales evenly down to 0, and a gentle limiter stops overlapping sounds from distorting at full volume.
- **Power-on walkthrough**:
  - Each travelling dot carries a one- or two-word label: PWR_SW#, PS_ON#, Main power, PWR_OK, Firmware, POST, Bootloader, Drivers. When a signal fans out to many parts, only the first dot is labelled.
  - There is no note over the diagram on a computer, since the pop-up and the side panel already give the details. In the one-column layout (tablets, phones) a short note sits below the diagram.
- **8086 simulation**:
  - While a program plays, or after Step, a short note at the top of the diagram gives the step's title and the first sentence of its explanation. It fades a few seconds after playback stops, so it doesn't cover the headings for good.
  - The **effective address** (an operand's offset) now travels to the address adder on its own address wire: out of the control unit's left side, across the data connector, and up the channel between the segment registers and the queue. It used to run along the internal data bus and up the data connector, so an address looked as if it travelled on the data lines.
- **Notes**:
  - One shared step note now serves the I/O devices, the power-on walkthrough (phones only) and the 8086. Its text is a little larger.
  - In the one-column layout it sits just below the diagram.
- **Escape**: while any window is open (a video, Privacy, Overview) or the volume slider is showing, Escape closes just that, instead of also going up a level.

### 6.9.1: Calmer sounds, better voices

**Prompts** (2026-09-28, exact times not in the saved record):
> The power supply (fan sound) is annoing. Can you please change to any soft sound or remove it. some high pitch sounds are annoing. For monitors you can skip sound when it comes to the eye. Try to avoid the robotic voice. Google voices works much better I guess.
>
> avoid funny sounds.

**Changes**
- **Power-on walkthrough**: the power supply's fan sound and the standby hum are removed. What's left is short and soft: the button's click, the PSU's relay, a low swell as the power comes on, one soft POST beep, a few quiet data ticks, and a soft chord at the end.
- **No high-pitched sounds**:
  - The faint high "light" tone is removed.
  - Data sounds, radio pips and the ding are all lower, and use sine waves instead of the buzzier square waves.
  - Everything is a little quieter overall.
- **Nothing cartoonish**:
  - No sound slides up or down in pitch any more. The earlier keyboard "boop", ink "bloop" and power "zap" are gone.
  - The random notes for data are now even ticks, the sampling sound is a steady tick instead of a stepped melody, and the printer's motor and the rumble motors are steady instead of wobbling.
  - The sounds that remain are plain: switch clicks and key clacks made of short filtered noise, steady hums, a soft rush of air, and tiny ticks for the ink nozzles.
- **Monitor**: the last step (coloured light reaching the eye) is silent, and the light tone is gone from the step before it.
- **Voices**:
  - Google's voices come first (Chrome and Android), then Microsoft's "Natural" online voices (Edge), then Apple's voices (Safari).
  - Voices that sound robotic are never used: eSpeak on Linux, Microsoft's old desktop voices (for example Firefox on Windows), and Apple's novelty voices. Where no natural voice exists, the microphone and speaker steps play their other sounds without speech.
  - Checked by giving the site the voice lists of Chrome on Windows (it picks Google US English), Edge (Microsoft Aria Natural), Safari on a Mac (Samantha), Chrome on Android (Google US English), and Firefox on Linux and on Windows (no voice rather than a robotic one).

### 6.9.0: Sound effects and voices for the animations

**Prompt** (2026-09-27, exact time not in the saved record):
> For every component with animation add sound effects to be more interesting. For mic and sound, add real voices

**Changes**
- **Every step of every animation has its own sound**: the nine I/O devices' "How it works" (45 steps) and the 9-step power-on walkthrough. A few examples:
  - Keyboard: a key clacking down and back up, the matrix scan ticking, and data chirps as the report goes out.
  - Printer: the rollers turning, the carriage motor whirring back and forth, and the ink drops pattering.
  - Game controller: button clicks, radio chirps, and the rumble motors buzzing.
  - Monitor: the electronics humming, a zap as the backlight comes on, and a soft tone for light.
  - Webcam: a shutter click as the pixels read the light.
  - Joystick and mouse: switch clicks.
  - The signal steps are heard too: a quiet tone before the amplifier and a loud one after it, a stepped tone while samples are taken, and fast chirps for bits travelling over USB.
  - Power-on walkthrough: the standby hum, the button's click, the PSU relay, the fan spinning up, one short POST beep ("all is well"), and a welcome chime when the desktop appears.
- **Real voices for the microphone and the speakers**, using the browser's own speech voices, preferring a natural-sounding English one (for example Samantha on Apple devices, or Google US English).
  - Microphone: someone speaks into it ("Hello! Can you hear me? This is a test recording."), then the diaphragm step repeats it more softly as it vibrates.
  - Speakers: the last step says "Hello! This sound is coming out of the speaker."
- **No audio files**: every effect is generated in the browser with the Web Audio API (oscillators and filtered noise), in the new `js/sfx.js`. Each step's sounds are listed in a table at the end of `js/scenes/device-anims.js`.
- **Behaviour**:
  - Sounds start only when a visitor presses "How it works" or the power button, since browsers only allow sound after a click.
  - Continuous sounds stop when the step changes. Pause pauses them, and Stop, Escape or leaving the diagram silences everything.
  - On an iPhone or iPad, a silent, empty sentence is spoken at the first press. Safari needs this so a voice that starts later on a timer (the speakers' last step) is allowed to play.
- **A sound on/off button** (speaker icon) next to the animation controls, on each device's diagram and in the power-on steps. The choice is remembered in the browser like the theme, and the Privacy notes now list it as the third display setting kept there.

### 6.8.0: "How it works" animations for the I/O devices

**Prompt** (2026-09-27, exact time not in the saved record):
> I like to animate the inside of I/O devices like the power on button. there should be a button that will show the animation how different internal components are working. For example in mic, after clicking the button, a sound record flow will be shown. At first the sensor (show the vibrations) then the conversion to the digital logic and output as digital signal. Likewise do with all other components.

**Changes**
- **A "How it works" button** at the bottom right of the inside view of the microphone, speakers, monitor, keyboard, mouse, joystick, game controller, printer and webcam. It plays that device's steps one after another. In each step:
  - the parts it is about stay lit and the rest fades;
  - a note says what is happening, with the step number;
  - effects move on the diagram.
- **The steps** (45 in all):
  - **Microphone**: sound waves arrive; the diaphragm vibrates; a tiny analog voltage; the preamp boosts it; the ADC samples it into numbers; digital data goes out over USB.
  - **Speakers**: digital audio arrives; the DAC turns numbers into a smooth wave; the amplifier boosts it; current in the voice coil pushes and pulls against the magnet; the cone moves the air.
  - **Monitor**: the video signal arrives; the controller board decodes it; the power board lights the backlight; light passes through the liquid crystal, set subpixel by subpixel; red, green and blue light reaches the eye.
  - **Keyboard**: the key goes down; its contacts close; the controller scans the matrix row by row; the key code; a USB report.
  - **Mouse**: the LED lights the desk; the sensor takes pictures; movement becomes numbers; the buttons press and the wheel turns; a report goes to the computer.
  - **Joystick**: the stick tilts; the sensors turn the angle into a voltage; the controller converts it to numbers; the trigger and buttons; USB.
  - **Game controller**: buttons and sticks; the controller chip reads them all; radio or USB; the game answers with rumble (the off-centre motors spin).
  - **Printer**: the page arrives; the rollers feed the paper; the carriage slides across; the nozzles fire ink drops; the page builds up line by line.
  - **Webcam**: light enters; the lens focuses it; the pixels measure it; the image processor makes a picture; video goes out over USB and the LED lights.
- **Controls**:
  - Each step waits long enough to read (about 5 to 9 seconds), then the next starts.
  - **Pause**, **Back** and **Next step** work as in the power-on walkthrough. The button becomes **Stop** while it plays.
  - Escape, or opening another part, stops it. While it plays, Escape only stops it and no longer goes up a level.
  - Hovering doesn't highlight parts while it plays.
- **On narrow screens** (the one-column layout), the note sits just below the diagram instead of over it, so the drawing stays visible. In full screen it stays on the diagram.
- Each start is counted as a `how_it_works` custom event (with the device) in the analytics Sheet.
- **Files**:
  - the steps and the effects toolkit (moving dots, 0s and 1s riding a wire, sound or radio waves, shaking, spinning, glowing, sine and staircase waves, labels) are in `js/scenes/device-anims.js`;
  - the player is in `js/engine.js`;
  - the styles are in `css/styles.css`.
- **Checked**: every step of all nine devices in light and dark themes and on a phone. Labels were moved where they collided with part names.

### 6.7.0: Analytics across all projects, and custom events

**Prompts** (2026-09-27, exact times not in the saved record):
> but the google sheet is not updating properly. I have other projects too. I want to delete all the previous tabs of the sheet and you should adjust the codes accordingly. See the previous versions
>
> It's working but taking a time. That's good I thik. Check other projects analysis is updated properly and pushed.

**Changes**
- **What was wrong**:
  - The Worker accepted only `inside-the-computer`, so the portfolio (`ayan-sarkar-portfolio`) and Gate Forge (`gate-forge`) were rejected. Both are now allowed.
  - The Apps Script's secret no longer matched the Worker's, so events were refused, and nothing showed it. The secret is now kept in the Apps Script's Script properties instead of its code, so pasting a new version can't lose it. The Worker logs any event the Sheet refuses, and the address `?check=sheet` on the Worker says whether the two secrets match, without writing anything.
  - The formula-based report tab didn't pick up the location columns reliably.
- **Sheet rebuilt**:
  - A `startFresh` function cleared every old tab.
  - Each project gets one tab of events.
  - The **Summary** tab shows, per project: visits, page views, unique visitors today and over 7 days, time spent, average time per visit, average active time per page, top country and last activity.
  - Each project gets a **Report - <project>** tab: per day, pages, countries, cities, visitors (with location, device and where they came from), browsers, systems and devices, outbound links, and custom events.
  - Both are calculated by the script every 15 minutes, or straight away from **Analytics → Refresh reports now**. The older tracker's `visit_start` and `visit_end` events are still understood.
- **`trackEvent(name, detail)`** in the shared `js/analytics.js` lets a site count its own events. It isn't defined when tracking is turned off, so it is called through a check.
- **Other projects**:
  - The portfolio now uses the same `analytics.js`. Its older `tracker.js` was removed: it kept a browser fingerprint in localStorage and sent visits to a separate, older Sheet. Its two useful events, Art-profile views and course-detail views, now go through `trackEvent`. The portfolio's contact form still stores messages in that older Sheet, as before.
  - Gate Forge's local copy (`v28`) has the new `analytics.js` ready for when it is published. It isn't on GitHub yet.
- **One Sheet for everything** (prompt: *"The message in contact section should send data to the new sheet. the send message is sending data to previous sheet. [...] I want to maintain one single sheet"*):
  - The portfolio's contact form now goes through the same Worker, into a **Contact messages** tab (time, project, name, email, message, page).
  - The Worker checks the fields, quietly ignores bots that fill in a hidden field, and only answers "sent" once the Sheet has stored the message. The form says so if it wasn't.
  - The old Sheet's Apps Script address was removed from the portfolio's code.
  - Adding the header `X-Debug: 1` to an analytics request makes the Worker show the Sheet's own answer, for diagnosing.

### 6.6.0: Privacy button, and no more scrolling past the footer

**Prompt** (2026-09-27, exact time not in the saved record):
> instead of the footer note, add a small button on left and clicking button should say the privacy issures. add more elaborated notes. Otherwise totally remove it.
>
> The page can be scrolled down under the footer, fix this. and tell me how to implement the analytics.js and .gs files

**Changes**
- **Privacy button**: the one-line privacy note in the footer (added in 6.5.0) is replaced by a small "Privacy" button at the left of the footer. On a phone it sits at the bottom left, across from the Feedback button. It opens a dialog in the site's usual style, with sections on:
  - what is recorded
  - approximate location
  - how visitors are counted without cookies
  - what is not collected, including the two display settings (theme and side panel) that stay in the browser
  - where the data goes
  - how to turn it off (Global Privacy Control or Do Not Track)

  It closes with the × button, Escape, or a click outside it.
- **Page no longer scrolls past the footer on a computer**: on pages with "Learn more" links, the page could be scrolled 2,000 px or more below the footer into empty space.
  - The cause was the hidden "(opens in a new tab)" label that screen readers read in each link. It is absolutely positioned, and nothing around it was positioned, so it was placed relative to the whole page instead of its link. It escaped the side panel's scrolling area and stretched the page to the panel's full text height.
  - Each link is now its own positioning box, so the label stays inside it. This was checked at 1280×800, 1440×760, 1024×700 and on a phone, on the home page and five part pages: the page now ends at the footer.

### 6.5.0: Unique visitors, locations and time per page, without cookies

**Prompt** (2026-09-27, exact time not in the saved record):
> I want to track the unique user, their locations to analyse my traffic. Also instead of session ID, I want to track the user specific time spending on a page. What should I do? What else public data can be collected for my analysis?
> [...] I don't want to use any cookies right now and don't want to add any accept button.

**Changes**
- **Time per page, not per load**: `js/analytics.js` was rewritten. The site moves between parts without reloading (`pushState` on GitHub Pages, `#/part` from a local file), so the old tracker only ever saw the first page, with the whole visit's time. Now every part opened is its own `page_view`, sent when the visitor leaves it. It carries seconds on screen, seconds active (there was input in the last 2 minutes), its place in the visit and whether it was the first page. Time while the tab is hidden isn't counted.
- **Nothing is stored on the device**: the `sessionStorage` session ID is gone. A short visit ID, kept in memory only, groups the pages of one page load.
- **Unique visitors and location are added by the Cloudflare Worker, not the page**:
  - The visitor ID is a keyed hash of the date, the IP address, the browser and the project. It is the same all day and different the next day, and can't be turned back into an IP. The IP itself is never stored or forwarded.
  - Country, region, city, time zone and internet provider come from Cloudflare's own knowledge of the network. Browser, operating system and device type are read from the User-Agent.
  - Visits from crawlers, automated browsers and local copies of the site are not recorded.
- **Also recorded, once per visit**: where the visit came from (the referrer and `utm_` campaign tags), language, time zone, screen and window size, light or dark theme, touch or mouse, and page load time. Clicks on links to other sites (for example the "Learn more" videos and articles) are recorded as `outbound_click`.
- **Opt-out respected**: nothing is sent when the browser has Global Privacy Control or Do Not Track turned on.
- **Google Sheet**:
  - The project tab keeps its first 7 columns, so old rows stay valid, and gains 25 more.
  - The Summary tab keeps running totals instead of re-reading the whole tab on every event, and adds page views and unique visitors today.
  - A lock stops beacons that arrive together from colliding.
  - A new `setupReports()` function builds a "Reports" tab of formulas: unique visitors per day, time per page, countries, cities, time per visitor per day, where visits came from, outbound links, browsers and devices.
- The Worker and Apps Script are kept outside this public repository, because they contain the Apps Script address. The real secret stays in Cloudflare's encrypted settings.
- **Privacy line**: the footer said that visits are counted anonymously, without cookies or stored IP addresses (replaced by a Privacy button in 6.6.0). `README.md` gained a Privacy section.

### 6.4.0: Tap opens the details card, like a computer's right-click

**Prompt** (2026-09-22, exact time not in the saved record):
> For the mobile browser, single click on the component should do the same as right click on computer browser does now (open the dialouge box).

**Changes**
- On a touchscreen, tapping a part now opens the same pinned details card a right-click opens on a computer — with its "Details", "Inside", "Examples" and (where it applies) "Try camera"/"Try mic"/"Power on" buttons — instead of navigating straight to the part. The card closes on a second tap on the background, and its "Inside" button still opens a part's own drawing.
- On a computer, nothing changes: a left click still navigates to the part, and right-click still opens the same card without leaving the current diagram.
- The power button is no longer a special case on a phone: tapping it opens its details card (with a "Power on" button inside), the same as tapping any other part, instead of toggling the switch-on walkthrough immediately.

### 6.3.0: Deeper inside memory and the graphics card

**Prompt** (2026-09-22, exact time not in the saved record):
> For the memory parts, GPU, go more deeper inside the components.

**Changes**
- **Memory now opens up one level further.** Six memory parts became drawings of their own, each with clickable parts (level 4 or 5, "Internal components"):
  - **DRAM chip**: memory banks, row decoders, sense amplifiers, column select and data path, control logic, and the I/O pins, drawn as the chip's floorplan.
  - **Memory cells** (one DRAM cell): access transistor, storage capacitor, word line and bit line.
  - **SRAM**: the six-transistor cell, the row decoder and the sense amplifiers.
  - **SPD chip**: the stored table, the thermal sensor and the serial bus.
  - **CPU cache**: L1, L2, L3 and the tags that say which memory a cache line holds.
  - **NAND flash**: plane, block, page and page buffer.
- **The graphics card gained four parts on its chip and board**, now clickable in its drawing: the L2 cache, the video and display engines, the PCIe interface and the power delivery. It already had compute units, VRAM, memory controllers and display outputs, and each of those now opens up as well:
  - **Compute unit**: warp schedulers, register file, shader cores, tensor cores, ray-tracing core, texture units, shared memory and L1.
  - **Shader core**: the fused multiply-add in four steps (multiplier, alignment shifter, adder, normalise and round).
  - **VRAM**: GDDR chips, the memory bus and HBM stacks; a GDDR chip opens into its channels, bank groups and high-speed interface.
  - **Memory controller**: address interleaving, request scheduler, error protection (ECC and CRC) and the PHY.
  - **Display outputs**: the scan-out engine, the link encoder and the connectors with EDID.
- **52 new parts in all** (24 memory, 28 graphics), each with its own page and text, real-life examples, specifications, a fact and related parts. Only checked links were added to "Learn more" (see 6.2.0); where no video was an exact match, the part shows no video.
- The text lives in `js/data/memory-deep.js` and `js/data/gpu-deep.js`, the drawings in `js/scenes/memory-deep.js` and `js/scenes/gpu-deep.js`, and the graphics card's own drawing in `js/scenes/hardware.js`. All drawings were checked in light and dark themes for overlapping or clipped labels.

### 6.2.0: More real-life examples and "Learn more" links

**Prompt** (2026-09-22, exact time not in the saved record):
> Take all changes to v6 as new features are added. Modify the files accordingly. V5 should contain previous states. [...] For the example in the parts, Add more reallife component names. Add clickable video/web links for learning that part from youtube or internet at the bottom of the description. if the exact video is not found then keep that place as it is now. Search carefully. these changes will be kept in the v6. maintain devlog

**Changes**
- **Examples**: 162 parts gained more real product, chip and standard names (for example Micron and Samsung memory chips, Intel and AMD sockets, named USB, HDMI and SATA versions, 74-series chips). They are in `js/data/examples-more.js` and are added to each part's own examples when the site is built. The groups that describe 8086 instructions were left as they are.
- **Learn more**: at the bottom of a part's description (the side panel, the details card and each part's own page) there is a list of links to a YouTube video or a Wikipedia article about that part. They open in a new tab, and a short note says they lead to other websites.
- **Only links that were found to be real were kept.** Each video was checked through YouTube's own lookup service, which returns its real title and channel, and each article through Wikipedia's API. Videos were chosen from search results for how well their title matches the part and how well known the channel is. Where no video matched a part exactly, that part shows no video, and where there is nothing worth linking, no "Learn more" section at all, so the description looks as it did before.
- The links live in `js/data/learn.js`.
- **v6 started**: from here changes are made in the `v6` folder, and `v5` stays as the site was at 5.28.0.

### 6.1.0: Inside the input and output devices

**Prompt** (2026-09-22, exact time not in the saved record):
> Try to expand mic and Speaker. go inside it. [...] Add inside of the monitor, keyboard and all I/O devices along with the previous new attachment.

**Changes**
- **Nine devices have an inside view now**: monitor, speakers, printer, keyboard, mouse, joystick, game controller, webcam and microphone. Clicking one on the computer's diagram zooms into a drawing of its parts (as the SSD and hard drive already did), and the right-click card gains an "Inside" button. The "Try camera" and "Try mic" buttons are unchanged.
- **39 new parts, each with its own page and text** (what it is, what it does, why it matters, examples, specifications, a fun fact and related parts), at level 3 "Internal components":
  - Microphone: capsule, preamplifier, ADC, USB interface.
  - Speakers: DAC, amplifier, magnet, voice coil, cone.
  - Monitor: LCD panel, backlight, controller board, power board, video inputs.
  - Keyboard: keys and switches, switch matrix, controller, USB interface.
  - Mouse: optical sensor, buttons, scroll wheel, controller.
  - Joystick: stick and gimbal, position sensors, trigger and buttons, controller.
  - Game controller: buttons and D-pad, thumbsticks, rumble motors, controller board.
  - Printer (inkjet): cartridge and print head, carriage and belt, paper rollers, controller board.
  - Webcam: lens, image sensor, image processor, USB and LED.
- **Drawings follow the signal**: most views have a row along the bottom naming what is travelling at each stage (for example "Sound waves, weak voltage, stronger voltage, digital numbers, USB data"); the monitor shows the layers pulled apart with the light passing through to the eye; the keyboard shows a key pressed, closing its contact, and the row-and-column grid that finds it. They work in light and dark mode, and clicking a part opens its details in the panel as usual.
- The text lives in `js/data/devices-inside.js` and the drawings in `js/scenes/devices.js`. The power button was left out: it starts the switch-on walkthrough on the computer's own diagram, so it has no inside view.

### 6.0.0: Tap only on a phone

**Prompt** (2026-09-22, exact time not in the saved record):
> at present in mobile device click and hold opens the description tab, but I want it to be only click (only in mobile mode).

**Changes**
- The touch "press and hold to open the details card" gesture is removed, and so is the same card that some phone browsers would open from a long press (their "context menu" event is ignored for touch). On a phone a tap now opens the part and its description in the panel, and nothing else opens on a hold.
- On a computer with a mouse nothing changes: right-click still opens the card, and hovering still shows the short summary.

### 5.28.0: Monitor without the black bar

**Prompt** (2026-09-20, exact time not in the saved record):
> why there is a black bar at the bottom of the monitor? remove it and add a white thin boundary (box inside the basel as outside). [...] it should be ash as others colour. not pure white.

**Changes**
- The black bar across the bottom of the screen was a leftover taskbar-style strip drawn inside the screen; it is removed, so the welcome message area is one clean green screen.
- A thin ash-grey line (the grey used for the outlines of the other metal parts, not pure white, and following the light and dark themes) runs around the screen, inside the bezel, like the edge of a real display.

### 5.27.0: Orthogonal flow lines on the board

**Prompt** (2026-09-20, exact time not in the saved record):
> Can you use orthogonal lines in the motherboard for the flow of data/power instead of diagonals?

**Changes**
- Between two parts (for example CPU to chipset, CPU to RAM, BIOS to CPU, storage to CPU) the dot now follows an "L" of horizontal and vertical lines, like traces on a real board, instead of a straight diagonal. It goes vertical first when the parts are further apart up-and-down, horizontal first otherwise.
- The cables and wire that are drawn in the diagram (the curved PSU cables, the dotted device cables to the I/O port, the PWR_SW# wire) are followed exactly as drawn, so they keep their own shapes.

### 5.26.0: Monitor label off the screen

**Prompt** (2026-09-20, exact time not in the saved record):
> take the monitor label out of the screen and take it to middle of the lower basel

**Changes**
- The "Monitor" label (with its output-device dot) now sits in the middle of the monitor's lower bezel instead of on the screen, so it no longer covers the welcome message or, during the power-on walkthrough, the black screen and the firmware start-up page.

### 5.25.0: Steadier focus, colour key above the tower, resizable pop-up

**Prompt** (2026-09-20, exact time not in the saved record):
> There is a focus change effect while simulation. for example when data/power passes, everything except that is faded. But a flickering happen when all the screen gets to normal then again back to focus. the in between focus change should be avoided. (for example: power button to chipset) [...] Take the blue power and yellow data labels from the pop-up window to the top of the tower for better visibility. [...] can you make the pop-up window to have resize option to increase/reduce height and width?

**Changes**
- **No flicker in the focus while a dot travels**: the parts a dot isn't at are faded, but that fade used to switch off and back on while the dot was on a wire or cable between two parts (for example from the power button to the chipset, which lost the focus for about half a second; the main-rails and hardware-initialisation steps did too). The focus now stays on the last part the dot reached until it arrives at the next one, so it moves straight from part to part (measured frame by frame: no un-faded frames in any step).
- **The colour key moved onto the diagram**: the "Power / Signals and data" key now sits in a small pill just above the tower, shown only while the walkthrough runs, instead of inside the steps pop-up. (The steps panel keeps its own copy only on a phone, where the diagram and its key are too small to read.)
- **The steps pop-up can be resized**: drag the grip in its bottom-right corner to change width and height together, or the right or bottom edge to change just one. It stops at a minimum size and at the stage's edge, keeps its top-left corner where it is, and its size is remembered for the next run (it works by touch too). A 1px drift after each drag or resize was also fixed.

### 5.24.0: A realistic monitor, calmer hover, draggable pop-up, flows along the wires

**Prompt** (2026-09-20, exact time not in the saved record):
> When any simulation is running stop highlighting on hovering over the elements. Use dragging option for the details' window. for the simulation, keep the screen black before starting. When monitor first get's the signal, show starting page as it does in real life. then at last the the welcome message. In step 4, doesn't the power go to output devices? If not then okay. for simulation from Mic/webcam to cpu to output should follow the lines as drawn with the i/o ports.

**Changes**
- **No hover highlighting while a simulation runs**: while the walkthrough or a webcam / mic flow is playing, hovering a part no longer highlights it or opens its hover card (the right-click card and clicking still work).
- **The monitor behaves like a real one during the walkthrough**: it goes black when the walkthrough starts, shows the firmware's start-up page (logo, "Press DEL to enter setup") when the first picture arrives in the hardware-initialisation step, the same page with a loading spinner while the OS boots, and fades to the welcome message when the desktop arrives at the end (also restored if the walkthrough is stopped).
- **The steps pop-up can be dragged** by its header (it stays inside the stage and where you put it until the next run).
- **Webcam and mic flows follow the dotted cables** to and from the I/O port (and move at a constant speed), like the walkthrough; the mic gained a dotted cable to the I/O port in the drawing so it has a line to follow (the game controller still has none, so its path is straight).
- **Output devices in the main-rails step**: they are not powered by the PC (the monitor, printer and most speakers have their own wall plugs), so no power dots go to them; the step text now says so. Only USB devices get power through the I/O ports.

### 5.23.0: Blue power, yellow signals, flowing current

**Prompt** (2026-09-20, exact time not in the saved record):
> for the power on flow, remove the top-left short description as another description apears in bottom left. Use blue coloured point for the power and data flow is shown with yellow. And can you add some current iffect animantion while the current passes. it's very simple now. [...] use the current tails be more transparent and less visible. try to follow the dotted lines for the wires when it travels to the I/Os. [...] The tailing effect should gradually fade away.

**Changes**
- **Top-left note removed** where the step text is already on screen (the side panel, or the pop-up). It is kept only on a phone, where the panel sits below the diagram and would otherwise be off-screen.
- **Colours mean something**: blue is power (standby power from the wall cord and the PSU cable, and the main rails), yellow is signals and data (PWR_SW#, PS_ON#, PWR_OK, firmware, boot and the signals to every device). A small key ("Power / Signals and data") sits under the steps heading in the panel and in the pop-up (moved onto the diagram in 5.25.0).
- **Current effect**: each dot leaves a glowing line behind it along its path, with small beads that keep flowing along it; the dots pulse; the always-on cords and cables glow with flowing beads too (the wall cord flows into the PSU). Reduced-motion users get the colours without the movement.
- **A fading comet tail**: the trail is thin and mostly transparent, bright at the dot and clear at its far end, and once a dot arrives its tail draws in and fades out over about a second instead of staying lit.
- **Dots follow the wires**: between the I/O port and a device that has a dotted cable in the drawing (monitor, webcam, speakers, keyboard, mouse, joystick, printer), the dot rides along that dotted cable instead of cutting straight across. If parts have been dragged (which hides the cables), all paths are straight.
- **Main rails now reach the USB devices**: the keyboard, mouse, webcam, mic, joystick and game controller get their 5 V through the I/O ports, alongside the board, CPU, RAM, chipset, BIOS, fans, graphics card and drives.

### 5.22.0: Feedback box

**Prompt** (2026-09-20, exact time not in the saved record):
> Recheck if any important step is missed or not. If it is okay then push it to the github. before that add a feedback button to the bottom right. it should open a message box. The message can be stored in the sheet that I have provided.

**Changes**
- **Feedback button and message box** (`js/feedback.js`, a shared file like `analytics.js`, copied unchanged into other projects): a small "Feedback" button at the bottom right (in the footer row on desktop, a floating pill on phones) opens a message box with a text area (1000 characters), a note not to include personal details, and Send / Cancel.
- **Stored in the existing Google Sheet, with no secret in the public code**: the message goes to the same Cloudflare Worker as the analytics, which adds the real secret and passes it to the Apps Script; a new "Feedback" tab (Timestamp, Project, Page, Device, Message) collects them, separate from the visit counts. Both backend files were updated (kept outside the repo, since the Worker file contains the private Apps Script URL): the Worker accepts a `feedback` event (trimmed, capped at 1000 characters, project checked, a hidden bot-trap field, request size limited) and answers a plain GET so the page can tell it supports feedback; the Apps Script writes the row and stores any message that starts with = + - or @ as plain text so it cannot run as a spreadsheet formula.
- **Nothing is lost or falsely confirmed**: the page asks the Worker once (when the box is first opened) whether it can store feedback; if not, the box says feedback isn't available and Send stays disabled. "Thank you" only appears when the Worker confirms. A failed send keeps the visitor's text, and there is a 20-second wait between messages.
- **Easier to notice**: the Feedback button is larger and filled with the accent colour, with a ring, a shadow (dark in light mode, a light glow in dark mode) and a short pulse when the page loads (skipped for reduced-motion); the footer is a little taller to hold it. The switch-on steps pop-up now has an accent border and header and the same light/dark shadow treatment, so it stands out from the diagram.
- **Walkthrough recheck** against how a PC really starts: the sequence holds up; two additions were made: the CPU is powered through the motherboard's voltage regulators (VRM), and the first picture on the monitor (the maker's logo, once the graphics card is ready) now appears in the hardware-initialisation step.

### 5.21.0: Power button switch-on walkthrough

**Prompt** (2026-09-20, exact time not in the saved record):
> Like the mic/camera (input) device the flow of data is shown, I want the same for switching the computer one. There is a power button on the top right of the tower. Make a flow how signal is passed. For the flow add short note on top about what is happening. [...] Add bios to the motherboard... add necessary components if need to showcase the flow. Show the steps one by one on the right description box when it is not in full-screen mode. Otherwise make a pop-up tab that shows the steps, new steps should come one by one after the old step but the steps remain. Add right button details part for the power button too like other. [...] rearrange the components of the motherboard to be spreaded evenly. Add pause, step button on the pop-up tab [...] for step one and two power is supplied to the motherboard always right? then avoid dot there [...] Flow should start from the power button. [...] when multiple components get the flow then show it with multiple dots [...] make the buttons small and take it beside the power-on steps text. Keep more space in the description. Try to reduce the steps if possible [...] Bring the pop-up tab near the tower a bit.

**Changes**
- **Power button is a real part**: new `power-button` node (an input device, with a page, hover card and a right-click card with a "Power on" button). Pressing it in the diagram (click, Enter or Space) plays the walkthrough; pressing it again stops it.
- **9 steps** (down from the 18 in the original list; related steps were merged and the text kept): standby power (AC, PSU, +5VSB, motherboard); the button press (PWR_SW#) reaching the power logic; PS_ON# to the PSU; the main power rails; PWR_OK and CPU reset release; CPU to UEFI; hardware initialisation and POST; boot device, bootloader and OS kernel; the OS running, drivers and the desktop.
- **Several dots at once where a signal reaches several parts**: the PSU's power fans out to the board, CPU, RAM, chipset, BIOS, fans, graphics card and drives (the last two along their own cables); the firmware's initialisation reaches RAM, GPU, drives and USB; and at the end the OS's signals fan out from the I/O port to the monitor, keyboard, mouse, webcam, mic, joystick, game controller, printer and speakers. Dots share the start of their path, so they look like one dot that splits. Dots move at a constant speed, so short hops along a cable aren't slow.
- **Standby power is a state, not a dot**: step 1 has no moving dot. The wall cord, the PSU-to-24-pin cable and the PWR_SW# wire are lit, because that power is always there. Pressing the button (step 2) drops the wire dark (LOW) and the button visibly presses in; it returns HIGH afterwards, and the main rails (the cables to the motherboard, graphics card and drives) light up from step 4. The moving dot starts at the power button.
- **Where the steps show**: a one-line note at the top of the diagram ("4/9 +12 V, +5 V and +3.3 V go out to every part") always; the full text of every step, added one by one and kept, in the details panel on the button's page; and in a pop-up when the panel isn't visible (full screen, or "Hide details"). The pop-up is placed just left of the tower (measured from the drawing, so it follows the layout and full screen) and leaves the tower uncovered. Leaving full screen moves the same steps back into the panel.
- **Small controls**: Power on / Stop, Back, Pause / Play and Step are small buttons on the same row as the "Power-on steps" heading in the panel (leaving the space for the text), and in the pop-up's header. Pause holds after the current step's animation (the note shows "paused"); Step and Back move one step and stay paused (Back also removes the later steps from the log); Step from rest starts a paused walkthrough.
- **New parts on the tower's motherboard**: BIOS chip (UEFI), chipset (standing in for the board's power-control logic), the 24-pin ATX connector (where PS_ON# and PWR_OK travel), the PWR_SW# wire from the button, and the wall plug on the power supply's cord. The board is laid out evenly (RAM, CPU and a BIOS-over-chipset column with equal gaps, on one centre line) with traces between them; the firmware chip reaches the CPU through the chipset. BIOS, Chipset and 24-pin are the existing parts, so clicking them opens the motherboard view with that part focused. The legend moved right to clear the plug, and the drawing is 1.2% wider so the tower's right edge and the button aren't clipped.
- Leaving the computer's diagram, or opening another part, ends a running walkthrough cleanly. On a phone the page doesn't scroll to follow the steps (they collect in the panel below); the top note carries the story.
- Webcam and mic flows behave as before (they also now stop cleanly if you navigate away mid-flow).

### 5.20.0: Basic visit analytics, without leaking a secret into a public repo

**Prompt** (2026-09-19, exact time not in the saved record):
> I want to attach a google sheet that will record who visits this website and how much time he spends. Also I want that sheet to track my other projects too... I need to push my modified code too. So I cannot share the secret keys or authentication details.

**Changes**
- `js/analytics.js` added: on page load it sends a `visit_start` beacon, then on tab-hide/page-unload sends `visit_end` with the session's duration in seconds, via `navigator.sendBeacon` (works reliably even as the page closes). Project identity comes from the `<script>` tag's `data-project` attribute, so this exact file can be copied unchanged into other projects — nothing in the script itself is project-specific.
- The data lands in a personal Google Sheet, one tab per project plus an auto-maintained Summary tab, via a Google Apps Script Web App bound to that Sheet.
- **The actual problem to solve**: a repo this public can't hold a real secret in its client-side JS — anyone can view-source it. Rather than embed the Sheet's write-access secret directly (which would've been visible to every visitor and searchable in this repo's history), a small Cloudflare Worker now sits in between: the page only ever knows the Worker's public URL and this project's name, and the Worker is the only place that holds the real secret (as an encrypted environment variable, injected server-side, never returned to the client).
- `build/template.html` gained one `<script>` tag (using the existing `{{ROOT}}` path-prefix pattern so it resolves correctly at every page depth) — confirmed on rebuild it resolves to `js/analytics.js` at the root and `../js/analytics.js` for nested `parts/*.html` pages.

### 5.19.0: The 5.18.0 fix didn't actually work — here's what did

**Prompt** (2026-09-18, exact time not in the saved record):
> The screen still flickers in mobile brower.

**Changes**
- Re-measured the 5.18.0 fix under the same throttled-CPU conditions instead of assuming it worked, and it hadn't: `requestAnimationFrame(settle)` and the pre-existing `requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.remove(...)))` that actually starts the crossfade were both queued in the same synchronous tick, so both landed in the *same* upcoming frame — the heavy setup work still blocked that frame's paint exactly as before, just one frame later than it used to. Same stall, moved, not shrunk.
- Fixed properly this time: the two chains are merged into one — `requestAnimationFrame(() => requestAnimationFrame(() => { svg.classList.remove(...); setTimeout(settle, 0); }))` — so the class removal (which starts the fade) gets to paint *before* `setTimeout(...,0)` lets the heavy setup work run, instead of racing it.
- That alone still didn't fully fix it: a second measurement pass found an equally large stall one level up, in `go()` — after `swapLayer()` returns, `go()` was still synchronously rebuilding the detail panel, breadcrumb trail and "in this view" strip in the very same tick, which turned out to be exactly as capable of blocking the crossfade's first frame as the thing 5.18.0 fixed. That block is now deferred behind the same rAF/rAF/setTimeout chain, only when an actual cross-scene fade is about to play (a plain in-scene update still runs it immediately, since there's no fade to protect there).
- Verified with fresh throttled-CPU measurements after each change (not just re-running the same test): the stall on Computer→CPU dropped from ~233ms to ~200ms, and a heavy-panel transition (Computer→motherboard) dropped to ~33ms — close to a single frame budget. One transition (CPU→ALU) is still sitting at ~166ms and didn't move at all across any of these fixes, which points to a different, not-yet-found cost specific to that scene pair (most likely inside its own scene-build step, which runs earlier and outside all three fixes above) — flagged for a follow-up look rather than declared fixed.
- Confirmed no regressions: normal-speed (unthrottled) devices still get a clean ~16–17ms frame cadence with zero stall, and rapid back-to-back navigation (clicking through three parts before any deferred work has even run) still lands on the correct final diagram, breadcrumb and panel content, with no stale-content flash.

### 5.18.0: The actual stall behind "it still flickers"

**Prompt** (2026-09-18, exact time not in the saved record):
> The screen still flickers in mobile brower.

**Changes**
- The 5.17.0 fix (competing scroll animation, compositing hints) was real, but a report that it "still flickers" meant there was more to find — and the previous verification pass had tested on a fast desktop CPU with just a phone-sized *viewport*, which doesn't reproduce a slow phone's actual CPU.
- **Re-tested with the CPU deliberately throttled** (Chrome DevTools Protocol, 6× slowdown) to approximate a real budget Android phone, sampling frame-by-frame. At normal speed every transition was a clean 16–17ms cadence with no stall at all — confirming the 5.17.0 fix was correct and the earlier "no issue found" result wasn't wrong, just measured under the wrong conditions. Under throttling, a very different, previously-invisible problem showed up: a single ~100–130ms stretch, right after the new diagram's SVG is inserted, where the main thread was still busy (building/wiring up the new scene) *before* the crossfade's very first animated frame — a real freeze, not a compositing glitch, and severe enough on an actually slow device to read exactly like a flicker.
- That setup work (the scene's own `init()`, drag-position restore, the "moved parts" toolbar) now runs one frame later instead of in the same synchronous block as inserting the new diagram — imperceptible on a fast device (it already finished within one frame there), but on a slow one it lets the browser paint the newly-inserted diagram and start the already-scheduled crossfade on schedule, instead of holding that first paint hostage until all of it finishes.
- Also hardened the GPU-compositing hints so they survive a zoom transition's own inline transform (which fully replaces, rather than merges with, the CSS transform that carried them), and changed a `vh`-based mobile stage height to prefer `dvh`, so the diagram no longer resizes if a phone's address bar shows or hides mid-navigation.

### 5.17.0: Finding the real cause of the mobile transition flicker

**Prompt** (2026-09-18, exact time not in the saved record):
> When the app is opened in mobile browsers, changing pages (entering the tree-CPU to ALU, ALU to Logic gates) flickers the screen. A smooth transition is needed. Make sure unnecessary calls, loads are avoid and smooth trasition is ensured

**Changes**
- This site never actually reloads the page for internal navigation — `go()` swaps an SVG/HTML layer in place and updates the URL with `pushState`, with a custom cross-fade/zoom CSS transition between the old and new diagram. That part was already working as intended.
- **Found the real cause of the flicker**: clicking a link inside the details panel (the "Inside it" list, on mobile — where the panel sits below the diagram) triggered the diagram's cross-fade AND a separate `stage.scrollIntoView({behavior:'smooth'})` page-scroll *at the same time* — two competing animations fighting for the same frames, which is what actually read as flicker on a mobile device. That scroll is now instant (`behavior:'auto'`); the diagram's own cross-fade still provides the sense of motion on its own.
- The transitioning layer now carries `will-change:opacity,transform` and `backface-visibility:hidden`, so mobile browsers promote it to its own compositor layer ahead of the transition instead of partway through it — the other common cause of a visible flash on weaker mobile GPUs.
- **Unnecessary calls**: `updateMeta()` (title, description, canonical, Open Graph, Twitter, JSON-LD) was re-running `document.querySelector` for seven separate elements on every single navigation, even though none of them are ever removed from the page. They're now looked up once and reused by reference.

### 5.16.0: The rotate-phone banner, removed

**Prompt** (2026-09-18, exact time not in the saved record):
> The rotating text is not looking good. It is hardly coded and cannot be removed from the mobile browser. Remove this note.

**Changes**
- The banner added in 5.15.0 didn't look right and, on an actual mobile browser, wasn't reliably dismissible — so it's removed entirely rather than patched: the markup, its CSS (including the spin animation), and its dismiss-wiring in `js/engine.js` are all gone. No visible or behavioural trace of it remains on any page.

### 5.15.0: Rotate your phone

**Prompt** (2026-09-18, exact time not in the saved record):
> Also for the mobile use only instruct to rotate the phone to use the app smoothly. Instruct this to the mobile browser too.

**Changes**
- Every diagram on this site is wide, so a phone held upright is a cramped way to use it. A small banner ("This works best in landscape — turn your phone sideways", with a rotating-phone icon) now appears on any narrow, touch (coarse-pointer) screen held in portrait — desktop, laptop, and anything already in landscape never see it at all, since that's a pure CSS media query (`max-width:980px`, `orientation:portrait`, `pointer:coarse`), not a device-name sniff.
- It's on every page (added once, in the shared template), works identically in a plain mobile browser tab and once installed as an app, and can be dismissed (✕) — dismissing only hides it for the rest of that browsing session, so it comes back next time rather than being silenced forever after the first tap.

### 5.14.0: The real logo, everywhere it should have been

**Prompt** (2026-09-18, exact time not in the saved record):
> then maintain the same logo. installing logo shows white ic. But everyther it should be Black IC on green background and a golden AS on top. Try to add gold effect on the AS. Push this directly to github

**Changes**
- **Found why the installed icon looked different from the site's own logo**: the header logo (and `favicon.svg`) had already been updated to the current black-chip-on-green design a while back, but the actual icon *files* — `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `maskable-512x512.png` — were never regenerated after that change, and were still the old design (a white/off-white chip). Every one of them is now rendered fresh from the current mark, including a maskable variant with the extra safe-zone padding Android's adaptive-icon mask needs.
- **The "AS" now has a real gold gradient** (light gold at the top fading to a deeper amber at the bottom, with a thin bronze outline for definition at small sizes) instead of a single flat gold fill — applied everywhere the mark appears: the page header, `favicon.svg`, and all the regenerated icon files.
- Pushed directly to the public repo per request.

### 5.13.0: The dot finds its row again, even though rows can now scroll

**Prompt** (2026-09-18, exact time not in the saved record):
> the data is not taken to the exact memory location (row) to the segments. But it used to do it correctly. Please adjust the positions.

**Changes**
- When the CS/DS/SS/ES boxes became scrollable HTML lists (5.11.0), a row no longer has one fixed position the way it did when the boxes were static SVG — so the animated dot was changed to aim at a generic point in the box instead of the specific row, which was a real regression from how it used to land exactly on the byte or instruction involved.
- Each step that touches a specific row now carries which one (which instruction, for CS, or which byte offset, for DS/SS/ES) and which end of its path that row is. Right before the dot sets off, that row is scrolled into view and its real, current on-screen position is read back and spliced onto the path — so the dot still finds the exact row, even though the row's position can no longer be worked out in advance.

### 5.12.0: One consistent gap around and between the four boxes

**Prompt** (2026-09-18, exact time not in the saved record):
> for the CS, DS, SS, ES, keep side space similar. the CS, DS are too left that is so near the outer box. But there is a gap between CS, SS. Maintain equal distance from top, left, bottom, left.

**Changes**
- The RAM panel's left/right margins (14px), top/bottom margins (30px/20px), and the gap between the two box columns (44px) were four different numbers, which read as CS and DS sitting jammed against the panel's edge while a noticeably bigger gap opened up between the columns. All of that is now one constant (24), used for every margin and every gap alike.

### 5.11.0: The popup is gone, the boxes scroll on their own, and a real duplicate-dot bug

**Prompts** (2026-09-18, exact times not in the saved record):
> Remove the pop-up showing option for all the memory data in CS, SS, DS, ES in pop-up with much larger text. if more than 6 rows apears, then keep a scrolling option inside the present sectin. Remove the button style on top of each segment.
>
> sometimes, flow is having bug (like in stack push pop problem) while poping, the data coming to BX has two flow (repeat)
>
> Make all the segment colour yellow (same). hovering over the components should create box shadow to highlight (dark shadow in light mode, light shadow in dark mode) that part a bit.
>
> dark shadow in light mode, light shadow in dark mode. Maintain this theme to every components of this website (all pages)

**Changes**
- **The click-a-segment popup is gone entirely** — no more `.segreg` click on the chip's segment registers, no more button header on each RAM-panel box. In its place, each of the four boxes is now a genuinely scrollable HTML list, showing every row the currently-loaded program has actually touched (not a fixed 6-row window with a "…" and a fake top-of-segment row — that whole device is gone, because it no longer needs to exist). Past 6 rows, the box scrolls on its own, the same way the flow list on the left already did. Text throughout is bigger.
- **Found the real cause of "the data reaching BX has two flows."** A plain register load from memory — `POP BX`, or `MOV BX,[mem]` — already animates its own dot all the way into the destination register as part of the read itself. But the write-back step that follows was *also* animating a second, separate dot to that same register, because POP changes both the destination register and SP, and the destination register's own delivery wasn't being recognised as already handled. The write-back step now skips whichever register the read step itself already delivered.
- **All four segment boxes now share one colour** (the same amber/yellow used for a highlighted value elsewhere), instead of a different colour per segment.
- **Buttons across the whole site (not just this page) now cast a shadow on hover** — `.btn-s`, the shared button style used everywhere a scene draws its own controls, not just here.
- Since rows can now scroll to anywhere in a long list, a memory access's animated dot no longer aims at one specific row's exact pixel position (which no longer has a fixed one) — it aims at the box itself, and the specific row is found afterwards by highlighting it and scrolling it into view.
- A verification pass caught one CSS bug from the rewrite: DS's row (address/value/name, three columns) shares a class with SS/ES's row (address/value, two columns), and the two-column rule meant only for the narrower SS/ES boxes was also collapsing DS's name column onto its own overlapping line. Scoped that rule to SS/ES specifically.

### 5.10.0: Two real "updates before the dot arrives" bugs, found by reading buildStory end to end

**Prompts** (2026-09-18, exact times not in the saved record):
> The values in the memory/registers should update when the data carrying dot reaches the destination. There are inconsistancy. Find them everywhere and fix it. Give a deep look to each code.

**Changes**
- **A store's destination byte was revealing its new value two steps early.** A memory write plays out as three steps — the address going out, the control bus asserting a write, and finally the data itself crossing the data bus into RAM — but the first two were already showing the *post-write* byte the instant their own dot (which only carries an address or a control signal, not the data) arrived. Every store now carries a snapshot with just the bytes about to be written held back at their old value; everything else that instruction already changed (a register write-back, flags) still shows correctly throughout, since those aren't what's being held back.
- **An instruction that changes two registers in one move revealed both of them on a single step.** `MUL BX` leaves its product in DX and AX together, and `XCHG` swaps two outright — both used to get one "write back" step whose dot only ever travelled to the first register, while the second's new value appeared anyway with nothing having visibly carried it there. Each changed register now gets its own step and its own dot, in turn.
- **The most far-reaching one, caught by a verification pass on the first two fixes**: the "ALU · execute" step itself revealed the destination register (and any memory it wrote to) immediately — one step before the write-back/store steps whose dots are the ones that actually deliver those values — even though the ALU-execute step's own dot only travels to the "Result" display box. This affected *every* arithmetic instruction, not just the two special cases above. A single `withheld()` helper now threads through the ALU-execute, write-back and store steps, each revealing a little more of the instruction's real effect than the last, while flags (which the ALU-execute step's dot genuinely does deliver) still update at that same step.

### 5.9.0: Bigger type, a fitted popup, and one close button everywhere

**Prompts** (2026-09-18, exact times not in the saved record):
> Make the fonts a bit bigger where is possible. For SS and ES take label a bit left (increase the width a bit) so that the label doesn't cross the box.
>
> In pop up memory, only show the memory locations of that particular section (increase the font too)
>
> Some tabs has cross sign, some has cross text. Make them consistent to all places (cross-sign)

**Changes**
- **Font sizes increased** across the chip diagram's labels, register/segment values, assembly/machine-code text and titles.
- **SS and ES widened** (230→300) rather than shortening their labels again — this restores the fuller "Stack segment · SS = …h" / "Extra segment · ES = …h" wording (shortened in the previous version to fix an overflow) now that the box is wide enough to hold it.
- **The segment memory popup no longer dumps the whole 64 KB.** It now works out which part of that segment the *currently loaded program* actually reads, writes, or declares — CS from its own instructions, DS from declared bytes plus anything touched, SS/ES from whatever offsets ever showed up in a PUSH/POP/string-instruction step across the whole run — and shows only that (with a little padding for context), instead of thousands of mostly-empty lines. Its font size was also increased.
- **Every popup in this file now closes with the same "×" icon** the rest of the site already used elsewhere (the details card, the overview dialog) — the five here (example picker, opcode reference, write-your-own, segments-and-memory, and the new per-segment memory view) previously all said "Close" in text instead.

### 5.8.0: Four more examples, all cross-checked, and a button on every segment

**Prompts** (2026-09-18, exact times not in the saved record):
> Add more example codes in the example set. Cross-verify all of them. Did you implement pop-up for every segement? add a button style on the top of each segment.

**Changes**
- **Four new example programs**, on top of the original eight: a stack frame built with BP (`MOV BP, SP` then `[BP]`, the addressing mode real compilers use for local variables), a string copy done with the actual `MOVSB` instruction rather than a hand-written loop, a shift/rotate example (`SHR` then `ROL`, showing the difference between a bit that's lost and one that's kept), and a `CALL`/`RET` subroutine (which pushes and pops the return address the same way `PUSH`/`POP` do, just automatically).
- **Added `build/test-8086-examples.mjs`**, a standalone check (like the existing `build/test-8086.mjs`, but for the example picker specifically) that assembles and runs every one of the 12 examples and checks its final register/memory state against hand-worked-out expected values. All 12 pass. Building it caught two mistakes in my own first-guess expected values (not simulator bugs) before they could be mistaken for real ones.
- **Confirmed the "click a segment to see all of it" feature already covered CS, DS, SS and ES** — only IP was ever excluded, since it isn't a memory segment.
- **Added a second way to reach that same popup**: a small button now sits right on top of each segment's own box in the RAM panel, colour-matched to that box's border, so it can be opened from wherever its data already is instead of only from the chip's segment-register list.
- The SS and ES buttons are narrower than CS and DS (230px vs 460px), and their full label ("Stack segment · SS = 0200h") ran past the button's own edge there. Shortened to "Stack · SS = 0200h" / "Extra · ES = 0100h" for those two only.

### 5.7.0: The stack window stops resetting itself, and every byte is now one click away

**Prompts** (2026-09-18, exact times not in the saved record):
> the stack (SS) is updated to show position (02000) but the data is saved at 00FE. So, the data is not shown. So, keep the memory location fixed to 020FE to show the stored data for the specific program.
>
> Add clickable option over the segments. Clicking the segements should pop-up the whole memory section of that section in a pop-up window. so, anyone can see all the memory values of that segement.

**Changes**
- **Found the real bug behind this**: a PUSH correctly scrolled the stack box down to SP for the one step where the write happened, but every *other* step's window defaulted back to 0 regardless of what the box was already showing — so one step later, the pushed byte scrolled straight back out of view even though it was still sitting there in memory. Each box's window is now sticky: it carries forward from the last step that actually scrolled it, and only moves again when a later access needs it to.
- **CS, DS, SS and ES are now clickable** (in the chip's own "Segment registers" box — IP is left alone, since it isn't a memory segment). Clicking one opens a full hex dump of that segment's entire 64 KB, all 4096 lines built as a single block of text rather than one element per byte, so it opens and scrolls without any per-byte DOM overhead. CS reads live (its bytes never change once loaded), DS/SS/ES read from the currently-displayed step's own snapshot, same as the small windows in the RAM panel.

### 5.6.0: Which way the stack really goes, more room between the buses, a slider

**Prompts** (2026-09-18, exact times not in the saved record):
> Cross-check the stack push pop example. is it okay with the memory address? does it push pop from below (higher memory address this case)? If so, then maintain it carefully and mention about the this in the description. Maintain SP, BP correctly.
>
> Increse the gap between the buses those are vertically present in between the CPU chip and the RAM.
>
> for slow option, slow down the the process more. and instead of button add slider.

**Changes**
- **Checked the stack mechanics directly against the simulator's own PUSH/POP code** (`cpu.push`/`cpu.pop` in `js/sim/i8086.js`) and the assembler's addressing rule (a `[BP+…]` operand already defaults to the SS segment, exactly like real hardware, unless it names another segment explicitly) — both were already correct: SP starts at 0100h and PUSH moves it down (to a lower address) before writing; POP reads first, then moves it back up. The gap wasn't in the mechanics, it was in the wording: "the stack grows downwards" doesn't say which way "down" is in address terms. The PUSH step, the POP step, the "Use the stack" example blurb, and the "Segments & memory" reference all now say explicitly that the stack fills toward *lower* addresses from a high starting point.
- **The three bus lines were spaced 20 units apart** (24 once the chip's own 1.18× scale was applied) — now 35 units (41 scaled), a clearer gap between Address/Data/Control. As a side effect this also fixes their invisible hover/click hit-areas, which at the old spacing slightly overlapped each other.
- **The four fixed speed presets (Instant/Slow/Normal/Fast) are now one continuous slider** (0 = instant, 100 = slowest), with a word underneath it (Fast/Normal/Slow/Slowest) so it still reads at a glance. The slowest setting is now meaningfully slower than the old fixed "Slow" preset was (up from 1500ms per step to roughly 3400ms at the top of the slider).

### 5.5.0: The stack box finally shows a PUSH — the real bug, not the symptom

**Prompts** (2026-09-18, exact times not in the saved record):
> The values in the stack is not updated properly. Adjust All the segment/ memory/ register values for the given examples properly. Cross-check every flow.
>
> Lower the internal data bus line (take it under the control unit). Adjust the 'Internal data bus' remain above it (adjust accordingly so that no overlap happens).
>
> Every register/memory value should update after the dot(data) reaches the position. Values are updated instantly.

**Changes**
- **Found the actual reason the stack box never updated.** Every segment's per-step snapshot only ever captured its first 64 bytes (offsets 0–63) — fine for CS (a program's instructions start at offset 0) and fine for DS (declared data usually does too), but the stack starts at SP = 0100h and grows *downward* from there, nowhere near offset 0. No amount of the box's own row-scrolling could ever reach a byte that was never captured in the first place. Every segment now snapshots its *entire* 64 KB per step (a real, independent copy, not a live view), so the stack box can now show a PUSH or POP wherever SP actually is.
- **Segment values, base addresses, and "top of segment" bytes were being read from the CPU's live, already-finished state instead of that step's own snapshot.** Since the whole run is planned to completion before any of it is shown, "live" state is always the *end* of the program — this didn't visibly matter for the current examples (none of them change a segment register mid-run) but was still the wrong source, and would have shown wrong values the moment an example did change one. Every one of these now reads from the step's own snapshot, falling back to live state only when there's no story yet at all.
- **Fixed a real coordinate bug from the chip-enlarging pass**: the internal data bus line's y-position had the x-scale helper applied to it by mistake, leaving it in the wrong place relative to the control unit. It's now derived directly from the control unit's own bottom edge plus a fixed margin — genuinely "under the control unit," and it can't drift back out of place if the control unit or the chip's scale changes again — with its label repositioned to sit just above it.
- **The three coloured bus lines ran almost all the way down to their own same-coloured legend**, close enough (about 39px) to read as running straight into it. They now stop with a bigger, fixed margin above wherever the legend is, instead of at a fixed length of their own.

### 5.4.0: A bigger chip, a matched CS/DS, and a legend that stays in its lane

**Prompts** (2026-09-18, exact times not in the saved record):
> the width of the DS should be similar as CS. Increase the gaps between the columns in the DS. Widen the CS a bit so the machine codes are shown properly. Enlarge the middle CPU (both height and width).
>
> Ensure the Address bus, control bus labels are not overlapped. Equidistance the middle three vertical lines with the Inside the chip and outside of the chip (RAM).

**Changes**
- **The chip diagram is 18% bigger**, top-left corner held in place. Every one of its internal coordinates — BIU/EU bands, the address adder, segment registers, instruction queue, register file, ALU, flags, output box, and every point the animated dot's wires pass through — is now computed from a single `cx()`/`cy()`/`sc()` scale helper instead of being a hand-picked pixel number, so the wiring and the diagram it lands on scale together. (Previously these were ~40 independent literals; scaling "by hand" would have meant retuning each one and risking the dot drifting off its target.)
- **DS is now the same width as CS** (460, both), instead of noticeably narrower, and its address/value/name columns are spaced much further apart.
- **CS is also wider**, so the machine-code column shows more bytes before truncating (4 bytes + "…" instead of 3).
- **The bus-line legend ("Address bus"/"Data bus"/"Control bus") no longer runs into the RAM panel.** It used to be left-aligned starting right after a small tick mark, so a long name like "Control bus" could reach past the RAM panel's left edge depending on exactly how tight that gap was tuned. It's now right-aligned to a fixed stop just short of the panel, so this can't recur regardless of future gap or scale changes.
- The gap between the chip and the RAM panel is re-derived from the chip's own (now bigger) right edge, keeping the two things equally spaced from each other on both sides rather than one fixed number that assumed the old, smaller chip.

### 5.3.0: Fixing the fit — label containment, equal heights, tighter gaps

**Prompts** (2026-09-18, exact times not in the saved record):
> The UI is not fixed properly for the four segments. Maintain similar height for the segments as all have 6 rows with continuety and last row (if any example has more than 6 rows then make all the segments similar to that. Maintain gaps inside the segments for address, data, and others (columnwise gap) the labels for the segments (CS, SS) going out of the RAM box.
>
> You can shorten the description box (bottom-right) height to match with the left tabs lower point or enlarge the left tabs.
>
> Reduce gaps with the left program flow and middle. also reduce gap with middle CPU with RAM and Description box.

**Changes**
- **The CS/SS labels really were spilling above the RAM panel's own background.** CS and DS's row height (28px) didn't match SS and ES's (26px), and the label position above a box wasn't accounted for when the panel's own top edge was placed — so the label could sit right at or above the panel's border. All four boxes now share one row height, and the whole vertical layout (label → header → rows → next box's label, and the panel's own top margin) is computed from a small set of named gaps (`TOP_PAD`, `LBL_OFF`, `BOX_GAP`) instead of scattered hand-picked numbers, so the label is always guaranteed room inside the panel.
- **DS's name column was right-aligned to the box edge**, so its left edge (and so its gap from the value column) drifted with every name's length. It's now left-aligned at a fixed x, truncated to fit, so the column reads as an actual column.
- **The description box was sized by guesswork** (260px, then 312px) rather than by what it actually draws (a title, up to 6 wrapped description lines, a rule, up to 3 wrapped formula lines) — 260px would have clipped a full three-line formula. It's now sized to that content exactly.
- **The left column (examples, flow list, buttons) was noticeably shorter than the RAM+description column beside it.** Rather than shrink the description box and risk clipping its text again, the left column was widened (310→350px, closing most of the gap to the chip in the same move) and stretched via the flow list's own height so its last button now lands level with the description box's bottom.
- The gap between the chip and the RAM panel was tightened by moving the RAM column left; the chip's own internal wiring wasn't touched, so nothing inside it needed re-deriving.

### 5.2.0: Four boxed segment tables, laid out for pointing, not spreading

**Prompts** (2026-09-18, exact times not in the saved record):
> Add four block (boxed shape) inside the ram for four segments. Follow the dots to exact memory location when need. keep the segement name outside top of the box with initial memory address. Reduce the width of the CS as much as possible untill the texts are not overlapped.
>
> Continue with the following changes: keep the CS and DS at left. It will be easier to point then. Name the variables beside the DS blocks, and remove unnessary memory row. Keep starting 5/6 rows then 3 vertical dots (to represent continiuty) then the last memory address of the section.

**Changes**
- The single 2x2 grid from 5.1.0 is replaced with **four bordered boxes**, each in its own accent colour: CS and DS stacked at the RAM panel's left edge (sharing one x, so a data access and a code fetch both land at the same entry point into the panel — easier to follow than two separate columns), SS and ES stacked in a second column to their right.
- Each box now shows a **fixed, short shape** instead of a long scroll: 6 live rows (still the same scrolling window as before, so PUSH/POP/CALL/RET/MOVS/STOS still land exactly where the access happened), a static "…" row, and a final row pinned to that segment's real last byte (base × 10h + FFFFh) — so every box stays compact regardless of how far the touched offset is from the start, while still showing where the segment actually ends.
- The segment name and its current base address sit **above** each box, outside it, rather than inside as a header line.
- **DS's row table gained back a name column**, showing the label of any declared byte at that address (e.g. `msg`, `result`) beside its value.
- CS's box is narrower: assembly text truncates to 16 characters and the machine-code column to 3 bytes plus "…" for longer encodings, freeing width that a full 24-character/6-byte worst case would have needed.
- **Every dot path that reads or writes memory now finishes at the box it actually landed in.** Previously a data access always finished at the RAM panel's outer edge, which only lined up with whichever box happened to sit there — once SS and ES moved to their own column in 5.1.0, a stack or string access would have finished short of its real box. Path helpers (`pAddr`, `pCtrl`, `pData2EU`, `pData2Reg`, `pDataOut`) now take the target box's x explicitly.

### 5.1.0: The 8086's register flow fixed, and a real segment/memory map

**Prompts** (2026-09-18, exact times not in the saved record):
> I think the loading (dot flow) of AX, BX registers is not correct. Suppose, if I code MOV AX, 05h, then the dot should follow towards AX to load.
>
> Try to add the memory structure that I have given, also the registers along with the different segements.
>
> Recheck everything, flow, IP, Instruction registers. and rearrange components for better visibility.
>
> Try to show both SS, ES as CS, DS is shown. You can create vertical columns for them. Shrink the CS, DS a little and add the new column for SS, ES. […] 1, 2 can given to CS, DS with more vertical Space and 3, 4 to SS, ES for less vertical space. The 2, 4 may also have less horizontal space depending on the data. As machine code is written on the CS, it takes more space. You can remove the details tab for this I8086 and utilize the whole space.

**Changes**
- **Register write-back/read paths always pointed at AX's row.** `MOV BX, 5h` (and every instruction naming any register other than AX) animated the dot into AX's row in the register file, not the register that actually changed; a plain (non-ALU) write-back also reused the ALU's own outbound path instead of a real inbound one. Fixed with a `regRowY(r)` lookup and register-parameterized path functions, so the dot always lands on the true destination — verified for both an AX case and a BX case.
- **Reads and writes were always attributed to DS**, even when the real access was through SS (PUSH/POP/CALL/RET) or ES (MOVS/STOS/a segment-override operand). This meant a POP's memory read was silently skipped from the flow entirely whenever DS and SS didn't share the same base, and a PUSH's write was only ever shown by the "stack traffic" fallback, by accident of which branch it happened to fall into — not because the segment was identified correctly. Now each access is attributed to its real segment (an explicit override wins, then stack instructions → SS, string destinations → ES, else DS), and every one of the three segment windows scrolls and highlights independently.
- **The RAM panel is now a real 2x2 grid**, not just CS and DS stacked with SS/ES mentioned in passing: CS (top-left, wide, machine code needs the room) and DS (top-right, narrower) share the taller row band; SS (bottom-left) and ES (bottom-right) share a shorter one below. Each of the four now has its own live 64-byte address/value window (`dmem`/`smem`/`emem` in the per-step snapshot), so stepping through `PUSH AX` / `POP BX` now visibly scrolls the stack table to the right address near SP, and a string instruction would do the same for ES around DI.
- Added a **"Segments & memory" overlay** (next to "Instruction set" and "Write your own"): the CS/DS/SS/ES ↔ offset-register ↔ purpose reference table, plus a to-scale bar showing where this program's four segments currently sit across the 1 MB address space (00000h–FFFFFh) — drawn from the program's live CS/DS/SS/ES values, not a fixed illustration, so it also shows when segments overlap.
- The 8086 page already asks for the details panel to fold away via the existing `requestWide(true)` mechanism, so no separate change was needed there to make room for the wider RAM panel.

---

### 5.0.0: v5 — better mobile interactivity, and two 8086 fixes

**Prompts** (2026-09-18, exact times not in the saved record):
> Adjust every components for the better mobile view and interactivity.
>
> for the i8086, can you narrow the vertical bus line section and add SS, ES along with CS, DS?
>
> This might be a big change. So create v5 to maintain version.

**Changes**
- New version folder, copied from v4, since this batch (a mobile pass plus an 8086 change) was flagged as a bigger change than a normal in-place update.
- **Touch devices could not reach the right-click details card at all** — a touchscreen has no separate hover or right-click gesture — so a real gap in mobile interactivity, not previously called out in this log, is now fixed: pressing and holding a part (about half a second) opens the same concise-card-with-buttons a right-click does on a mouse; a normal short tap still opens the part as before. Verified this doesn't fire on an ordinary tap, and doesn't conflict with dragging a part.
- Checked the whole-computer page, the 8086 page, SSD and the motherboard at a phone width: the existing responsive layout (stage/panel stacking, the "Zoom diagram" magnifier, and the touch-target padding already applied to every control) already held up well; no further layout changes were needed there.
- On the 8086 page, the three vertical bus lines are now drawn closer together (the wires already reference this spacing symbolically, so nothing else needed to move).
- The RAM panel now also shows **"Stack segment · SS = …"** and **"Extra segment · ES = …"**, next to the existing Code and Data segment displays — the segment register box itself already listed all five registers (CS, DS, SS, ES, IP), but RAM's own header text only ever mentioned CS and DS.

**On keeping this file up to date.** Asked directly whether this log gets updated every time a change is made: honestly, no — it fell behind for a long stretch (see the note that used to sit here about 4.10.0–4.15.0, now folded into their own entries above). From this version on, every change is written up here as it's delivered, not batched up and reconstructed afterward.

---

### 4.15.0: Motherboard gets real parts, and the tower is reordered

**Prompts** (2026-09-18, exact times not in the saved record):
> Can you take the RAM to the left of the CPU. then it will be easier for showing the flow. Also change the structure inside motherboard.html. it will be more appropriate as the fan also remain close to the CPU.
>
> Re-write the power supply cabbles, take power supply to the specific components. Like motherboard need, GPU needs, Storage needs.
>
> Take the PCIe Slots a bit lower in the motherboard.html so that is should not overlap with the RAM Slots text
>
> change the bluish purple color of the wires, take the ram a bit right and also the cpu on the mother board on the home page motherboard. in the motherboard.html, add details for the ports. Add more connecting lines on the motherboard to look it more cool (technological)

**Changes**
- On the whole-computer page, RAM now sits between the I/O port and the CPU (previously to its right), with the cooling fan moved beside the CPU and then out to fill the case's own empty right-hand gap.
- `motherboard.html` reordered to match (RAM between VRM and the CPU socket), and gained four components that were previously either missing or just decoration: the **24-pin ATX connector**, the **SATA ports**, a new **CMOS battery** (split out from what used to be a combined "BIOS/UEFI" label), and a new **fan header** — each now a real, described part. The **Rear I/O panel** was also turned from decoration into a described part.
- The power supply's cables were redrawn as three separate wires, each ending at the part that actually needs it (motherboard, GPU, storage) instead of two generic curves; the motherboard's own cable was rerouted twice more after review, first to avoid crossing over RAM/CPU/cooling, then to land at the board's bottom-right corner instead of cutting across the middle.
- PCIe slots moved down slightly so its label stops touching "RAM slots".
- The wire colour changed from a bluish purple to a dark charcoal-green.
- More decorative copper traces and via-dots added across `motherboard.html`'s open background areas for a busier, more "technological" PCB look.

---

### 4.14.0: A bug sweep across everything built so far

**Prompt** (2026-09-18, exact time not in the saved record):
> Clicking the ic-chip in hide details mode, doesn't show the inside button. Fix this. Also the inside pin diagram has tangled connection lines. Make them simple, un-overlapped. […] Again some components like (bus, clock) doesn't have anything inside but it shows the button. Re-check every componets that has the clicable inside button and remove the inside button if the components doesn't have.

**Changes**
- The "Inside" button (right-click card) was gated on whether a part had tree children, which is the wrong test — a part like Clock or Bus interface has a real chip as a "child" but no diagram of its own, so the button did nothing. It's now gated on `n.scene` (does this part have its own diagram at all), which correctly covers every real IC chip too.
- Found and fixed while testing that: pressing Escape to close a pinned details card was *also* silently navigating up a level, because a second, older Escape handler didn't know about the new pinned-card state.
- The 74151's gate-level "inside the chip" view had its select-line trunks decluttered: they're spaced further apart, and each one now only runs as high as the topmost row that actually taps it, instead of every trunk spanning the full height regardless of use.
- Storage sub-parts (Actuator arm, Platter, NAND flash, etc.) were labelled "Level 4: Digital logic", which is accurate for a logic gate but not for a mechanical or electronic part. They now carry their own level name, "Internal components".

---

### 4.13.0: Webcam and mic become interactive

**Prompts** (2026-09-18, exact times not in the saved record):
> For more interactivity, one can use the webcam and the mic. right clicking the webcam should add a new button test that will ask the brower to allow camera permission and if given it should pop-up a window that can capture a photo […] Then the pop up tab should be closed and a flow from the webcam to cpu/gpu should be shown slowly, then from the gpu to the monitor. […] the photo should not be saved anywhere. Maintain enough security for the camera and mic permissions. do the same for mic for audio recording.
>
> Camera should mirror the image. The image should be open in a tab like structure inside the monitor. For mic remove the play back button […] While moving the dots for the flow, take the dot exactly on the cpu/gpu and send back to the output. follow the path from input devices (webcam/mic) to i/o ports, i/o ports to cpu/gpu, cpu/gpu to i/o ports, i/o ports to output devices […] The focus should be shifted to specific components.
>
> The dot is not positioned to CPU properly. […] If any components are moved, then prefix the positions automatically before sending data from input to output. […] Remove the photo ayan.png as it is not rendered properly.
>
> the flow doesn't go from i/o to cpu directly right? it should go to the ram first, then cpu, then ram to i/o.

**Changes**
- Right-clicking the webcam or mic now offers a **Try the camera** / **Try the microphone** button, which requests permission, shows a live preview, and lets you capture a photo or record a short clip — every track is stopped the instant capture finishes, and nothing captured is ever written to storage, uploaded, or kept past the few seconds it takes to show it.
- The result travels as a glowing dot along the real path — device → I/O port → RAM → CPU → RAM → I/O port → the screen or speakers — pausing briefly at the CPU, with the part it is currently at lit up (not the destination the whole time, which was the first version's bug).
- The photo is mirrored (matching the live preview) and opens as a third browser-style tab inside the monitor, matching the two already there, then closes on its own after a few seconds.
- Every waypoint's position is now read live from the diagram's actual geometry (`getBBox` + a corrected relative transform matrix) rather than hand-picked coordinates, so the flow still lands exactly on a part even after it's been dragged elsewhere — this also fixed the dot not landing exactly on the CPU.
- The developer's own photo turned out not to render reliably, so the avatar tab reverted to the simpler "AS" initials badge, and the unused image file was removed.

---

### 4.12.0: Single click opens a part again

**Prompts** (2026-09-18, exact times not in the saved record):
> You miss understand the single click details. When single click is done, open the right sidebar details.
>
> When the right side pannel is hidden, only then single clicking on any components should open the details.

**Changes**
- Earlier the same day, single click had been changed to only *select* a part (ring + dim, no navigation), based on a misreading of an earlier request. That's reverted: a single click opens a part exactly as it always has, updating the right-hand details panel.
- Right-click keeps the concise-card-with-action-buttons behaviour from 4.6.0, for glancing at a part without leaving the current diagram.
- New: with the details panel hidden (nowhere for a normal click to show anything), a single click now opens that same right-click card instead of navigating, since a full navigation would have nothing to update.

---

### 4.11.0: SSD and hard drive get a real internal layer

**Prompt** (2026-09-18, exact time not in the saved record):
> Explain the enternal structure of SSD, Harddisk with another layer. Describe every components.

**Changes**
- The SSD gained its own diagram and four new described parts: the **M.2 connector**, the **SSD controller**, the **DRAM cache**, and **NAND flash memory**.
- The hard drive gained its own diagram and five new described parts: the **platter**, the **read/write head**, the **actuator arm**, the **spindle motor**, and the **controller board**.
- Both drives previously only appeared as a single highlighted box inside the storage overview; each now has its own dedicated, clickable diagram with all of the above as real hot regions.

---

### 4.10.0: Shadows, wire colour and the logo, cleaned up

**Prompt** (2026-09-18, exact time not in the saved record):
> you have added some shades on the cards (whole desktop setup, details at bottom right). It looks unprofessional. Remove all thes type of shades. You can only use shadows under the components while highlighted.

**Changes**
- The always-on `box-shadow` on the stage (the whole diagram area) and on the details panel was removed. Shadows now only ever appear as part of an interactive, highlighted state (like a part glowing on hover), never as a static resting effect on a big container.

---

### 4.9.0: Site icons redrawn for the new logo

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet):
  > Change the logos for android chrome, apple touch etc.

**Changes**

`favicon-16x16.png`, `favicon-32x32.png`, `android-chrome-192x192.png` and
`android-chrome-512x512.png` were still the old orange-dot chip logo, left
over from before the "AS" redesign in 4.4.0 — only `favicon.svg` had been
updated. All of the icon files were regenerated from the current logo:

- the four files above, direct renders of the rounded chip logo;
- `apple-touch-icon.png` (180 px), a full-bleed square with no rounded
  corners (iOS applies its own mask), matching the file it replaced;
- `maskable-512x512.png`, full-bleed background with the chip icon scaled to
  62% and centred, so it survives Android's circular or squircle mask;
- `favicon.ico`, rebuilt as a proper multi-resolution icon (16, 32 and 48 px)
  packed from the new PNGs.

The build's SHA1 cache-busting hash (added in 4.1.0) picked up the new file
bytes automatically on the next `node build/build.mjs`, so browsers fetch
the new icons instead of a cached copy of the old ones.

---

### 4.8.0: Footer emphasis

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet):
  > highlight copyright, name and portfolio link

**Changes**

In the page footer added in 4.7.0, the copyright mark and year, the name
"Ayan Sarkar", and the portfolio link are now bold and stand out from the
muted job title and affiliation text around them; the link additionally uses
the section accent colour. Checked in both light and dark themes.

---

### 4.7.0: A copyright footer on every page

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet):
  > add a copyright style developer info at the foot of the webpage.

**Changes**

The developer credit until now only appeared inside the Overview dialog. A
slim footer bar was added to the bottom of every page: "© {year} Ayan
Sarkar, Lecturer, CSE, Green University of Bangladesh · [portfolio link]".
The app's layout (`.app`) is a fixed-height grid filling the viewport, so
the footer was added as a fourth grid row (`auto`) rather than an overlay,
which shrinks the diagram/panel area by the footer's height instead of
covering anything. The year is written in at build time
(`new Date().getFullYear()` in `build/build.mjs`, a new `{{YEAR}}`
placeholder). Checked at desktop and phone widths, where the line wraps
without breaking the layout.

---

### 4.6.0: Precise details on hover, full details on right-click

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet):
  > take the left tabs a bit right for a compact view (not very much)
  >
  > For hovering, add precise details. For right button click show full details.
  >
  > Where is the developers information?
  > Ayan Sarkar, Lecturer, CSE, Green Univerisity of Bangladesh. Portfolio - ayan-1829.github.io/portfolio

**Changes**

- The details popover introduced in 4.5.0 showed the same full content for
  both triggers. It now gives two levels: **hovering** for 1.5 seconds shows
  a short card (the part's name and what it does, with a "Right-click for
  full details" hint) that closes as soon as the pointer leaves; **right-click**
  pins open the full card (what it is, what it does and why it matters) until
  it is closed, clicked outside, or dismissed with Escape.
- The "Simplified educational model" badge, which still crowded the
  full-screen button after 4.5.0's fix, was moved to sit to its left on the
  same row instead of below it.
- The developer credit line, added in 4.5.0 as "Built by Ayan Sarkar", now
  reads "Ayan Sarkar, Lecturer, CSE, Green University of Bangladesh" with the
  portfolio link, in the Overview dialog's footer.

---

### 4.5.0: Details in full screen, and the badge/button overlap

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet):
  > the simplified educational model is overlapped with the full screen button. fix this.
  >
  > Also, add option on right click/hovering after 1.5 seconds to see the details of each components. There is no option for seeing details in full screen mode.

**Changes**

- The full-screen button added in 4.3.0 sat under the "Simplified educational
  model" badge in the same corner of the stage; the badge was moved down out
  of the way.
- Until now, the only way to read a part's full description (what it is,
  what it does, why it matters) was the side panel, which is not part of the
  full-screen element and so disappears in full-screen mode. The 1.5-second
  hover tooltip was rebuilt into a details card carrying that same text, and
  a right-click on any part opens it immediately and pins it open — useful
  exactly where the side panel is unavailable, since the card lives inside
  `#stage` and is included when the stage goes full screen. Closes on
  Escape, on its own close button, or by clicking outside it.

---

### 4.4.0: A lettered logo

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet):
  > now for the logo, instead of the dot at middle, write AS. Enlarge the chip shape to adjust the latters properly.

**Changes**

The chip-shaped logo's centre LED dot became the initials "AS", in the same
gold. The chip's die was enlarged (28×28 units to 36×36, in the 64×64 logo)
and its pins shortened to match, giving the letters room without crowding
the pins. Applied to the topbar logo (`build/template.html`) and the
generated `favicon.svg` (`build/build.mjs`) alike.

---

### 4.3.0: Full screen, and a developer credit

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet):
  > add a full screen mode like youtube playing video. Add developers information with personal website https://ayan-1829.github.io/portfolio

**Changes**

- A full-screen button was added to the stage, using the Fullscreen API
  (with the Safari-prefixed fallback). It swaps between an expand and a
  compress icon, and the stage fills the viewport with its border and
  corner rounding removed while active.
- A developer credit — "Built by Ayan Sarkar" with a link to
  `ayan-1829.github.io/portfolio` — was added as a footer inside the
  Overview dialog.

---

### 4.2.0: Real chip internals for the 74151 and 74157, and small 8086 fixes

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet), with a
  gate-level 74LS151 datasheet schematic attached:
  > there a vertical line when the example is loaded in i8086. Keep the z-index high for the pop-up window of example loading.
  >
  > in between address adder and segment register, there is a line. But when data (dot) is moving it is not following this line. Follow this line when data is passed.
  >
  > take the left tabs a bit right for a compact view (not very much)
  >
  > Try to give the given internal chip structure for all the chip with pin diagram.
- Answered by choosing **"Just 74151 and 74157 (Recommended)"** when asked
  which chips to scope the internal-structure work to.

**Changes**

- **Real internal schematics** for the 74151 (8-to-1 multiplexer) and 74157
  (quad 2-to-1 multiplexer), built gate by gate (AND/OR/NOT) from their
  actual logic rather than a block diagram, matching the reference
  datasheet's pin numbering (`js/scenes/chips.js`, `js/data/chips.js`).
- The example-loading popup in the 8086 page could show a stray vertical
  line, because SVG has no z-index — stacking follows document order, and
  the travelling dot's wire was defined after the popup in the markup. The
  popup group is now re-appended to the end of its parent every time it
  opens, so it always paints on top.
- The wire between the address adder and a segment register didn't line up
  with the dot animation; the animation's path was moved from x 592 to
  x 606 to match the wire actually drawn.
- The left-hand controls (example picker, flow list, buttons) were shifted
  14 px to the right for a slightly more compact look.

---

### 4.1.0: The multiplexer as a real 4-to-1 (and 8-to-1) symbol; favicon caching fixed

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet), with a
  reference image of an IEC-style trapezoid multiplexer symbol attached:
  > The favicon is not working propoerly. Re-check the meta-data and do better for SEO portions in the code.
  >
  > Use the given example multiplexer structure for the project. If there is any multiplexer used, then show it like the reference in the details part. Now at ALU, it is okay, but when the multiplexers are clicked, the structure is like box, I want this representation (trapizoid shape).

**Changes**

- The multiplexer diagram (`SCENES.mux` in `js/scenes/logic.js`) is now
  drawn as the classic trapezoid block symbol — inputs down the slanted
  side, "≥1" and select lines a/b — matching the reference image, in place
  of the earlier gate-tree drawing.
- A second, dedicated 8-to-1, 16-bit-wide multiplexer (`SCENES.mux8`) was
  added for the 8086 ALU's result multiplexer, wired to the eight
  arithmetic/logic units it actually chooses between.
- The favicon code, paths and MIME types were all found to be correct — the
  real cause of "the favicon isn't updating" is that browsers cache
  favicons unusually aggressively. `build/build.mjs` now computes a SHA1
  hash of the icon files' bytes and appends it as a `?v=` query string to
  every icon and manifest link, so a changed icon is always re-fetched.

---

### 4.0.0: v4 — both ALU modes back, and a multi-highlight bug fixed

**Prompt**

- 2026-09-17 (the exact time is not in the saved record yet):
  > I did a mistake, there are no option for both 8086 and 4-bit ALU inside the ALU. Take the configuration from the v3_2 version, there are two options in ALU. bring back that to a new version v4. Keep the i8086 (chip click) same. So, there will be two 8086.
- Later, with a screenshot showing an empty highlighted box under the Result row:
  > There is an extra box which has nothing. Remove the box from the 8086 ALU. Lower the result register a bit, adjust the gap.
  >
  > Inside the Multiplexer, implement 3x1 (4x1 actually) for 4-bit ALU as it takes 3 inputs.

**Changes**

- **v4** was created as a copy of v3_5 (which keeps the rebuilt Intel 8086
  page), with the dual-mode ALU from v3_2 (`js/scenes/alu86.js`) ported back
  in and reconciled with v4's real machine-code 8086 emulator — for example
  jump-taken detection, which v3_2 read from an old instruction-counting
  `ip`, now reads the `jumped` flag the real byte-addressed emulator
  returns. The ALU page again offers **Simple 4-bit ALU** and **8086 ALU**.
- A hover bug showed an empty dashed highlight box beneath the Result
  register; the bundled four-row hotspot was split into one `hot()` call per
  row (A, B, Result, High/remainder), each with its own single highlight
  box.
- **A site-wide bug, not just an 8086 one**: clicking any part whose
  highlight is drawn as several disjoint boxes sharing one id (for example
  a register split across two rows) highlighted every box with that id, not
  just the one clicked. `applyFocus()` in `js/engine.js` now takes the
  clicked element itself (via a new `focusOrigin`, set from the click/keydown
  handler) and highlights only that one, falling back to the old
  "every box with this id" behaviour for navigation that didn't come from a
  direct click (breadcrumbs, history, the part tree) — where that is still
  the wanted behaviour.
- The Result register and its multiplexer were moved down slightly with an
  even gap between them.

---

### 3.5.1: Bigger type on the 8086, and green again with a colour per section

**Prompt**

- 2026-09-16:
  > Make the text a bit bigger in 8086. Give me only the updated files without a zip.
  >
  > Change the overall theme to greenish as before. But different sections may have different colours

**Changes**

**Larger type on the 8086 page.** Every size in the diagram went up by roughly
one to two points: headings 15.5 → 17.5, labels 12.5 → 14, block names 13 → 14.5,
values 12.5 → 14, the story text 13 → 14.5, and the lists on the left with them.
Four pieces of the layout had to move to keep the larger text clear of
everything else:

- the flag cells are taller (34 → 40) so the name and the digit no longer touch;
- the assembly column in RAM starts further in, and an instruction longer than
  26 characters is shortened, so it can never run into the machine code;
- the output box says "INT 21h" rather than "DOS · INT 21h";
- the wires in and out of the address adder were moved right, from x 520/534/548
  to 578/592/606, so they no longer cross the words "Address adder" and
  "Segment registers".

Checked by sweeping all 97 example programs and every move of each — 2,107
states in all — and testing every pair of text boxes for overlap. None.

**Green again, with a colour for each section.** The palette from 3.4.0 is back
unchanged: deep green primary, amber for anything switched on, green circuit
board. The site icons and the preview image are the 3.4.0 ones again.

On top of that, each level of the site now carries its own hue, held in
`--section` and set from `data-level` on `<html>`: green for Level 1, teal for
Level 2, blue for Level 3, violet for Level 4 and amber-brown for Level 5. It
shows on the level line in the details panel, the underline on the current
breadcrumb and the current chip in the mobile strip. `build/build.mjs` writes
the level into the page and `go()` in `js/engine.js` keeps it in step when the
page changes without a reload.

The 8086 page gives its own parts their own colours too: the BIU amber, the EU
green, RAM teal, and the address, data and control buses blue, green and amber.

The build's contrast check passes with no warnings in either theme, and all
143 8086 checks still pass.

---

### 3.5.0: The 8086 block diagram, a visible flow, and a vibrant theme

**Prompt**

- 2026-09-15:
  > Modify the present 8086 part with the given 8086.html. Try to avoid overlapping components, sections, and text. Add an extra feature above the 8086.html refference that is: example code selection and the corresponding flow on the left.
  >
  > Modify the whole theme for the zipped project (use more vibrant colours).

**Changes**

**The 8086 page (`js/scenes/i8086.js`, rewritten)**

The page now follows the reference block diagram. It is laid out as four
columns that never share space, so no box, label or number sits on top of
another one:

1. **Example programs, then the flow.** Eight complete stories are offered
   first, each short enough that the whole run fits in one list, followed by
   the per-instruction examples grouped as before. Under them is the new
   flow: every move the program will make, grouped by instruction, with the
   address of each instruction and a coloured dot showing which bus that move
   uses. The current move is highlighted, past moves are dimmed, and clicking
   any line jumps straight to that moment.
2. **The chip.** The BIU holds the memory interface, the Σ address adder, the
   five segment registers and the six queue slots; the EU holds the control
   unit, the internal 16-bit bus, the register file with its AH/AL halves,
   the ALU, the result, the nine flags and the screen output.
3. **The three buses**, each in its own colour in its own channel, with a key
   underneath. Hovering or focusing one still names it.
4. **RAM outside the chip**: the assembled program in the code segment, one
   row per instruction with its address, assembly and machine code, and the
   bytes of the data segment with their labels and characters. Under it the
   physical-address sum, and under that the story of the current move.

Other changes on the page:

- The whole run is planned before it is shown, so **Step** now moves one move
  at a time in either direction, the flow list can be used to jump, and
  Reset returns to the first move instead of reassembling.
- Each move carries the state of the chip that goes with it, so the registers,
  flags, queue and memory shown always match the sentence being read.
- The physical-address strip spells out segment × 10h + offset for every
  address the chip forms, whether it came from CS:IP, DS:EA or SS:SP.
- Clicking a row of RAM, or the **Instruction set** button, opens the opcode
  encoding reference at the matching entry.
- **Write your own** opens the assembler in the same overlay.
- Speed is now Instant, Slow, Normal or Fast; Instant skips the dot entirely.

**The theme (`css/styles.css`, `build/template.html`, `build/build.mjs`, `site.webmanifest`)**

Every colour token was replaced with a more vivid set: electric violet as the
primary, tangerine for anything switched on, and a teal-cyan circuit board.
The three 8086 buses each keep their own hue (blue, green, orange) as new
`--bus-a`, `--bus-d` and `--bus-c` tokens. The favicon, the manifest and the
`theme-color` tags follow the new palette. Every site icon (favicon.ico, the
16, 32, 180, 192 and 512 pixel PNGs and the maskable icon) was redrawn in the
new violet, and the preview image was retaken from the rebuilt home page.

The build's contrast check passes with no warnings in either theme, all 143
8086 checks still pass, and about 95 lines of CSS left over from the previous
8086 layout were removed.

**One correction**: the ALU page still told the reader to "use the switch at
the top of the diagram to choose a mode". That switch was removed in 3.4.0,
so the text now describes the 4-bit ALU as it actually is and points at the
Intel 8086 page for the 16-bit one.

---

### 3.4.0: The 8086 page becomes the working architecture

**Prompt**

- 2026-09-12 (the exact time is not in the saved record yet):
  > You did a great job. Now work on the 8086 part. Actually take the structure of the 8086 Structure completely to the 8086 chip. Replace the present condition of the 8086 chip with the present structure of the ALU. The ALU should contain 4 bit implementation now.
  >
  > Add one more thing to the the present 8086 structure. the incstuction queue should come from the example code as given in 8086 chip now. And show the flow of data with a moving dot (high-lighted). A controller (slider) to match control the speed.
  >
  > Hovering over the bus should show the names (Address bus/ data bus / control bus).
- Later:
  > continue

**Changes**

*The 8086 page is now the architecture, running real programs*
- The BIU/EU architecture has moved from the ALU to the Intel 8086 page, replacing the old text-panel emulator. It keeps the program listing, the example programs for all 89 instructions, and the editor.
- The layout follows the classic 8086 block diagram: memory outside the chip; the BIU with the address adder (Σ), CS, DS, SS, ES and IP, and the 6-byte instruction queue; the address, data and control buses between them; and the EU with the register file, control unit, ALU, flags and the DOS output.
- **The queue holds the running program's real machine code.** Each cell shows a byte and what it is (opcode, ModR/M, address low, data high …), taken from the program you chose or wrote.
- Memory shows the assembled program at CS:0000, with the byte IP points at outlined, or your DB and DW data at DS:0000. A button switches between them.

*Animated data flow*
- Each instruction plays as a series of moves: fetch the address, the bytes come back, decode, read operands, execute, write back, write to memory, print output, and refill the queue after a jump.
- A bright dot travels along the path carrying the data, labelled with the value it carries, while the parts it touches light up.
- **Speed**: Off, Slow, Normal, Fast and Fastest. Off applies each instruction at once, with no animation.
- **Step** moves to the next stage; **Run** plays continuously and turns into Pause.

*Bus names on hover*
- Hovering or focusing a bus shows its name and a short explanation: the address bus (20 lines, one way), the data bus (16 lines, both ways), and the control bus (read, write, memory or I/O).

*The ALU returns to 4 bits*
- The ALU page is the simple 4-bit model again, with its nine operations, parallel units and flags. The mode switch is gone, and a note points to the 8086 page for a real 16-bit ALU.

*Emulator: real machine code*
- The assembler now produces real 8086 machine code and places it in memory at CS:0000, so **IP counts bytes** exactly like the real chip, and CALL, RET and INT push real addresses. This replaces the old simplification where IP counted instructions.
- Short jumps that cannot reach their label are refused with a clear message, and a JMP too far for one byte becomes a near jump automatically.
- The assembler also accepts `label+3` style operands.
- 516 instructions, covering every example program plus a synthetic program that exercises all addressing modes, segment overrides, prefixes and both jump sizes, are checked byte for byte against the Capstone disassembler: opcode, registers, memory operands and jump targets all match.
- All 89 example programs were also stepped through the page itself, checking that the queue and the bytes in memory always match the real machine code.

---

### 3.3.0: 8086 architecture and flow, gradients, tidier labels

**Prompts**

- 2026-09-11, after 3.2.0 (the exact time is not in the saved record yet), with an image of the classic 8086 architecture diagram attached:
  > In for 8086 part, try to use this structure to make student understand the flow.
  >
  > Make the text 'Simplified educational model' look transparent and small. Take it to top-right of the box. Do the same for 'Click the bits...' at bottom-left.
  >
  > For the shifter.html, reduce the length of the pins with 0 input when shifted right or left. Use the same angle for them or connect them together to a common 0.
  >
  > Try to avoid overlaping texts.
  >
  > Use some colour gradients to look the app more attractive. You can use differents shades of Green, yellow
- Later:
  > Continue

**Changes**

*8086 drawn like its architecture diagram, with the flow animated*
- The 8086 ALU view now follows the classic block diagram:
  - memory outside the chip, at the top
  - the **BIU**: the address adder (Σ) above CS, DS, ES, SS and IP, and the 6-byte instruction queue
  - the thick internal bus
  - the **EU**: the register file (AH|AL … DH|DL, SI, DI, BP, SP), the A and B inputs, the ALU, the result, the control unit below the queue, and the flag register
- **Execute** plays the five steps: 1 fetch, 2 decode, 3 operands, 4 execute, 5 write back. Each step lights only its own paths and numbered badge, and describes itself in words. "Skip to the end" finishes at once, and people who prefer reduced motion get the result straight away.
- The queue shows the instruction's real 8086 machine code, labelled byte by byte (opcode, ModR/M, address, data). All 4,646 combinations the view can produce were checked against the Capstone disassembler.
- The BIU works out the 20-bit address, for example DS × 16 + 0004h = 01004h. IP advances by the instruction's length on each Execute.
- The flag register shows each flag's current value and what it will become (for example 0→1, or 0→? when undefined). Click a flag to change it.
- 24 functional checks pass, and all 590 operation and operand combinations were checked for overlapping text.

*Corner labels*
- "Simplified educational model" (top-right) and the hint text (bottom-left) are now small, with no box or border, tucked into the corners of the diagram.

*Shifter*
- The 0 inputs used when bits shift in from outside now run at the same angle as each layer's other wires, are short, and join one shared "0" source per layer. They no longer cross other wires.

*Colour gradients*
- Soft green-to-yellow gradients on the page, the diagram area and the details panel.
- Richer gradients on diagram blocks, active buttons, lit bits, flags, the MUX, the BIU and EU areas, and the logo.
- Everything follows light and dark mode, and the build's contrast check covers every gradient colour.

*No overlapping text*
- A new check looked at every view (60) at three screen sizes, with the details panel shown and hidden. It checked text against text, and the corner labels against the diagrams. The one clash found (a long button label on the 4164 chip) is fixed.

*Phones*
- Enlarged tap areas for small buttons no longer spread over neighbouring buttons, and they are recalculated after "Zoom diagram". Before, tapping SUB in the dense 8086 operation grid could select CMP. All 118 operation taps (fitted and zoomed) now select the right operation, and no tap area blocks another control on any view.

---

### 3.2.0: Registers and memory in the 8086 ALU, a real Back button

**Prompt**

- 2026-09-11, after 3.1.0 (the exact time is not in the saved record yet):
  > Along with AX and BX, include CX, DX, and memories for the 8086.
  >
  > Take the label for the current component (dot-indicated navigation) out of the box or remove it (file navigation at the top is enough).
  >
  > Also, the back button should take you to the previous state from which it was derived. Now it takes you to the previous folder. Therefore, any reference from other components is missed.

**Changes**

*8086 ALU: registers and memory*
- The 8086 mode is now a small working machine:
  - four registers, AX, BX, CX and DX, each with its high and low halves (for example AH and AL)
  - 16 bytes of memory at DS:0000–000F
- **A (destination)** can be AX, BX, CX, DX or a memory address. **B (source)** can be any register, a memory address or a number. In 8-bit mode the choices are AL, BL, CL and DL.
- The 8086's rules are followed:
  - no memory-to-memory: it is refused with an explanation, and Execute is disabled
  - no number as the destination
  - shifts count by 1 or by CL
  - MUL and IMUL multiply AL or AX; DIV and IDIV divide AX or the real DX:AX, now that DX exists
- Click any memory byte to choose the address. Words are shown the way the 8086 stores them, low byte first.
- Before anything is written, the registers and memory bytes that will change are outlined, with the new value next to each register. **Execute** writes them back and carries the flags forward, so ADC after ADD uses the real carry. **Random** and **Reset** set up new values.
- Clock cycles now include the 6-cycle address time for a memory operand and the 4-cycle penalty for each word read or written at an odd address. MOV between AX and memory uses the 8086's shorter 10-cycle form.
- Checked:
  - 20 results worked out by hand, covering memory operands, write-back, DX:AX division, shifts by CL, cycles and the operand rules
  - all 590 combinations of operation, width and operand choice, checked for overlapping text

*Level indicator removed*
- The dotted "Level N" indicator at the top-left of every diagram is gone; the breadcrumb above the diagram shows where you are. The panel still names the level.

*Back button*
- **Back** now returns to the part you were looking at before, even when you arrived through a link in another part's panel. It stays in step with the browser's own back and forward buttons, and works the same when the site is opened from files.
- If there is nothing to go back to (a part page opened directly), Back goes up one level. Its tooltip says where it will go.
- **Escape** still goes up one level.

---

### 3.1.0: 8086 ALU mode and a collapsible details panel

**Prompt**

- 2026-09-11, shortly after 3.0.1 (the exact time is not in the saved record yet):
  > It's great that you built. But observe the simple ALU system. You have given (there are two inputs, A and  B, and some arithmetic and logic operations); I want to implement the 8086 like that. You can create two options for that. One for simple CPU operations (at present) and another one for 8086 (in the left operation tabs, include all the operations that the 8086 can perform). To make the canvas bigger (better visibility, you can collapse the description tab.

**Changes**

*Two ALU modes*
- A switch at the top of the ALU diagram chooses **Simple 4-bit ALU** (unchanged) or **8086 ALU**.
- In 8086 mode, eight tabs on the left hold all 59 operations the 8086 performs on its operands:
  - arithmetic: ADD, ADC, SUB, SBB, CMP, INC, DEC, NEG
  - multiply and divide: MUL, IMUL, DIV, IDIV
  - logic: AND, OR, XOR, NOT, TEST
  - shift and rotate: SHL/SAL, SHR, SAR, ROL, ROR, RCL, RCR
  - decimal adjust: DAA, DAS, AAA, AAS, AAM, AAD
  - move and convert: MOV, XCHG, CBW, CWD
  - flags: CLC, STC, CMC, CLD, STD, CLI, STI, LAHF, SAHF
  - all 16 jump conditions, tested after CMP A, B
- The string, stack, input/output and program-flow instructions need memory or a running program, so they stay in the 8086 emulator.
- A and B can be 8-bit (AL, BL) or 16-bit (AX, BX). Click bits or use Random. Instructions that always use one size (DAA, AAA, CBW …) lock the width and say so.
- You can set the nine flags going in. This matters for ADC, SBB, RCL, RCR, CMC, DAA and the others that read flags.
- Flags coming out: changed flags are outlined, and flags the 8086 manual lists as undefined are shown as "?".
- The result row shows whether the result is stored. For CMP and TEST it is not; for jumps it shows whether the jump is taken. A second row shows the high half (MUL), the remainder (DIV), B after XCHG, or DX after CWD.
- Eight units light up along the data path: adder, logic, shifter, multiply/divide, decimal adjust, move/extend, condition test and flag logic.
- Real 8086 clock cycles are shown, for example 3 for ADD, 118–133 for a 16-bit MUL, and 8 + 4 per bit for shifts by CL.
- A plain-English explanation is shown for each result, including divide errors, shift counts of 0 and signed versus unsigned jumps.
- Results come from the tested emulator, so the ALU view and the emulator always agree. 28 results were also checked by hand against documented 8086 behaviour, and all 118 operation and width combinations were checked for layout.

*Collapsible details panel*
- A new **Hide details** / **Show details** button to the right of the breadcrumb gives the diagram the full window width. The choice is remembered.
- The 8086 ALU view is drawn wider (1300 units), so it is 30–50% larger with the panel hidden. It hides the panel automatically, and restores it when you switch back or leave, unless you chose yourself.
- On phones the button is hidden (the panel sits below). Zoom diagram on the 8086 ALU opens at the operations.

---

### 3.0.1: Complete file set with site icons

**Prompt**

- 2026-09-11 about 02:46 (08:46):
  > check the v2 again and apply all the changes to v3 and give me all the files. The presenet v3 is missing some. Like(favicon, etc)

**Checks**
- Every file from version 2.1.0, which already contained everything from 2.0.0, is present in version 3. No earlier change was lost.
- The real gaps were icon files that browsers and phones look for besides `favicon.svg`, and a social preview image that still showed the old bordered labels.

**Changes**
- Added a full icon set in the project root, all drawn from the chip logo:
  - `favicon.ico` (16, 32 and 48 px), `favicon-16x16.png` and `favicon-32x32.png`
  - `apple-touch-icon.png` (180 px)
  - `android-chrome-192x192.png`, `android-chrome-512x512.png` and `maskable-512x512.png`
- The 16 px icon is drawn pixel by pixel so the chip stays sharp; the ICO uses the same drawing.
- Added `site.webmanifest`, with the app name, colours and icons for "Add to home screen".
- Every page now links all icons and the manifest. Links were checked on the home page and on nested part pages.
- The build warns if an icon file goes missing.
- `og-image.png`, the social-media preview, was regenerated from the current home page.
- On the home view, the power supply's fan is smaller and further left, so the "Power supply" name no longer sits on top of it. It was checked at desktop, laptop and phone sizes.
- The README lists the icon files and explains how to replace them.
- Delivered as one complete package with every file.

---

### 3.0.0: 8086 emulator, chip library, label and tooltip changes

**Prompts**

- 2026-09-10 about 20:57 (02:57, 11 Sep):
  > The component's name with a border doesn't look good. Just keep same as before, text only. Hovering over the components should highlight the text along with the components
  >
  > Try to implement all the operations an 8086 processor does. Try to show all available chips for the components on the market with a pin diagram.
  >
  > The chip's internal structure is not shown. Along with the pin diagram, you can show the internal structure of known chips.
  >
  > The hovering texts should appear after 1.5 seconds.
  >
  > Give me only the modified files.
  >
  > Create a Version Log. It will track the updates along with the prompts I have given, with timestamps. Create any md/text file for that.
- 2026-09-11 about 02:32 (08:32):
  > Continue

These two prompt times are approximate, taken from the working session, because they are not in the saved record yet.

**Changes**

*Labels and tooltips*
- Part names are plain text again, with no border or background. They use light text over dark surfaces and still sit on top of the components.
- Hovering a part turns its name green, underlines it and enlarges it slightly. Names inside interactive parts light up too.
- Input and output devices keep a small coloured dot, which matches the legend.
- Tooltips now appear after the pointer rests on a part for 1.5 seconds. The highlight itself is still instant.

*Intel 8086*
- New "Intel 8086" part under the CPU, opened from a card in the CPU drawing.
- A working emulator covers every documented 8086 instruction:
  - data transfer (14)
  - arithmetic (20, including multiply, divide and BCD adjust)
  - logic, shifts and rotates (12)
  - string operations with REP, REPE and REPNE
  - control transfer: all 32 conditional jump names, loops, CALL and RET, INT, INTO and IRET
  - processor control (12)
- It uses the 8086's own flag rules and quirks. For example:
  - PUSH SP stores the new value.
  - PUSHF sets bits 12–15.
  - IDIV rejects a quotient of −128.
  - Shifts count only with 1 or CL.
- A small assembler supports:
  - labels
  - DB, DW and DUP data
  - every 8086 addressing mode
  - BYTE PTR and WORD PTR
  - segment overrides and OFFSET
- Errors are explained in plain words, for example "the 8086 can only use BX, BP, SI and DI inside [ ]".
- The screen shows:
  - the program listing and editor
  - all registers, with high and low bytes
  - the nine flags
  - memory from DS:0000
  - the stack
  - an output console for DOS text output (INT 21h)
- Step, Run and Run to end are available. Changed registers, flags and memory bytes are highlighted.
- Six new pages, one per instruction group. Each lists every instruction with a runnable example.
- Simplification: the instruction pointer counts instructions, not bytes. This is stated on screen.

*Chips*
- The library grew from 10 to 34 real chips, each with its own page. The 24 new ones are:
  - processors: 8086, 8088, Z80, 6502
  - memory and firmware: 6116 and 62256 SRAM, 4164 DRAM, 27C256 EPROM, W25Q128 SPI flash, 24C02 EEPROM
  - timing and power: NE555 timer, 7805 and LM317 regulators
  - audio and serial: LM386 amplifier, MAX232 transceiver
  - logic: 74LS138, 74LS161, 74LS181, 74LS194, 74LS151, 74LS245, 74LS373, 74LS273 and 74LS266. The XNOR gate now links to its real chip.
- Every chip has a "Pin diagram" and an "Inside the chip" view.
  - Gate chips show each gate wired to its actual pins.
  - The others show a block diagram, such as the 8086's bus interface and execution units, or the 555's divider, comparators and flip-flop.
- Pin diagrams:
  - 24 to 40 pins are drawn upright, like a datasheet.
  - Regulators are drawn in their TO-220 package.
  - Pins are coloured as input, output, two-way, power or other.
  - Partial overlines (for example DT/R) are drawn correctly.
- A part's panel now lists all of its real chips, not just the first.
- Chip pages note that pinouts follow the classic datasheets and should be checked before wiring.

*Quality checks*
- `build/check-chips.mjs` checks pin counts, pin types, group pin numbers and that every chip has a page. The build runs it automatically.
- `build/test-8086.mjs` runs every example program, 48 known-result checks and 7 error checks. All 143 pass.
- The contrast check now also covers pin colours, highlight colours and button text.

**Files:** 38 added (including 31 new pages), 95 modified (including 81 regenerated pages), none removed. The full list is in `CHANGED_FILES.md` in the delivery.

---

### 2.1.0: Visibility, contrast, dragging and devices

**Prompts**

- 2026-09-10 16:20:41 (22:20:41):
  > Enlarge some text on the images. Increase the z-index so that it appears on top of the components.
  >
  > Increase some other font sizes for better visibility.
  >
  > The colour contrast for different components and names is not maintained properly for both light and dark mode.
  >
  > Remove the tagline under the Project name at the top-left.
  >
  > On the motherboard at entry, use the drag options to move components for better visibility.
  >
  > Add some input/output devices to the CPU. Like a mouse and monitor, joystick, etc.
- Later the same day (time not in the saved record):
  > continue

**Changes**
- Part names moved into a top layer so they are never hidden by components. They were given pill backgrounds, which version 3.0.0 later removed.
- Interface text was enlarged by 1 px and diagram text by about 10%.
- Every colour pair was measured and the colours were redesigned for both themes:
  - all text reaches at least 4.5:1 (WCAG AA)
  - component edges reach at least 3:1
  - the build now warns about any text pair below 4.5:1
- The tagline under the project name was removed.
- Parts on the home view and the motherboard can be dragged:
  - with a mouse, by touch, or with Shift and the arrow keys
  - the dragged part comes to the front
  - positions are remembered, and a "Reset positions" button restores them
- The home view became a desk scene with 8 input and output devices: monitor, webcam, speakers, keyboard, mouse, joystick, game controller and printer. Each has its own page, and the Computer panel gained a "Connected devices" section.
- The site grew to 82 pages.

---

### 2.0.0: Separate files, larger text, a fuller ALU

**Prompts**

- 2026-09-10 11:01:05 (17:01:05):
  > That looks good. Now implement all the improvement suggestions.
  >
  > Create separate files for easier navigation and modification. Try to enlarge some text.
  >
  > Add more components that a real ALU has.
- 2026-09-10 15:30:11 (21:30:11):
  > Continue

**Changes**
- The single file was split into a project: separate CSS, a data file per level, a scene file per level, the engine, the panel builder, and a build script with no dependencies.
- The build generates a static page for every part, each with its own title, description, canonical URL, Open Graph tags and structured data. It also generates the sitemap and robots.txt.
- Text was enlarged by about 10–15%.
- The ALU gained a shifter, comparator, carry look-ahead, multiplier, operation decoder, flag logic and operand registers.
- A slow-motion signal-flow animation was added to the full adder, and a step-by-step fetch-decode-execute walkthrough to the control unit.

---

### 1.0.0: First version

**Prompts**

- 2026-09-10 05:31:57 (11:31:57), with the detailed specification attached:
  > Follow the instructions to build an interactive website. Use metadata for better SEO
- 2026-09-10 06:04:40 (12:04:40):
  > Continue
- 2026-09-10 10:30:40 (16:30:40):
  > Continue and try to make the initial first, later you can improve

**Changes**
- An interactive website that drills down through five levels: Computer, Hardware, Component architecture, Digital logic and Physical logic chips.
- A clickable desktop-PC illustration with hover highlights and tooltips, and smooth zooming between levels.
- A two-panel layout with a breadcrumb, a level indicator, Back, Home and Overview.
- Light and dark themes.
- Info panels with the same structure for every part, with real-life examples at every level.
- The CPU internals, the ALU, and seven logic gates with truth tables.
- The real 74-series chips 7408, 7432, 7404, 7400, 7402 and 7486, with a note that modern CPUs do not contain them.
- SEO metadata, a responsive mobile layout and keyboard access.
