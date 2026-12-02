# F20 STYLE MENU — v2 (FULL PDF CATALOG INGEST, PHASE 56)

**Source of truth**: owner-supplied style-catalog PDF (`1000152641.pdf`, salitricks Instagram
carousel pages 10/11 → 2/11, 9 pages, 6 cards per page). Parsed ALL pages (X1). Cards are
numbered 7–60 in the catalog itself; **cards 1–6 are NOT in the PDF** (carousel page 1/11 and
11/11 absent) — logged as a coverage gap, not an ingest failure.

**v2 counts**: 54 cards parsed (7–60) → 54 menu entries. **v1 IDs S1–S18 STABLE** (de-dup by
recipe against cards 7–24, exactly matching the v1 owner-screenshot set). New cards 25–60
assign **S19–S54** in catalog order.

**X7 license/provenance**: catalog = owner-supplied REFERENCE for recipes ONLY. Thumbnails,
screenshots and artwork from the PDF are NEVER copied into projects as assets — every style
below is implemented procedurally (code-drawn geometry, gradients, grain). License-log entry:
`owner-supplied reference (salitricks catalog, received PHASE 56); recipe-only use; 0 asset copies`.

**Engine note**: Remotion 4.0.547 local is the only render engine. `three.js-INSIDE-Remotion`
means `@remotion/three` (React Three Fiber scenes rendered by Remotion); plain "2D" means
CSS/SVG/canvas-in-Remotion. PIL/ffmpeg remain evidence/measure tools only.

Render-cost legend: low = compositing/gradients only; med = many animated SVG nodes or
per-frame canvas draws; high = 3D scenes / particle systems / frame-heavy effects.

---

## Families (X3)

| family | styles |
|---|---|
| science/infographic-3D | S1 body-glow(9), S4 low-poly-atlas(12), S6 cosmic-scale(10), S15 earth-layers(19), S23 icon-stats(29), S28 swiss-grid(34), S29 math-canvas(35), S37 myth-or-fact(43) |
| display/3D | S3 cartoon-infographic(7), S2 claymation(8), S5 exploded-parts(11), S7 glass-icons(15), S12 isometric-cutaway(16), S13 turntable(21) |
| hand-drawn/3D-hybrid | S17 whiteboard(23), S18 paper-craft(22), S20 comic-panels(26), S25 storybook(31), S48 scrapbook-collage(54), S52 shadow-puppets(58), S54 rubber-hose(60) |
| collage | S19 vintage-collage(25), S48 scrapbook-collage(54) |
| history/map | S11 globe-routes(17), S21 vintage-map(27), S22 timeline(28), S24 investigation-pinboard(30) |
| finance/data | S8 data-city(14), S22 timeline(28), S23 icon-stats(29), S31 market-board(37), S34 tier-list(40), S36 vs-comparison(42) |
| quiz/competition | S32 quiz-countdown(38), S33 top5-countdown(39), S37 myth-or-fact(43) |
| kids/playful | S2 claymation(8), S10 toy-box(18), S18 paper-craft(22), S25 storybook(31), S26 pixel-adventure(32), S30 football-tactics(36) |
| retro/gaming | S14 neon-grid(20), S26 pixel-adventure(32), S27 terminal(33), S49 glitch-pack(55), S51 vhs-cam(57) |
| UI/app | S7 glass-icons(15), S12 isometric-cutaway(16), S35 chat-story(41), S44 on-video-annotation(50), S47 double-frame(53), S53 messenger-POV(59) |
| interview/social-frames | S39 cinematic-quote(45), S40 news-desk(46), S41 podcast-clip(47), S42 shorts-caption(48), S43 synced-subtitle(49), S45 pop-up-intro(51), S46 headline-poster(52) |
| cinematic | S39 cinematic-quote(45), S50 cinematic-doc(56) |

---

## S1–S18 (v1, STABLE — cards 7–24)

