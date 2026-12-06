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

## Selection Workflow (apply when editing a video)

Before choosing effects, analyze the video and state the reading:
- **Format:** aspect ratio (16:9 or 9:16), length, talking-head vs. screen recording vs. product footage.
- **Content cues:** mentions of numbers or growth (Growth Curve, Digital Zoom), messages or chat (Chat Takeover), checklists or steps (Checklist Pop), product or app (Phone Mockup), a before/after or grading story (Studio Reveal), a person to feature (Magazine Cover, Frame Break, Green Screen).
- **Pacing rules:**
  - Use at most one hero effect every 8–10 seconds; keep the rest of the cut clean.
  - Keep the speaker's face visible most of the time, especially with B-roll Overlay or Phone Mockup.
  - Hold any text long enough to read (roughly 3–5 seconds for short lines).
  - Match effect energy to content: Snap Zoom and Checklist Pop for upbeat tips; Dolly Zoom, Studio Reveal and Liquid Glass for premium or cinematic tone.
- **Polish rules for a high-end look:**
  - Use eased curves (ease-in/ease-out or the cubic-bezier values above), never linear motion on position or scale.
  - Keep one consistent motion language per video (similar durations and easing).
  - Add subtle sound design to transitions and reveals.
  - Check 9:16 safe zones for captions and UI overlays.
- **Report:** tell the user which effects were chosen, where, and why, so they can redirect.

## Research Notes (web search, standard mode)

Confidence: **High** = official or well-known tutorial; **Medium** = editor or vendor tutorial; **Low** = marketing or no direct tutorial found. Re-verify Low items before production use.

