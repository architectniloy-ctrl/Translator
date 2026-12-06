---
name: video-motion-effects
description: Implements 19 professional video editing and motion graphics effects (Orbit Effect, Chat Takeover, Frame Escape, Snap Zoom, Checklist Pop, Headline Stack, Zoom Portal, Growth Curve, Studio Reveal, B-roll Overlay, Paper Cutout, Dolly Zoom, Magazine Cover, Liquid Glass, Zoom Through Cut, Green Screen, Frame Break, Digital Zoom, Phone Mockup) in Remotion, React, CSS/GSAP animations, and video editing templates. Use whenever the user requests motion graphics, video transitions, social media reels effects, UI overlays, or any of these 19 named effects.
---

# Video Motion Graphics & Editing Effects Skill

When the user requests any of the 19 effects below, generate clean, production-ready animation code (defaulting to **Remotion + React/TypeScript** or **HTML/CSS/GSAP** depending on the project context) with smooth spring/cubic-bezier easing, proper framing (16:9 or 9:16 vertical reel), and customizable props.

## The 19 Core Effects & Technical Specifications

1. **Orbit Effect (`orbit-effect`)**
   - **Bangla:** অরবিট ইফেক্ট। ক্যামেরা যেন বিষয়ের চারপাশে ঘুরছে।
   - **Concept:** Camera appears to orbit 360° or along an arc around a central subject.
   - **Implementation:** Use CSS 3D `perspective` (e.g., `1000px`), `transform-style: preserve-3d`, and animate `rotateY` / `rotateX` combined with `translateZ` parallax layers (foreground, subject, background moving at different angular velocities).

2. **Chat Takeover (`chat-takeover`)**
   - **Bangla:** চ্যাট টেকওভার। চ্যাট বক্স পুরো স্ক্রিন দখল করে নেয়।
   - **Concept:** A chat message bubble or thread rapidly expands to take over the entire screen.
   - **Implementation:** Animate a message container from a compact UI card (`scale: 0.4`, rounded corners) to full-viewport (`100vw x 100vh`, `borderRadius: 0`) using spring physics (`stiffness: 260, damping: 24`), revealing full-screen content inside.

3. **Frame Escape (`frame-escape`)**
   - **Bangla:** ফ্রেম এসকেপ। অবজেক্ট ফ্রেম ছেড়ে বেরিয়ে আসে।
   - **Concept:** A subject or object breaks out beyond the boundaries of an inner picture frame or card.
   - **Implementation:** Layer a masked background card (`overflow: hidden`) behind an unmasked foreground cutout (`z-index` higher, transparent PNG/masked subject) that translates/scales outside the card's bounding box.