### S1 · card 9 — body-glow (درخشش بدن)
- **family** science/infographic-3D
- **recipe** dark red biological field; soft-glow rounded cell/blood-cell shapes drifting; one hero statistic in huge white type at lower third; vignette; slow parallax drift
- **Remotion** 2D CSS/SVG: radial-gradient cells + CSS blur glow; drift via interpolate/spring; stat type 900 weight. No three.js unless organ meshes wanted (then @remotion/three, high cost)
- **best-fit** biology/health/fitness stats, anatomy explainers
- **difficulty** 2 · **render cost** low

### S2 · card 8 — claymation (ماکت خمیری)
- **family** display/3D · kids/playful
- **recipe** clay-textured diorama (volcano/landscape), matte soft shadows, playful primary palette, chunky rounded geometry, wobble keyframes, label chips ("VOLCANO · 1,200 m")
- **Remotion** 2D CSS/SVG with noise-displaced SVG blobs + grain for clay texture; true clay = three.js + displacement (high cost). Motion: spring wobble 6–8% scale
- **best-fit** geography/nature facts, kids science, playful how-it-works
- **difficulty** 3 (3D clay) / 2 (flat clay look) · **render cost** med–high

### S3 · card 7 — cartoon-infographic (اینفوگرافیک کارتونی)
- **family** display/3D
- **recipe** flat cartoon scene + speech/thought bubbles with big stat chips ("500 steps away"), character cut-outs, aisle/store/room backgrounds, bold rounded type
- **Remotion** 2D CSS/SVG: layered flat vector scene + bubble spring-pop + counter chips
- **best-fit** habit/health/cartoon explainers, app stories
- **difficulty** 1 · **render cost** low

### S4 · card 12 — low-poly-atlas (اطلس کم‌چندضلعی)
- **family** science/infographic-3D · history/map
- **recipe** low-poly terrain map (faceted hills, flat water), route line with node chips, coordinate strip on top, distance stat ("80,000 km") on plate
- **Remotion** 2D: SVG triangulated terrain (procedural facet mesh); 3D terrain flyover = @remotion/three (med–high)
- **best-fit** history/engineering/geography; journeys and networks
- **difficulty** 2 (2D) / 3 (3D flyover) · **render cost** med

### S5 · card 11 — exploded-parts (نمای انفجاری قطعات)
- **family** display/3D
- **recipe** stacked product layers pulled apart vertically; leader-line labels (GLASS / DISPLAY / CIRCUIT BOARD / BATTERY / FRAME); dark backdrop, key-part highlight chip
- **Remotion** 2D: layered SVG plates with staggered translateY separation + leader lines; true 3D explode = @remotion/three (high)
- **best-fit** hardware/product teardowns, "what's inside X"
- **difficulty** 2 · **render cost** med (2D) / high (3D)

### S6 · card 10 — cosmic-scale (مقیاس کیهانی)
- **family** science/infographic-3D
- **recipe** deep-space gradient, glowing star sphere vs tiny comparison dot, "1,300,000×" stat lockup, scale ladder chips (SUN), slow zoom-out reveal
- **Remotion** 2D: radial-gradient bodies + soft glow, zoom-out via interpolate; starfield procedural dots
- **best-fit** astronomy/size-scale facts, "how big is X"
- **difficulty** 1 · **render cost** low

### S7 · card 15 — glass-icons (آیکون‌های شیشه‌ای)
- **family** display/3D · UI/app
- **recipe** frosted-glass rounded squares floating over gradient field; soft inner highlight edge; tool cards ("Design — Mockups from one sentence"); gentle float loops
- **Remotion** 2D CSS: backdrop-filter blur + 1px inner border rgba(255,255,255,.35) + float keyframes
- **best-fit** app/tool roundups, feature lists, UI promos
- **difficulty** 1 · **render cost** low

### S8 · card 14 — data-city (شهر داده‌ها)
- **family** finance/data · science/infographic-3D
- **recipe** dark navy field, vertical bar "skyline" (glowing tops), value chips on each bar, weekday axis, "+3.5×" delta chip, horizon glow
- **Remotion** 2D CSS/SVG: bars grow via spring stagger; glow = box-shadow; delta chip pop
- **best-fit** usage/analytics stories, comparisons over time
- **difficulty** 1 · **render cost** low

