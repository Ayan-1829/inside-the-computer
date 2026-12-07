# Inside the Computer

**🔗 Live site: [ayan-1829.github.io/inside-the-computer](https://ayan-1829.github.io/inside-the-computer/)**

An interactive, zoomable tour of a whole desktop computer — click into any part to go deeper, from the case, through the motherboard, CPU and ALU, all the way down to individual logic gates and real chips.

## What's inside

- **A full computer, zoomable to any depth.** Start at the desk and click into the tower, then the motherboard, then the CPU, then the ALU, then a single logic gate — each level has its own diagram and explanation, with a breadcrumb and an overview map to jump anywhere directly.
- **34 real chips**, each with a datasheet-style pin diagram and an "Inside the chip" view: processors, memory, firmware, timing, bus, ALU, shifter, voltage regulator, audio and serial chips.
- **A working Intel 8086 emulator.** Pick an example program (or write your own 8086 assembly) and step through it instruction by instruction, watching a bright dot carry data along the address, data and control buses while every register, flag and memory location updates in step. It covers every documented 8086 instruction, all addressing modes, string operations, and DOS text output through `INT 21h`.
- **Live circuits you can operate**, not just diagrams: single logic gates with truth tables, a full adder that steps through its own gates one at a time, a 4-bit ALU with all nine operations, an 8-bit barrel shifter, a 4-bit comparator, and a fetch-decode-execute walkthrough.
- **"How it works" animations, narrated step by step**, on 18 diagrams: the nine input and output devices and the power button, plus the CPU, motherboard, RAM, graphics card, SSD, hard drive, power supply and cooling. Each step lights the part it is about and shows what happens: current and data moving, a platter spinning, memory cells being refreshed, a frame leaving for the screen.
- **A narrated power-on walkthrough** of the whole computer, from standby power to the desktop, nine steps read aloud like the "How it works" animations: press the power button on the desk.
- **Voice speed**: the speaker button in the animation controls opens the volume and a choice of five speeds for the narrator (0.5× to 1.5×). The choice is remembered and heard from the next sentence.
- **3D models** of every component on the home page, and of the whole computer on a desk: press the small 3D box at the top left of a part's picture (or *3D view* on the home page) to turn, zoom and open one up, with labels. Clicking a part (or its label) flies into it and shows its own model, if it has one (Computer › CPU › ALU › Logic unit); the trail above the title goes back out. A part without a model opens its page. The parts inside the chips have models too: the ALU, its logic unit (the seven gates, working, with their transistors), the registers, the cache, the control unit and a DRAM chip. The small previews are stills made by `build/render-3d-thumbs.mjs`; run it again after changing a model.
- **Parts you can drag around** on the desk and motherboard views, to see what's underneath.
- Built for **keyboard and touch** as well as mouse: every part and control is reachable by keyboard, phones get large tap targets and a part list, and reduced-motion preferences are respected.
- **Real photos** of 143 parts next to the drawings: from the whole computer and its devices, outside and taken apart, down to the motherboard's parts, hard-drive and SSD internals, silicon dies, six of the seven logic gates and 29 of the 34 real chips (from Wikimedia Commons, credited under each photo).
- **A guide for first-time visitors**: a "start here" card, a glow that shows which parts can be clicked, a guided tour (open it again with *How to use*), and a count of the parts you have explored.
- **Light and dark themes**, remembered between visits.

## Who it's for

Anyone curious about what's actually happening inside the computer they're using right now — students, hobbyists, and anyone who's ever wondered what a CPU, an ALU, or a chip's pinout really looks like underneath the abstraction.

---

Built by **Ayan Sarkar**, Lecturer, CSE, Green University of Bangladesh — [ayan-1829.github.io](https://ayan-1829.github.io/)

## Privacy

Visits are counted anonymously, without cookies and without anything stored on the visitor's device. The page reports which parts were opened and for how long. The server side makes a visitor ID that changes every day and can't be turned back into an IP address, and adds an approximate location (country, region, city) from the network. IP addresses are never stored. Nothing is sent when the browser asks not to be tracked (Global Privacy Control or Do Not Track).

After 25 pages or 10 minutes in one visit, a question in the middle of the screen asks for a rating of 1 to 5 stars, with room for an optional comment. It is asked only once (closing it puts it off for 30 days), and the page and time count it uses stay in the visitor's browser. Ratings are sent only when the visitor chooses to, and are kept with the feedback messages.