4. **Snap Zoom (`snap-zoom`)**
   - **Bangla:** স্ন্যাপ জুম। হঠাৎ জুম করে মনোযোগ টেনে নিন।
   - **Concept:** Rapid, punchy zoom-in to immediately grab viewer attention on a key moment or beat.
   - **Implementation:** Fast scale transition (e.g., `1.0` to `1.35` over 4–6 frames / `150ms`) using an aggressive ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`) paired with subtle motion blur or micro-shake.

5. **Checklist Pop (`checklist-pop`)**
   - **Bangla:** চেকলিস্ট পপ। একের পর এক টাস্ক পপ করে ওঠে।
   - **Concept:** Task items pop onto the screen sequentially with energetic bounce and checkmark ticks.
   - **Implementation:** Staggered list items (`delay: index * 6 frames`) transitioning from `scale(0.6) translateY(20px)` to `scale(1) translateY(0)` with spring overshoot, followed by an SVG stroke-dashoffset checkmark animation.

6. **Headline Stack (`headline-stack`)**
   - **Bangla:** হেডলাইন স্ট্যাক। বড় বড় হেডলাইন সাজিয়ে দেখান।
   - **Concept:** Bold, oversized typography lines stack vertically one after another with rhythmic timing.
   - **Implementation:** Masked line containers (`overflow: hidden`) where each bold headline slides up (`translateY(100%)` to `0%`) or slams down with tight line-height (`0.95`), high contrast, and alternating highlight badges.

7. **Zoom Portal (`zoom-portal`)**
   - **Bangla:** জুম পোর্টাল। জুম করে এক দৃশ্য থেকে অন্য দৃশ্যে যাওয়া।
   - **Concept:** Deep zoom into a specific element (like a screen, lens, or doorway) that seamlessly transitions into a brand-new scene.
   - **Implementation:** Scale the primary scene exponentially (`scale: 1` -> `15`) centered on the portal's `transform-origin`, cross-fading opacity at peak velocity into the next scene starting from `scale: 0.2` -> `1`.

8. **Growth Curve (`growth-curve`)**
   - **Bangla:** গ্রোথ কার্ভ। গ্রাফে প্রবৃদ্ধির গল্প বলুন (যেমন: +202%, +240%)।
   - **Concept:** Animated data visualization curve illustrating exponential growth (e.g., +202%, +240%).
   - **Implementation:** Animate an SVG `<path>` using `stroke-dasharray` and `stroke-dashoffset`, accompanied by a glowing leading dot, gradient area fill fade-in, and a tabular-nums counter interpolating the percentage metric.

9. **Studio Reveal (`studio-reveal`)**
   - **Bangla:** স্টুডিও রিভিল। সাধারণ ঘর বা দৃশ্য থেকে ধীরে ধীরে প্রফেশনাল স্টুডিওতে রূপান্তর।
   - **Concept:** Transformation from a raw, ordinary room/scene into a polished, studio-lit setup.
   - **Implementation:** Wipe transition (horizontal slider or diagonal mask clip-path) comparing the raw/ungraded base layer with the color-graded, warm-key-lit, bokeh-enhanced studio layer.

10. **B-roll Overlay (`b-roll-overlay`)**
    - **Bangla:** বি-রোল ওভারলে। মূল ভিডিওর ওপর বাড়তি ফুটেজ দেখানো।
    - **Concept:** Supplementary footage layered cleanly over the primary talking-head video.
    - **Implementation:** Picture-in-picture or full-frame floating window with rounded corners, subtle drop shadow (`0 20px 50px rgba(0,0,0,0.4)`), smooth slide/fade entrance, and optional lower-third caption badge.

11. **Paper Cutout (`paper-cutout`)**
    - **Bangla:** পেপার কাটআউট। কাগজ-কাটা ডিজাইনের মতো ইউনিক লুক।
    - **Concept:** Tactile, stop-motion scrapbook aesthetic with torn paper edges and drop shadows.
    - **Implementation:** Apply jagged SVG `clip-path` or PNG paper border masks, white sticker outlines (`filter: drop-shadow`), subtle paper grain texture overlay, and low-FPS stepped rotation (`-3deg` to `+3deg`) for a stop-motion feel.

12. **Dolly Zoom (`dolly-zoom`)**
    - **Bangla:** ডলি জুম। ক্যামেরা পিছিয়ে জুম ইন করে ব্যাকগ্রাউন্ডের পার্সপেক্টিভ বদলে সিনেমাটিক অনুভূতি তৈরি।
    - **Concept:** Cinematic Vertigo effect where background perspective warps while the foreground subject stays the same size.
    - **Implementation:** Separate foreground subject and background layer; scale background up (`1.0` -> `1.6`) while slightly scaling down or holding foreground scale (`1.05` -> `0.98`) with depth-of-field blur increase on the background.

13. **Magazine Cover (`magazine-cover`)**
    - **Bangla:** ম্যাগাজিন কভার। ভিডিও সাজান ম্যাগাজিনের কভারের মতো।
    - **Concept:** Frames the video subject like a glossy editorial magazine cover.
    - **Implementation:** Sandwich the subject cutout *between* a bold masthead title behind their head (`z-index: 1`) and foreground cover lines, barcode, issue date, and glossy specular sheen overlay (`z-index: 3`).

14. **Liquid Glass (`liquid-glass`)**
    - **Bangla:** লিকুইড গ্লাস। স্বচ্ছ, মসৃণ, আধুনিক কাঁচের (Glassmorphism) ইফেক্ট।
    - **Concept:** Translucent, smooth, modern frosted glassmorphism UI elements with fluid borders.
    - **Implementation:** Use `backdrop-filter: blur(20px) saturate(180%)`, semi-transparent linear-gradient fills (`rgba(255, 255, 255, 0.15)`), subtle specular inner borders (`1px solid rgba(255, 255, 255, 0.35)`), and fluid SVG displacement/border-radius morphing.

15. **Zoom Through Cut (`zoom-through-cut`)**
    - **Bangla:** জুম থ্রু কাট। অবজেক্টের মধ্য দিয়ে জুম করে স্মুথ ট্রানজিশন।
    - **Concept:** Seamless transition zooming directly through a foreground object into the next clip.
    - **Implementation:** Match-cut velocity curve: accelerate zoom into a dark/solid region of Clip A (`scale: 1` -> `8` with directional blur) and decelerate zoom out of Clip B (`scale: 0.25` -> `1`) across a 6–8 frame overlap.

16. **Green Screen (`green-screen`)**
    - **Bangla:** গ্রিন স্ক্রিন। ব্যাকগ্রাউন্ড বদলে যেকোনো দৃশ্য বসানো।
    - **Concept:** Clean chroma-key background replacement placing the subject into any custom environment.
    - **Implementation:** Provide chroma-key shader/canvas despill settings (similarity, smoothness, spill reduction) and edge light-wrap compositing so the subject blends naturally with the new background.

17. **Frame Break (`frame-break`)**
    - **Bangla:** ফ্রেম ব্রেক। অবজেক্ট স্ক্রিনের সীমানা ভেঙে বেরিয়ে আসে।
    - **Concept:** An object or character shatters/breaks through the border of the video frame.
    - **Implementation:** Combine a visible inner border frame (`border: 4px solid white`) with a foreground subject layer masked only at the bottom while extending past the top/side frame borders, optionally triggered with a subtle impact shake.

18. **Digital Zoom (`digital-zoom`)**
    - **Bangla:** ডিজিটাল জুম। গুরুত্বপূর্ণ অংশ বড় করে হাইলাইট করা।
    - **Concept:** Smooth, controlled crop-in to highlight an important detail or UI region.
    - **Implementation:** Linear or ease-in-out scale (`1.0` -> `1.25`) targeted to a specific `(x, y)` focal point with optional vignette darkening around the unhighlighted perimeter.

19. **Phone Mockup (`phone-mockup`)**
    - **Bangla:** ফোন মকআপ। ফোনের স্ক্রিনে আপনার অ্যাপ বা ওয়েবসাইট সাজিয়ে দেখানো।
    - **Concept:** Showcases an app, reel, or website inside a sleek 3D/2D smartphone device frame.
    - **Implementation:** Render a clean bezel frame with dynamic island/notch, screen glare reflection, subtle 3D tilt (`perspective: 1200px; rotateY(-12deg) rotateX(6deg)`), and smooth vertical scroll animation inside the screen viewport.

## Execution Instructions
After creating the `SKILL.md` file:
1. Verify the file exists and confirm the exact installation path.
2. List the 19 registered effect triggers briefly so I know the skill is ready to use.