### S9 · card 13 — size-row (صفر مقایسه اندازه‌ها)
- **family** science/infographic-3D · finance/data
- **recipe** white/soft bg; silhouettes lined up smallest→largest with size chips (Human 1.7 m / Car 4.5 m / Whale 24–30 m); hero subject slides in last; scale labels
- **Remotion** 2D SVG silhouettes (procedural paths) + measure-line chips; slide-in springs
- **best-fit** "how big/long/fast is X", animal/vehicle/object facts
- **difficulty** 1 · **render cost** low

### S10 · card 18 — toy-box (جعبه اسباب‌بازی فیزیک)
- **family** kids/playful
- **recipe** pastel physics playground: toy blocks, ball, ramp; bouncy motion; chalk-like annotations; cream/wood background
- **Remotion** 2D CSS shapes with bounce easing (spring, overshoot config); simple physics hand-keyed
- **best-fit** physics/finance metaphors, kids explainers
- **difficulty** 2 · **render cost** med

### S11 · card 17 — globe-routes (مسیرها روی کره زمین)
- **family** history/map
- **recipe** dark-blue globe, glowing dotted arc routes with node pins (Farm→Roastery→You), distance banner ("≈ 9,000 km"), stage chips
- **Remotion** 2D: SVG orthographic circle + dot-matrix continents + dashed arc dash-offset animation; 3D globe spin = @remotion/three (high)
- **best-fit** supply chains, travel, trade history (sibling of histmap F12)
- **difficulty** 2 (2D) / 3 (3D) · **render cost** med

### S12 · card 16 — isometric-cutaway (برش ایزومتریک)
- **family** display/3D · UI/app
- **recipe** isometric building/room cutaway with floor plates stacked in z; time chips on floors ("Bake 10:00 AM"); warm pastel palette; camera pans down through floors
- **Remotion** 2D: isometric CSS transforms (rotateX/rotateZ) or SVG iso polygons; floor stagger; "day inside" chip sequence
- **best-fit** process tours, facilities, "a day inside X"
- **difficulty** 2 · **render cost** med

### S13 · card 21 — turntable (پایه چرخان محصول)
- **family** display/3D
- **recipe** product on pedestal, slow 360 turntable, spec callouts with leader lines (BRAND PUMP / 200 ML), dark studio gradient, rim light
- **Remotion** real turntable = @remotion/three (object + lights); flat product = CSS rotateY illusion
- **best-fit** product showcases, packaging, hardware
- **difficulty** 3 · **render cost** high (3D) / med (2D illusion)

### S14 · card 20 — neon-grid (شبکه نئونی)
- **family** retro/gaming
- **recipe** synthwave grid horizon, neon magenta/cyan outlines, chrome sunset, list rows as glowing terminals ("Cloud streaming"), scanline overlay
- **Remotion** 2D CSS: perspective grid via transform + gradient glow text; scanlines repeating-linear-gradient
- **best-fit** gaming/tech-future, retro lists
- **difficulty** 1 · **render cost** low

### S15 · card 19 — earth-layers (لایه‌های اعماق زمین)
- **family** science/infographic-3D
- **recipe** vertical cutaway (surface→crust→mantle→core), depth chips ("-12,262 m"), drill-line progressing downward, strata bands with depth labels
- **Remotion** 2D SVG strata + drill line stroke animation + depth counter
- **best-fit** geology/depth scales, "how deep have we dug"
- **difficulty** 1 · **render cost** low

### S16 · card 24 — blueprint (نقشه فنی آبی)
- **family** science/infographic-3D (drafting)
- **recipe** blueprint navy bg, white technical linework, dimension arrows, exploded schematic (pin tumbler), spec table chip (PIN NO. / HEIGHT)
- **Remotion** 2D SVG line-drawing with stroke-dashoffset "draw-on", dashed guides, mono font
- **best-fit** mechanisms/how-it-works, engineering
- **difficulty** 1 · **render cost** low