1. **Orbit Effect:** Put a null at the subject, parent the camera to it, and rotate the null. After Effects' Orbit Camera only sets end points, not the arc. (Medium–High) https://www.provideocoalition.com/after_effects_apprentice_free_video_creating_an_orbit_camera_rig/
2. **Chat Takeover:** No direct tutorial found. Approach: keyframe the bubble's shape and scale to frame size, parent the text to it, and use dissolves for entry and exit. (Low) https://www.premiumbeat.com/blog/text-chat-with-action-footage-in-after-effects/ ; https://miracamp.com/learn/premiere-pro/text-message-bubbles
3. **Frame Escape / Frame Break:** Use a matte or mask on the subject so it extends past the frame border, with keyframed masks to move it out. (Medium) https://education.apple.com/learning-center/T045469A-en_US ; https://4kshooters.net/2021/08/01/check-out-this-dope-out-of-frame-cutout-effect-after-effects-cc-tutorial
4. **Snap Zoom / Digital Zoom:** Punch-in is for emphasis. Shoot or use 4K for 1080p punch-ins. Ease keyframes if the zoom looks abrupt (Premiere: right-click keyframe, Temporal Interpolation, Ease In/Out). (Medium–High) https://www.tella.com/docs/help/tips/punch-in-zoom-in-on-your-camera ; https://www.premiumbeat.com/blog/create-digital-zooms-4k-footage ; https://www.adobe.com/creativecloud/video/discover/crop-video-in-premiere-pro.html
5. **Checklist Pop:** No staggered-pop tutorial found. Approach: stagger each item's keyframes, then draw a checkmark with an SVG stroke animation. (Low) https://forum.shotcut.org/t/create-a-green-approved-checkmark-in-shotcut/48557
6. **Headline Stack:** Kinetic typography uses animators and selectors in After Effects. Keep readability by limiting simultaneous layers. (Medium) https://www.skillshare.com/classes/Kinetic-Typography-Crash-Course-Create-Motion-Graphic-Text/228166134 ; https://www.capcut.com/resource/kinetic-typography-animations/
7. **Zoom Portal:** Zoom with scale keyframes to the end of the shot, then continue into the next scene. For a full walk-through portal with depth, use a matte and 3D tracking. (High for the zoom method) https://borisfx.com/blog/how-to-do-a-zoom-transition-in-premiere-pro-4-steps/ ; https://www.premiumbeat.com/blog/portal-walk-through-transition-after-effects
8. **Growth Curve:** Animate an SVG path with stroke-dash, add a counter, and use animated chart presets in editors. (Medium) https://helpx.adobe.com/nz/stock/how-to/animated-charts.html ; https://21st.dev/@21st/components/mg-fin-balance-chart (Remotion code reference, Low–Medium)
9. **Studio Reveal:** Duplicate the clip, grade the top copy, and keyframe a crop or wipe from 0% to 100% to reveal it. Loop the reveal once or twice for comparison. (Medium) https://motionarray.com/learn/premiere-pro/premiere-pro-before-after-wipe/ ; https://try-wideframe-6ke.pages.dev/blog/how-to-create-before-and-after-comparison-videos
10. **B-roll Overlay:** Keep the speaker on screen most of the time. B-roll should illustrate the exact words, and each clip should hold for about 3–5 seconds. Cutaways are timed to key phrases. (Medium) https://www.descript.com/blog/article/using-b-roll-a-beginners-guide ; https://www.techsmith.com/blog/b-roll-secret-sauce-great-video/
11. **Paper Cutout:** Build cut-out shapes from paper textures with pen-tool masks and Curves in After Effects. For a stop-motion feel, step the animation at about 12 fps. Check licenses for textures. (Medium) https://medium.com/@MilesOfRoses/create-a-paper-cut-out-animation-with-after-effects-e4891f6aba95 ; https://www.schoolofmotion.com/blog/stop-motion-after-effects
12. **Dolly Zoom:** Keyframe scale from the start value to the opposite value at the end, and separate foreground and background where possible. (Medium) https://filmora.wondershare.com/master-class/create-vertigo-dolly-zoom-effect.html ; https://motionarray.com/tutorials/premiere-pro-tutorials/how-to/how-to-get-the-vertigo-effect-in-post-production-premiere-pro-tutorial
13. **Magazine Cover:** Place the title layer between a clean subject matte and the background. A clean matte is the hardest part, especially at the hair edges. (Medium) https://www.capcut.com/resource/how-to-put-text-behind-a-person-in-capcut ; https://www.alamy.com/blog/how-to-place-text-behind-a-moving-object-in-your-video
14. **Liquid Glass:** Start with backdrop-filter glassmorphism, then add SVG filters for refraction. Test in target browsers: support varies, and some sources note Firefox and overflow caveats. (Medium) https://www.freecodecamp.org/news/glassmorphism-design-effect-with-html-css/ ; https://blog.logrocket.com/how-create-liquid-glass-effects-css-and-svg/
15. **Zoom Through Cut:** Accelerate the zoom into the outgoing clip and decelerate into the next, using keyframes or a zoom transition. No dedicated match-cut tutorial found, so treat the 6–8 frame overlap as a starting point. (Medium–Low) https://filmora.wondershare.com/master-class/transition-effect-using-keyframes.html ; https://www.flexclip.com/learn/how-to-zoom-a-video.html
16. **Green Screen:** Key the background, despill the edges, then add light wrap so the subject sits in the new plate. Overdone light wrap looks soft. Good lighting on set reduces spill. (High) https://support.apple.com/guide/final-cut-pro/ver40b003bc/mac ; https://www.premiumbeat.com/blog/what-is-light-wrapping-tips-tutorials ; https://blog.nobledesktop.com/learn/after-effects/green-screen-removal
17. **Frame Break:** See item 3. Add a visible frame border and a subject layer that extends past it. (Medium) https://4kshooters.net/2021/08/01/check-out-this-dope-out-of-frame-cutout-effect-after-effects-cc-tutorial
18. **Digital Zoom:** See item 4. Keep the zoom gentle and eased. (Medium–High) https://www.premiumbeat.com/blog/create-digital-zooms-4k-footage
19. **Phone Mockup:** Place a 9:16 recording inside a phone frame in a 16:9 project, and use rounded-rectangle masks with a 3D tilt in After Effects. Keep motion minimal. (Medium) https://www.premiumbeat.com/blog/animate-2d-mobile-device-after-effects ; https://rotato.app/blog/video-in-mockup

**Note:** Many search results were vendor or template pages. Use them for terminology and direction, not as step-by-step proof.