### S17 · card 23 — whiteboard (وایت‌بورد مارکری)
- **family** hand-drawn/3D-hybrid
- **recipe** whiteboard bg, marker strokes (black + one accent red), hand-drawn boxes/arrows, funnel steps (ATTENTION→TRUST→SALE), handwriting-style type
- **Remotion** 2D SVG path draw-on (dashoffset) + slight stroke wobble; marker font
- **best-fit** teaching funnels, frameworks, meeting recaps
- **difficulty** 1 · **render cost** low

### S18 · card 22 — paper-craft (کارتونی کاغذی)
- **family** hand-drawn/3D-hybrid · kids/playful
- **recipe** layered paper cut-out scene (sky, hills, hive), folded-paper feel via gradients+shadows, step chips ("2. Store it in wax cells"), gentle parallax
- **Remotion** 2D: SVG paper layers + drop-shadow layering + parallax translate; step chip pops
- **best-fit** nature/steps explainers, kids stories
- **difficulty** 1 · **render cost** low

---

## S19–S54 (NEW, cards 25–60)

### S19 · card 25 — vintage-collage (کلاژ نشریه دست‌ساز)
- **family** collage · hand-drawn
- **recipe** aged paper bg; torn newspaper strips; cut-out vinyl record + torn photo blocks; red/black masthead type ("THE RISE OF VINYL"); tape corners; halftone dots
- **Remotion** 2D CSS/SVG: gradient paper + procedural halftone (radial-gradient dots) + jagged clip-path tears; strips spring in with ±2° rotate
- **best-fit** history retrospectives, music/fashion eras, biography
- **difficulty** 2 · **render cost** low

### S20 · card 26 — comic-panels (قاب‌های کمیک)
- **family** hand-drawn
- **recipe** comic page grid; halftone-yellow burst panel; bold outline art ("CRASH!"); ink borders; onomatopoeia lockups
- **Remotion** 2D SVG: panel grid + burst polygon + halftone pattern fill; scale-bounce on onomatopoeia
- **best-fit** action/drama beats, sports moments, story sequences
- **difficulty** 1 · **render cost** low

### S21 · card 27 — vintage-map (نقشه کاغذ کهنه)
- **family** history/map
- **recipe** aged parchment map, expedition route line with date chips ("DEC 17, 1930"), compass rose, type header ("Around the World")
- **Remotion** 2D SVG: parchment gradient + procedural coast paths; dashed route draw-on; date chips at nodes
- **best-fit** exploration history, biography timelines (histmap F12 sibling)
- **difficulty** 1 · **render cost** low

### S22 · card 28 — timeline (خط زمانی)
- **family** history/map · finance/data
- **recipe** vertical rail on dark green bg; event cards with year chip (1973 / 1992), icon tail, connector dots; card slide-in per beat
- **Remotion** 2D CSS: rail + cards staggered springs; year chips in accent
- **best-fit** company/history arcs, "how X evolved"
- **difficulty** 1 · **render cost** low

### S23 · card 29 — icon-stats (آمار با آیکون)
- **family** science/infographic-3D · finance/data
- **recipe** white bg, huge stat ("1 IN 3"), pictogram grid where N of M icons fill with accent red; caption line
- **Remotion** 2D SVG: pictogram rows fill sequentially (stagger); counter for the ratio
- **best-fit** health/social stats, survey facts
- **difficulty** 1 · **render cost** low

### S24 · card 30 — investigation-pinboard (تابلوی سرخ‌ها)
- **family** history/map
- **recipe** corkboard with pinned photos/notes, red string connections, evidence chips ("11:24 PM", "INSIDE JOB?" stamp), desk-lamp vignette
- **Remotion** 2D CSS/SVG: photo frames with pin dots; SVG string bezier curves draw-on; stamp rotate-slam
- **best-fit** mystery/true-crime narratives, investigation breakdowns
- **difficulty** 2 · **render cost** med

### S25 · card 31 — storybook (کتاب داستان)
- **family** hand-drawn · kids/playful
- **recipe** soft gradient night sky, gentle illustrated animal character, warm grain, caption line at bottom, page-turn transitions
- **Remotion** 2D SVG illustration layers + grain overlay; page-turn = rotateY half-flip on a paper plane (CSS perspective)
- **best-fit** calm storytelling, kids content, brand fables
- **difficulty** 2 · **render cost** low

### S26 · card 32 — pixel-adventure (ماجراجویی پیکسلی)
- **family** retro/gaming · kids/playful
- **recipe** 8-bit side-scroller world; pixel hero walks; HUD chips (level, coins); chunky palette; CRT scanline optional
- **Remotion** 2D canvas-in-Remotion: procedural pixel sprites (fillRect grids) + tile scroll; HUD DOM chips
- **best-fit** gamified explainers, progress/journey metaphors
- **difficulty** 2 · **render cost** med

### S27 · card 33 — terminal (ترمینال)
- **family** retro/gaming · tech
- **recipe** full-black terminal; phosphor-green mono text boot log; status rows with ✓/✗ (weak vs strong password); blinking cursor; scan glow
- **Remotion** 2D DOM: mono font, typed line reveal (per-char opacity), row color states
- **best-fit** security/tech stories, "how the hack worked"
- **difficulty** 1 · **render cost** low

### S28 · card 34 — swiss-grid (شبکه‌بندی سوایسی)
- **family** science/infographic-3D (typographic)
- **recipe** strict Swiss poster grid; giant number ("73%"), two-color blocks (red/blue), tiny caption field, generous whitespace
- **Remotion** 2D CSS grid; number counts up; blocks slide on grid lines
- **best-fit** bold single-stat statements, poster-style brand beats
- **difficulty** 1 · **render cost** low

### S29 · card 35 — math-canvas (بوم ریاضی)
- **family** science/infographic-3D
- **recipe** dark slate; chalk-style formula (A = P(1 + r) with n/t exponents via tags); plotted growth curve with two endpoint chips; axis ticks
- **Remotion** 2D SVG: path draw-on curve + formula typeset with super/sub tags; endpoint chips pop
- **best-fit** finance/interest explainers, "the math behind X"
- **difficulty** 2 · **render cost** low

### S30 · card 36 — football-tactics (تخته تاکتیک فوتبال)
- **family** kids/playful · sports
- **recipe** green pitch top-down; player pucks with pass-path arrows; "GOAL" slam lockup; coach-board arrows animate; timer chip
- **Remotion** 2D SVG: pitch lines + puck nodes; dashed arrow dash-offset runs; GOAL scale-slam
- **best-fit** sports tactics breakdowns, play-by-play
- **difficulty** 1 · **render cost** low

### S31 · card 37 — market-board (تابلوی بازار)
- **family** finance/data
- **recipe** black board; dotted scatter path rising then breaking; red "-28%" drop chip with glow; "WHY PRICES CRASH" header; candle hints
- **Remotion** 2D SVG: dot path progressive reveal; drop chip shake+red; grid dots faint
- **best-fit** market/econ explainers, price stories
- **difficulty** 1 · **render cost** low

### S32 · card 38 — quiz-countdown (مسابقه با شمارش معکوس)
- **family** quiz/competition
- **recipe** orange quiz card: question line, option rows, countdown ring at top, correct row ticks green; timer pressure feel
- **Remotion** 2D DOM: option rows stagger; ring stroke-dashoffset counts down; tick spring
- **best-fit** audience quizzes, engagement loops
- **difficulty** 1 · **render cost** low

### S33 · card 39 — top5-countdown (شمارش معکوس ۵ برتر)
- **family** quiz/competition · data
- **recipe** dark navy; big "#1" numeral + mountain silhouette; rung dots on right; "EVEREST 8,848 m" chip; items reveal 5→1
- **Remotion** 2D SVG: numeral slam per item; dot rungs fill; silhouette paths procedural
- **best-fit** rankings, "top 5" lists
- **difficulty** 1 · **render cost** low

### S34 · card 40 — tier-list (جدول رتبه‌بندی)
- **family** finance/data · quiz
- **recipe** dark list rows labeled S/A/B/C/D with colored tags; item icons drop into rows; "ADD A NOTE" affordance
- **Remotion** 2D DOM rows; items spring-drop into assigned rows
- **best-fit** rankings/verdicts, review formats
- **difficulty** 1 · **render cost** low

### S35 · card 41 — chat-story (داستان چت)
- **family** UI/app
- **recipe** messenger UI: header (name · Online), grey/green bubbles, typing indicator, read state; story unfolds bubble by bubble
- **Remotion** 2D DOM chat bubbles; typing dots loop; bubble spring-in
- **best-fit** dialogue anecdotes, customer stories, chat reenactments
- **difficulty** 1 · **render cost** low

### S36 · card 42 — vs-comparison (مقایسه دونفره)
- **family** finance/data · quiz
- **recipe** diagonal split orange/red; "CAT VS DOG" lockup with VS coin; mirrored stat rows (sleep, speed, lifespan)
- **Remotion** 2D CSS: diagonal clip-path halves; rows slide from each side; VS coin spin-slam
- **best-fit** head-to-head comparisons
- **difficulty** 1 · **render cost** low

### S37 · card 43 — myth-or-fact (باور غلط یا واقعیت)
- **family** quiz/competition · science
- **recipe** grey gradient bg; quote card ("You only use 10% of your brain."); red rubber stamp "MYTH" slams rotated; FACT variant green
- **Remotion** 2D: card spring-in; stamp scale-slam with -8° rotate + grain
- **best-fit** debunk segments, myth busting
- **difficulty** 1 · **render cost** low

### S38 · card 44 — step-recipe (دستور پخت مرحله‌ای)
- **family** UI/app · food
- **recipe** warm wood bg; top ingredient chips (EGGS/BUTTER/SALT/PEPPER); pan illustration; step card bottom ("STEP 2/3 — POUR INTO HOT BUTTER") with timer ring
- **Remotion** 2D SVG pan/stove shapes; step card slide; ring countdown
- **best-fit** recipes, stepwise how-tos, assembly guides
- **difficulty** 1 · **render cost** low

### S39 · card 45 — cinematic-quote (نقل‌قول سینمایی)
- **family** cinematic · interview/social-frames
- **recipe** near-black room gradient; serif italic quote with one accent word in gold ("tree"); thin rule + small attribution; dust grain; slow fade
- **Remotion** 2D CSS: serif-italic lockup, letter-fade reveal, grain overlay
- **best-fit** quote cards, reflective closers
- **difficulty** 1 · **render cost** low

### S40 · card 46 — news-desk (میز خبر فوری)
- **family** interview/social-frames
- **recipe** broadcast frame: LIVE chip, clock/weather widget, anchor silhouette, lower-third red band ("BREAKING / NEW AI MODEL"), ticker
- **Remotion** 2D DOM: broadcast chrome widgets; lower-third slide; ticker translate loop
- **best-fit** announcement parodies, rapid-news explainers
- **difficulty** 2 · **render cost** med

### S41 · card 47 — podcast-clip (برش پادکست)
- **family** interview/social-frames
- **recipe** show card ("EP 123 — THE AI CREATOR SHOW"); HOST top frame, GUEST lower frame; waveform strip; caption chips
- **Remotion** 2D DOM frames + procedural waveform bars
- **best-fit** podcast repurposing, two-voice clips
- **difficulty** 1 · **render cost** low

### S42 · card 48 — shorts-caption (زیرنویس کوت‌بند)
- **family** interview/social-frames
- **recipe** blurred face-cam bg; giant stacked caption words with ONE highlighted word in yellow ("ONE THING"); word-pop rhythm
- **Remotion** 2D DOM: word-per-line stack; active word scale+color swap synced to word timings
- **best-fit** punchy talking-head shorts (v37/v55 adjacency)
- **difficulty** 1 · **render cost** low

### S43 · card 49 — synced-subtitle (زیرنویس هم‌گام)
- **family** interview/social-frames
- **recipe** character bg with bokeh; one speech bubble containing the spoken line, active word tinted ("the first week was honestly terrible")
- **Remotion** 2D DOM bubble; karaoke tint via word timings
- **best-fit** casual vlog captions, dialogue clips
- **difficulty** 1 · **render cost** low

### S44 · card 50 — on-video-annotation (نشان‌گذاری روی ویدیو)
- **family** UI/app
- **recipe** screen-capture style bg; floating callout chip with pointer line ("Note streak: 42 days"); soft shadow; chip follows target
- **Remotion** 2D DOM chip + SVG leader line; chip tracks a keyframed anchor
- **best-fit** app walkthroughs, feature callouts
- **difficulty** 1 · **render cost** low

### S45 · card 51 — pop-up-intro (نوار معرفی پاپ‌آپ)
- **family** interview/social-frames
- **recipe** bokeh bg; avatar chip; lower bar slides in with name + role; handle tag top-right
- **Remotion** 2D DOM: bar slide+settle spring; avatar ring; role line fade
- **best-fit** guest intros (USE ONLY with owner-confirmed identity — R2/identity-truth rule)
- **difficulty** 1 · **render cost** low

### S46 · card 52 — headline-poster (پوستر تیتر خبری)
- **family** interview/social-frames
- **recipe** newspaper app frame; bold headline with highlighted phrase; floating reader avatar with reaction chip ("WAIT, WHAT?")
- **Remotion** 2D DOM poster; highlight marker sweep; avatar pop
- **best-fit** news-react formats, headline breakdowns
- **difficulty** 1 · **render cost** low

### S47 · card 53 — double-frame (قاب دوبلفه)
- **family** UI/app · interview/social-frames
- **recipe** letterboxed inner video; top bubble caption ("Are you awake? It's urgent!"); gradient progress bar bottom; phone-status faux header
- **Remotion** 2D DOM: inner crop frame + bubble + gradient bar; platform-safe zones respected
- **best-fit** storytime clips, text-message dramas
- **difficulty** 1 · **render cost** low

### S48 · card 54 — scrapbook-collage (کلاژ استیگری)
- **family** collage · hand-drawn
- **recipe** kraft bg; sticker pack (star, heart, coffee); washi tape strip ("STUDY WITH ME"); doodle annotations; photo corners
- **Remotion** 2D CSS/SVG stickers + tape gradients; elements plop-in with rotation wobble
- **best-fit** study-with-me, cozy routines, diary edits
- **difficulty** 1 · **render cost** low

### S49 · card 55 — glitch-pack (بسته گلیج)
- **family** retro/gaming · tech
- **recipe** near-black patch-notes card; RGB-split glitch bursts on the title ("NEW UPDATE v1.2"); scanline slice jumps; mono footer
- **Remotion** 2D CSS: text-shadow RGB split keyframes + clip-path slice jitter (deterministic, seeded)
- **best-fit** update announcements, tech drama beats
- **difficulty** 1 · **render cost** low

### S50 · card 56 — cinematic-doc (مستند سینمایی)
- **family** cinematic
- **recipe** dusk lighthouse scene, volumetric beam sweep, slow drift; wide title type; film grain; letterbox
- **Remotion** 2D SVG scene layers + beam gradient rotate; grain; letterbox bars — true volumetrics would be three.js (high)
- **best-fit** reflective documentary opens
- **difficulty** 2 · **render cost** med

### S51 · card 57 — vhs-cam (VHS دوربین)
- **family** retro/gaming
- **recipe** camcorder chrome (PLAY/REC badges, battery), timestamp ticking, chroma bleed, tracking noise bands, vignette
- **Remotion** 2D CSS: mono timestamp ticking with comp time; noise bands via seeded displacement overlay; chroma shift on text
- **best-fit** nostalgia pieces, "found footage" intros
- **difficulty** 1 · **render cost** low

### S52 · card 58 — shadow-puppets (عروسک‌های سایه‌ای)
- **family** hand-drawn
- **recipe** warm stage backlight; black silhouette puppets (camel/rider); cloth frame edges; caption strip
- **Remotion** 2D SVG silhouette paths; jointed puppet via nested rotate transforms; beam gradient
- **best-fit** fables, folk stories, calm storytelling
- **difficulty** 2 · **render cost** med

### S53 · card 59 — messenger-POV (زمان تصویری)
- **family** UI/app
- **recipe** character avatar POV with chat bubble overlay ("They loved it! I think I live here now."), online badge, typing state; soft bokeh bg
- **Remotion** 2D DOM overlay on still/footage; bubble spring; badge pulse
- **best-fit** first-person diaries, travel/relationship micro-stories
- **difficulty** 1 · **render cost** low

### S54 · card 60 — rubber-hose (کارتون دست‌ساخت لاستیکی)
- **family** hand-drawn · retro
- **recipe** 1930s B&W cartoon; rubber-hose limbs (curved tube arms), bouncy squash-stretch walk; film scratches; iris-in/out circle wipes
- **Remotion** 2D SVG: tube limbs via quadratic curves with per-frame bend; squash-stretch scale keyframes; scratch overlay seeded; iris circle clip-path
- **best-fit** retro gags, vintage brand skits
- **difficulty** 3 · **render cost** med

---

## X5 — COVERAGE MAP (wide-spectrum rule)

| content order (no style given) | propose top-3 (numbered, plain language in owner-facing wording) |
|---|---|
| science / bio | 1 body-glow (S1) · 2 earth-layers (S15) · 3 cosmic-scale (S6) |
| product / tech | 1 exploded-parts (S5) · 2 turntable (S13) · 3 blueprint (S16) or glass-icons (S7) for app/product UI |
| data / finance | 1 data-city (S8) · 2 size-row (S9) · 3 toy-box bars (S10) or market-board (S31) |
| geo / history | 1 low-poly-atlas (S4) · 2 globe-routes (S11, sibling of histmap F12) · 3 vintage-map (S21) |
| edu / explainer | 1 cartoon-infographic (S3) · 2 whiteboard (S17) · 3 paper-craft (S18) |
| kids | 1 claymation (S2) · 2 paper-craft (S18) · 3 cartoon-infographic (S3) |
| retro / gaming | 1 neon-grid (S14) · 2 pixel-adventure (S26) · 3 vhs-cam (S51) |
| UI / app | 1 isometric-cutaway (S12) · 2 glass-icons (S7) · 3 on-video-annotation (S44) |
| quote / reflective | 1 cinematic-quote (S39) · 2 storybook (S25) · 3 shadow-puppets (S52) |
| interview / talking clips | 1 shorts-caption (S42) · 2 synced-subtitle (S43) · 3 podcast-clip (S41) |

**Propose-3 protocol (permanent)** — when the owner orders explainer/edu/science/product/
finance/kids content WITHOUT a style: pick the matching coverage row, propose the top-3 fits
(numbered, plain language, no internal codes in the owner-facing message); owner picks, or
AUTO proceeds with the logged reason (fit score + row reference).

**Worked example (this phase, EDIT#5)**: transcript contained numbers (36 / 15 / 2 o'clock) →
variant B inserts built from the finance/data row (S8 data-city adaptation: dark stat card,
big numeral, accent underline, bar motif). Recipe = procedural only; 0 PDF pixels used.

---

## X6 — GENRE_INDEX coupling

GENRE_INDEX rows for explainer / edu / science / product / finance / kids genres now point to
"F20 catalog (propose 3 via coverage map)" — see GENRE_INDEX.md v56 update.

## Coverage gap log

- Cards 1–6: **absent from PDF** (carousel pages 1/11 & 11/11 not provided). If the owner
  supplies them later, ingest as S55+ with the same recipe extraction (v1 IDs untouched).
- Card count expectation "~24–30" vs actual 54: the catalog covers MORE than the earlier
  screenshot set (7–24); all 30 extra cards (25–60) ingested as NEW S19–S54.
