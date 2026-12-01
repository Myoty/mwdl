# My Wife is the Dark Lord: Companion Site

A static companion website for **My Wife is the Dark Lord**, an interactive fantasy roleplay on OOC. It is built as a royal chronicle hiding a second narrative: ivory, gold and wedding flowers on the surface, with burgundy, black and a Dark Lord's crown underneath.

You need no build step or framework. Push the folder to a GitHub Pages branch and it runs as is.

```
index.html        Home: hero intro, premise, "three rooms", scenarios, cast, memorial
scenarios.html    The two starting scenarios, plus a side-by-side comparison
characters.html   Grouped roster with profile dialogs and identity switching
kingdom.html      Setting, peoples, institutions, location gallery with lightbox
chronicle.html    The Hidden History (gated behind a wax-seal reveal)
gallery.html      Filterable masonry gallery with a keyboard-navigable viewer
css/style.css     All styles
js/data.js        ALL lore: characters, scenarios, locations, chronicle, gallery
js/main.js        Shared engine: header, spoiler seal, particles, reveals, dialogs
js/pages.js       Page renderers
assets/           Images (see the image list below). Every slot has a fallback.
.nojekyll         Tells GitHub Pages to serve files as-is
```

To preview locally, run `python3 -m http.server` in this folder and open `http://localhost:8000`. Opening the HTML files directly also works in most browsers.

---

## How it works

### The spoiler seal
A wax seal in the header lets visitors choose how much to see:

| Level | Name | What it reveals |
|---|---|---|
| I | **The Public Chronicle** | What the kingdom believes, plus the premise the title gives away (Mia was the Dark Lord). |
| II | **Whispered Secrets** | Mendax was a construct she controlled. Lilith is Demi. Their orphanage childhood and Demi's feelings. |
| III | **The Hidden History** | **Verity.** Mia herself was a manufactured identity worn by a woman named Verity. Also the workshop, how the war was steered, and character-specific evidence. |

- Content above the visitor's level is **never written into the DOM**, so alt text, captions, tooltips and mobile layouts can't leak it.
- At level I, Mendax and Lilith appear as separate "Figures of the War". From level II they fold into Mia's and Demi's profiles as switchable identities (Mia ↔ Mendax, Demi ↔ Lilith). Demi's profile also gets a **height comparison** at the correct relative scale.
- **Verity exists only at level III.** Below that, the name never appears in the rendered page (tested on every page, inside opened profiles and in the gallery viewer). At level III she becomes a third identity in Mia's profile, with her own wine-and-lavender theme and falling-charm particles. Level II's childhood timeline entries are rewritten to name her, and the Hidden History's identity section becomes "Two people, five faces". Level II deliberately reads as the whole truth until level III pulls the floor out.
- Her record in `data.js` is `formOnly`, so she never appears on the roster as a separate person. Chronicle entries can carry an `l2` override (title and text used at level III).
- Visiting the Hidden History at level I shows a sealed letter. Clicking the seal breaks it and raises the level.
- The default for new visitors is `config.defaultSpoilerLevel` in `js/data.js`.
- This is a reading preference, not security. Everything in `data.js` can be read by anyone.

### Scenario preference
On the Scenarios page visitors can "Choose this beginning". This only changes how the site describes the kingdom (for example, fresh vs. weathered graves and the capital's state of reconstruction). It does not start the roleplay.

### Play links
No links are invented. Fill in `config.playLinks` in `js/data.js`:
```js
playLinks: { main: 'https://…', hollow: 'https://…', ever: 'https://…' }
```
Empty links render as disabled "· Soon" buttons.

### Undefined names
The kingdom, capital and religion have no names yet. They're placeholders in `config` (`'the Kingdom'`, `'the Capital'`, `'the Church'`). Replace them once they're settled.

### Animation & eye candy
- **Hero:** the title assembles letter by letter, the dark half slides in along a gold seam, and the six-line premise reveals itself line by line, ending on a flicker. It includes ivory petal fall on the light side, rising embers on the dark side, mouse parallax on the hero figures, and a gold sparkle cursor trail. Returning visitors get a faster version, and there's a Skip button.
- **Dusk premise:** the section's colour fades from ivory to burgundy-black as you scroll. A crown-shaped shadow grows beneath the wedding rings, and "happily ever after" gets struck through.
- **Lit quote:** the thematic line lights up word by word as you scroll.
- **Canvas particle fields** in six modes: `petals`, `embers`, `motes`, `ash`, `violet`, and `roses` (crimson petals that turn black *before* they reach the ground, in the Demi rehearsal section).
- 3D tilt and shine on character cards, a circular wipe between identities, a breaking wax seal, a self-drawing gold divider, a timeline spine that grows as you scroll, the memorial's headstones appearing one by one, a cast marquee, and parallax ornaments.
- The Graveyard stays deliberately still: no particles, muted colours, quiet copy.
- `prefers-reduced-motion` is respected throughout. Everything is shown immediately and nothing loops.

### Missing images
Every image slot renders a gold-hatched placeholder labelled with its filename until you add the file. Floating ornaments and hero figures simply hide while they're missing. To see which images are still outstanding, browse the site.

---

## Image list

### Shared style block
Prepend this to every prompt below (it's the established style lock):

> *Japanese anime character illustration, mature high fantasy, visual style influenced by The Rising of the Shield Hero (grounded fantasy equipment, recognisable fantasy roles, believable armour and clothing) and Frieren: Beyond Journey's End (restrained palettes, quiet emotional atmosphere, elegant restrained magic). Clean controlled linework with deliberate line-weight variation, defined cel shading, carefully controlled highlights, expressive anime faces, believable adult anatomy, grounded medieval clothing construction, readable material differences. No photorealism, no 3D rendering, no gacha clutter, no excessive bloom, no modern clothing.*

**Formats:** "Transparent PNG" means a cut-out on alpha. Character website assets are cropped around the upper thigh with headroom. Keep species features (horns, ears, tails) fully inside the frame.

| Format | Size | Notes |
|---|---|---|
| Character asset | 1536×2048 PNG, transparent | 3:4, figure cropped mid-thigh, centred, head near the top third |
| Hero figure | 1536×2048 PNG, transparent | 3:4, figure anchored to the bottom edge |
| Environment / CG / scenario | 1920×1080 JPG | 16:9 |
| Emotion module | 1536×2048 PNG | 3:4, simple soft background or transparent |
| Ornament | 1024×1024 PNG, transparent | isolated object, soft contact shadow only |
| Chibi | 1024×1024 PNG | 1:1, simple pale background |
| Webtoon strip | 900×2400 PNG | 9:24, vertical panels |

---

### 1. Key art & hero (`assets/key/`)

**`hero-mia.png`** · Transparent PNG, 3:4, anchored at the bottom · Home hero, left (light) side · Public
> Mia, a graceful human woman in her mid-to-late twenties with immaculately kept pale golden hair and soft blue-green eyes, shown from the knees up and turned slightly towards the viewer with a warm, gentle smile. She wears white and cream healer's attire with antique-gold embroidery and pale blue accents, and a slim gold wedding band, and holds a small bouquet of white medicinal flowers against her chest. Her posture is graceful and her expression is sincerely loving and carefully composed. Soft, warm rim light from the left. Nothing sinister about her. Transparent background.

**`hero-mendax.png`** · Transparent PNG, 3:4, anchored at the bottom · Home hero, right (dark) side · Public
> Mendax the Tortured, an enormous artificial Dark Lord, shown from the waist up and looming forward, filling the frame. He has an elongated, seemingly masculine silhouette in oppressive blackened jagged armour, rusted chains draped across the chest, distressed crimson fabric, and an exaggerated distorted iron crown on a faceless helmet. Two burning crimson eyes glow inside a black void where the face should be. Restrained black smoke and magical energy seep from the gaps in the armour, and there is no flesh anywhere. He is horrifying, not handsome, and deliberately theatrical, as if designed to be the most villainous figure imaginable. Crimson underlighting. Transparent background.

**`key-visual.jpg`** · 16:9 · Gallery "Key Art" · Public
> Promotional key visual split diagonally. The left two-thirds is warm ivory and gold: Mia in bridal ivory and antique gold, smiling tenderly over her shoulder, with white petals falling. The right third is abyssal black and burgundy: the towering black silhouette of Mendax with a distorted crown and crimson eyes, rusted chains trailing. A thin gold seam divides the halves, and a few petals cross it, turning dark as they pass into the black. Leave space in the upper centre for the title. Elegant, romantic and ominous rather than horror.

**`scenario-hollow.jpg`** · 16:9 · Scenario I card and page · Public
> Scenario art for "A Hero's Hollow Victory". It is dusk over a medieval fantasy capital in early reconstruction: pale stone and timber buildings under scaffolding, victory banners in burgundy and gold strung across half-repaired streets, and smoke still rising from distant hills. On a nearby hillside, rows of freshly dug graves have white flowers laid on them. The palace stands lit on its hill. The palette is burgundy dusk, ash grey and warm lantern gold. The mood is a celebration that feels hollow. No people in the foreground.

**`scenario-ever.jpg`** · 16:9 · Scenario II card and page · Public
> Scenario art for "Happily Ever After". It is golden morning over the same capital years later, fully rebuilt and prosperous: flower boxes, busy multicultural market streets, new stone weathered to match the old, and the ivory palace bright on its hill with burgundy-and-gold banners. In a quiet corner of the frame, a single pressed white flower lies on an open diary on a windowsill. The palette is woodland green, warm gold and chapel ivory. It is peaceful and genuinely happy, with only that one hint of a secret.

**`og-card.jpg`** · 1200×630 · Social sharing preview · Public
> Wide symbolic composition on dark burgundy-black. Two gold wedding rings rest on ivory silk beside a white medicinal flower, and behind them looms the large faint shadow of a distorted, jagged Dark Lord's crown. Leave room on the left for the title text. Antique gold, ivory and burgundy.

### 2. Characters (`assets/characters/`)
All transparent PNG, 3:4, cropped around the upper thigh. Use the approved references and do not redesign anyone.

**`verity.png`** · Revelation (level III)
> Verity, a human woman in her mid-to-late twenties with a slender, ordinary adult physique. She has plum-black hair with an uneven fringe, unconventional braiding and lavender-dyed sections, expressive amber eyes and a distinctive, slightly crooked smile. Her facial features are individual, not generic anime beauty. She wears eccentric medieval fantasy clothing: an oversized wine-coloured coat covered in hand-embroidered motifs, mismatched buttons and jewellery, unusual handmade charms, asymmetrical layers, patterned stockings and worn boots. She stands with one hand on her hip and the other mid-gesture, as if about to explain something wonderful. She is strange, joyful and authentic, not sinister. She must read as clearly a *different-looking* woman from Mia: rougher, odder and more alive.

**`mia.png`** · Public
> Mia, a human woman in her mid-to-late twenties. She has immaculately maintained pale golden hair, soft blue-green eyes and delicate, harmonious facial features. She wears white and cream healer's robes with antique-gold embroidery, pale blue accents and an elegant healing pendant, and holds a refined slender healing staff with a gold head. Her posture is graceful, her expression gentle and her smile reassuring. She is convincingly the perfect compassionate fantasy heroine, with no sinister hints.

**`mendax.png`** · Public (it's his public portrait)
> Mendax the Tortured, an enormous artificial construct with a seemingly masculine but unnaturally elongated silhouette. He wears oppressive blackened jagged armour, rusted chains, distressed crimson fabrics and long tattered robes, with an exaggerated distorted crown on a faceless helmet and burning crimson eyes in a void. Restrained black smoke comes from the gaps, with magical energy instead of flesh. He is grotesque and imposing, not a handsome demon king. The framing should show his scale: shoulders and crown filling the upper frame.

**`demi.png`** · Public
> Demi, a petite adult sheepkin woman (about 5'1", 5'3" in boots) with clearly mature adult proportions and refined adult facial features. She has a cool pale ivory complexion and silver-white hair with pronounced natural curls in an asymmetrical style with decorative braids. She has small rounded backward-curling sheep horns with silver horn rings, soft drooping sheep ears with multiple silver piercings, and a small woolly tail. She wears dark eye makeup, black-plum lipstick and black nails, a fitted black high-collared outfit with angular shoulders, a long charcoal coat, black lace, antique silver hardware and deep plum accents, plus substantial boots with raised soles. She holds an administrative ledger against her hip and gives the viewer a professionally attentive, mildly sardonic look. She is dignified, not cutesy.

**`lilith.png`** · Public (as the Grand Vizier; her identity is not revealed by the image)
> Lilith, Grand Vizier of the Dark Lord, about 190 cm tall excluding horns, with long statuesque adult proportions. She has an unnaturally pale porcelain complexion, enormous flowing obsidian-black hair and crimson eyes with horizontal goat-like pupils. Huge ridged horns sweep outward and upward to sharp tapering points, fitted with antique silver, and she has angular goat-like ears. She wears angular black makeup and black lipstick, a towering collar with sharply structured shoulders, and elegant black and crimson embroidered robes with occult geometric motifs, ceremonial chains and crimson gemstones. She holds a commanding ceremonial sceptre. The look draws on Baphomet and occult high-priestess imagery, as a sophisticated demonic aristocrat. No animal head, no bat wings, no succubus styling. Her face should be subtly similar to Demi's but hard to recognise.

**`alexa.png`** · Public
> Alexa, a wolfkin woman in her early thirties, tall, muscular and athletic, with strong shoulders and limbs. She has an auburn practical ponytail, brown wolf ears and a substantial tail, golden-brown eyes, strong facial features and a small healed scar through one eyebrow. She wears silver plate armour over burgundy padded garments and a military half-cloak, with a longsword at her side and a shield on her arm. She stands forthright and honourable. Do not slim her down into a generic anime heroine.

**`orchidea.png`** · Public
> Orchidea, a mature high elf woman, tall and slender, with long pale lavender hair, long pointed ears, emerald-green eyes and rectangular spectacles. She wears midnight-blue and lavender scholar's robes over a cream blouse and structured waistcoat, with silver geometric and botanical embroidery, and holds a large annotated grimoire bristling with bookmarks. She looks dry, intellectually formidable and faintly distracted, not sinister.

**`lilianna.png`** · Public
> Lilianna, a catkin woman in her mid-to-late twenties with a petite, agile adult build. She has tousled honey-blonde hair, sandy cat ears, a long expressive tail, turquoise-green eyes and freckles. She wears a forest-green jacket, brown leather waistcoat, cream undershirt, fitted trousers, soft boots and an asymmetrical cloak, with small concealed tools at her belt. She has a playful half-smile and a coin flipping between her fingers. She looks approachable, not like a black-clad assassin.

**`hayden.png`** · Public
> Hayden, a human man in his early-to-mid thirties, tall and broad-shouldered, with chestnut-brown hair, hazel eyes, light stubble and a mature, approachable face. He wears a weathered dark blue surcoat over practical steel armour, brown leather gear and a muted red scarf, and rests a long spear on his shoulder. He has an easy, reassuring smile.

**`cinzia.png`** · Public
> Cinzia, a human woman in her mid-to-late forties with a visibly mature face (natural age lines, high cheekbones) and amber-brown eyes. Her dark chestnut hair has silver streaks and is worn in a structured updo. She wears a burgundy aristocratic gown under a structured black velvet outer garment with antique-gold embroidery, a signet ring and tasteful jewellery, and holds a folded state letter. She looks composed, shrewd and quietly formidable. Do not de-age her.

**`kailynn.png`** · Public
> Kailynn, a half-elf woman in her early-to-mid twenties with long rose-gold hair, pale violet eyes, subtly pointed ears and delicate adult features. She wears dusty-rose and ivory gowns with pale sage-green accents, floral embroidery and understated heirloom jewellery, and no crown. She is gentle and earnest, carrying a basket of linen bandages and bread for charity.

**`rosalia.png`** · Public
> Rosalia, a rabbitkin woman in her early-to-mid twenties with shoulder-length chocolate-brown hair in tidy braids and a small ribbon, long upright rabbit ears, a small round tail, hazel eyes and soft adult features. She wears a respectable slate-blue medieval household uniform with a cream apron, understated lace and practical shoes, and holds a breakfast tray with a teapot and a single flower. She looks warm and slightly flustered. Not a maid-café costume.

**`eizan.png`** · Public
> Eizan, an elderly dwarf archbishop, short and broad, with a substantial rounded nose, thick silver eyebrows, warm deep-set eyes and a long carefully groomed white beard. He wears elaborate ivory, antique-gold and muted green ecclesiastical vestments and holds a tall religious staff topped with a sunburst symbol. He looks benevolent, dignified and grandfatherly.

**`euridice.png`** · Public
> Euridice, a dragonkin woman, exceptionally tall with a powerful muscular build. She has a deep crimson-brown complexion with burgundy scales across her cheekbones, forearms and collarbones, swept-back black draconic horns, a heavy scaled tail, charcoal hair with crimson undertones, molten-gold reptilian eyes and subtly clawed hands. She wears weathered blackened-steel armour with crimson fabrics, aged bronze detailing and a damaged former military insignia, and holds a large greatsword grounded point-down. She is proud, disciplined and burdened, formidable rather than monstrous. No wings.

**`cheyanne.png`** · Public
> Cheyanne, a canine kobold woman about 125 cm tall, fully anthropomorphic with a compact adult physique. She has full-body rust-brown fur with cream muzzle and chest markings, a distinctly canine muzzle, large mobile ears (one slightly floppy), expressive eyes and a scruffy tail. She wears brass magnification goggles pushed up on her head, a cream rolled-sleeve tunic, a leather artificer's apron full of tools, pouches and glowing magical components, and reinforced trousers, and holds a half-assembled enchanted mechanism. She reads as an accomplished craftswoman, not a pet, mascot or child. Not reptilian.

**`kael.png`** · Public
> Kael, a human man in his late thirties to early forties, tall, broad and powerful. He has shoulder-length black hair with premature grey streaks, steel-blue eyes, dark stubble and a healed cheek scar. He wears weathered dark steel armour with the heraldic insignia pried off, charcoal and muted navy clothing and a heavy travelling cloak, and carries a plain, substantial sword. He looks weary and principled, a man let down by institutions, not a glamorous edgy antihero.

### 3. Environments (`assets/locations/`)
All 16:9 JPG. Paint them as inhabited, readable spaces with no named characters in frame unless noted.

**`capital.jpg`** · Public
> A wide view of a flourishing medieval fantasy royal capital: pale stone and timber-framed buildings, tiled roofs, narrow streets, towers and cathedral spires, with people of many species going about their day. The royal palace overlooks it from a hill, and fertile farmland, woodland and rolling hills surround it. Subtle differences between older buildings and newer reconstruction show the war's aftermath. Clear morning light. The peace is genuine.

**`palace.jpg`** · Public
> An extensive medieval fantasy palace complex combining defensive walls and towers with comfortable aristocratic wings: warm ivory stone, dark slate roofs, arched windows, courtyards and gardens, and understated burgundy-and-gold heraldic banners. It feels historically layered and genuinely lived in. Late-afternoon light.

**`throne-room.jpg`** · Public
> A dignified royal throne room with pale stone columns, tall arched windows, dark wooden furnishings, a long burgundy carpet and antique-gold details. Two complementary royal seats stand side by side on a low dais. Soft daylight. It conveys legitimacy and authority, not tyranny.

**`council.jpg`** · Public
> A functional royal council chamber: a large dark-walnut table covered with maps, sealed correspondence, legal volumes and ledgers, high-backed burgundy chairs, ivory stone walls and brass candle fittings. A map of the realm hangs on the wall. Warm lamplight.

**`bedroom.jpg`** · Public · *"What she gained"*
> An intimate, lived-in royal bedroom: a four-poster bed with ivory and burgundy bedding, soft curtains, a low fire in the fireplace, personal books stacked on both bedside tables, fresh flowers in a vase, two cups on a tray and a shawl over a chair. Small details show two people sharing a comfortable married life. Warm morning light. Nothing sinister.

**`sitting-room.jpg`** · Public
> Mia's refined private sitting room in warm ivory, pale blue, sage green and antique gold: soft furnishings, a tea service, potted medicinal plants, healing texts, an embroidery hoop and flowers. Hidden among them are a few small eccentric details, such as a tiny theatrical mask on a shelf, a costume sketch tucked under a book and an oddly elaborate puppet-string tassel on a curtain. Gentle afternoon light.

**`demi-office.jpg`** · Public
> A meticulously organised royal household office in charcoal, dark walnut, ivory and muted violet: rows of categorised, labelled ledgers, sealed correspondence, household inventories and perfectly aligned writing tools. A few discreetly macabre or sentimental decorations sit among them: a small raven skull under a glass dome, a pressed black rose, and a faded childhood drawing in a silver frame. Candlelight.

**`gardens.jpg`** · Public
> Expansive royal gardens: flowering hedges, ornamental trees, a stone fountain, a white pavilion, shaded alcoves and beds of medicinal herbs. Formal aristocratic landscaping blends into a quieter, wilder retreat at the edges. Warm, peaceful, inviting late-spring light.

**`tavern.jpg`** · Public
> A comfortable, weathered adventurers' tavern with timber beams, a stone fireplace, mismatched chairs, hanging lanterns and communal tables. In one corner is a well-worn table with carved initials and an old party map pinned above it. The mood is nostalgic warmth on a quiet evening.

**`throne-of-agony.jpg`** · Public
> The Dark Lord's enormous gothic throne chamber: black stone pillars, exaggerated pointed arches, crimson banners, heavy hanging chains, iron braziers and a grotesquely elaborate spiked throne on a high stair. It is almost too perfect a Dark Lord's lair, like something an enthusiast designed, yet coherent and genuinely intimidating. Crimson firelight and deep shadow.

**`fallen-fortress.jpg`** · Public
> The ruined fortress of the Dark Lord after the war: broken towers, breached walls, shattered gothic arches, torn discarded banners and remnants of military occupation. Grass, moss and wildflowers slowly reclaim the stones. Overcast natural light. No supernatural horror, only real physical destruction.

**`graveyard-hollow.jpg`** · Public · used for Scenario I
> The Graveyard of the Fallen just after the war: an extensive memorial cemetery on rolling hills outside the capital, with hundreds upon hundreds of modest new headstones stretching into the distance. Earth is freshly turned, more graves are being prepared, and abundant fresh flowers, ribbons, keepsakes, children's toys and religious tokens lie on the graves. A communal memorial stands for those never found, and the capital is visible far away. Soft grey light. Peaceful, dignified and deeply human. Not haunted, not occult, not gothic.

**`graveyard-ever.jpg`** · Public · used for Scenario II and as the default
> The same Graveyard of the Fallen years later: the hundreds of headstones are weathered, grass has grown over the earth, ribbons have faded, and a few fresh flowers are still left by those who remember. The communal memorial is softened by lichen, and the prosperous capital is visible in the distance under gentle evening light. Peaceful and dignified, with the world moving on but not everyone with it. Not haunted.

**`orphanage.jpg`** · Secret (level II)
> A modest, weathered stone-and-timber orphanage in a provincial town: a small courtyard, simple benches, a vegetable garden, communal living areas visible through open shutters, and a slightly neglected climbing tree with an old rope tied to a branch. Modest beginnings and complicated memories, not misery. Late-summer light.

**`workshop.jpg`** · Revelation (level III)
> A vast secret magical workshop that is part laboratory, part costume atelier and part theatre wing: magical apparatus, enchanted mirrors, bolts of fabric, costume patterns pinned to walls, props, research instruments, sketches and unfinished creations everywhere, decorated with eccentric handmade charms and bunting. At the far end, on a huge frame of chains and scaffolding, stands the colossal inactive armour of Mendax, crown lowered and eyes dark. Warm lamplight on the clutter contrasts with cold shadow around the giant. A deeply personal creative space, not an evil lab.

### 4. Event CGs (`assets/cg/`)
16:9 JPG. The player never has a fixed appearance, so use first-person framing or leave them out of the shot.

**`ordinary-morning.jpg`** · Public · *A Perfectly Ordinary Morning*
> First-person view from bed in the sunlit royal bedroom: Mia enters carrying a breakfast tray with tea, bread, berries and a single white flower, smiling sincerely with her hair loosely tied. Warm morning light through the curtains. Entirely tender and domestic, with no sinister imagery at all.

**`coronation.jpg`** · Public · *The Crowning*
> First-person view from the dais of a grand cathedral during the coronation. Crowds of every species cheer, with petals in the air and burgundy-and-gold banners hanging. Mia, in ivory and gold, kneels radiantly at the front, gazing up with love. The Archbishop's sunburst staff is visible at the edge of frame. Triumphant and luminous.

**`fall-of-mendax.jpg`** · Public · *The Fall of Mendax*
> First-person view charging up the steps of the Throne of Agony. Alexa raises her shield on the left, Hayden levels his spear on the right, Orchidea's spell ignites behind, and Mia raises her healing staff with a protective glow. Ahead, the colossal Mendax rises from his throne with chains swinging and crimson eyes blazing. Classic heroic climax energy.

**`flowers-for-the-fallen.jpg`** · Public · *Flowers for the Fallen*
> Kailynn in a simple dusty-rose dress kneels to lay white flowers at a modest headstone in the vast Graveyard of the Fallen, her head bowed. Endless rows of graves stretch behind her under soft overcast light. Quiet, dignified grief. No supernatural elements.

**`behind-the-dark-lord.jpg`** · Revelation (level III) · *The Woman Behind the Dark Lord*
> Inside the cluttered concealed workshop, Verity (plum-black braids with lavender streaks, oversized wine coat, handmade charms) stands small and slightly awkward beside the colossal inactive armour of Mendax. A sewing pin is held between her lips, a tape measure hangs round her neck, and she gives a sheepish, hopeful crooked smile, as if she has just been caught. On a dress form behind her hangs Mia's cream healer's robe beside a pale golden wig. The giant looms over her, crown lowered. Warm lamplight on her, cold shadow on it. The contrast between her approachable demeanour and the horrifying puppet is the point.

### 5. Emotion modules (`assets/emotion/`)
3:4 PNG.

**`mia-tender.png`** · Public
> Mia from the chest up, smiling softly with her eyes slightly lowered and her hands clasped near her heart. Gentle warm light. Sincere affection.

**`mia-unguarded.png`** · Secret (level II)
> Mia with her composure completely gone, overwhelmingly excited because someone has shown interest in one of her peculiar theatrical or magical ideas. She has a wide crooked grin, sparkling eyes, both hands gesturing animatedly, a loose strand of hair escaping, and is leaning in eagerly. Joyful and a little strange.

**`verity-excited.png`** · Revelation (level III) · *Verity's Unrestrained Excitement*
> Verity becoming overwhelmingly enthusiastic because someone has expressed interest in one of her peculiar magical or theatrical ideas. Big crooked grin, both hands flung out mid-gesture, animated forward lean, a braid swinging, charms on her coat in motion. Pure, slightly unhinged joy.

**`demi-unimpressed.png`** · Public
> Demi from the chest up, looking up over the top of her open ledger with one eyebrow arched and a flat, withering expression of infinite patience. Black-plum lipstick, silver horn rings and drooping ears. Dignified and dry.

### 6. Chibi & webtoon (`assets/chibi/`, `assets/webtoon/`)

**`chibi/head-pat.png`** · Public · *Absolutely Not*
> Super-deformed chibi illustration: a grinning chibi Lilianna reaches up to pat chibi Demi's curly head, while Demi glares and holds her ledger up like a shield, ears flat and a tiny storm cloud over her head. Simple pale parchment background. Light and affectionate, without undermining Demi's dignity.

**`chibi/reasonable-idea.png`** · Revelation (level III) · *Another Completely Reasonable Idea*
> Super-deformed chibi illustration: chibi Verity (plum-black braids with lavender streaks, oversized wine coat, crooked grin), beaming, unrolls an enormous, absurdly complicated parchment diagram covered in arrows, crowns and a stick-figure giant Dark Lord, while an exhausted chibi Demi slumps at her desk with dark under-eye circles and a mug. Simple pale background.

**`webtoon/rehearsing.png`** · Revelation (level III) · *Rehearsing the Dark Lord*
> Vertical webtoon strip with 4–5 panels. In a candlelit room, Verity (plum-black braids, wine coat, handmade charms) strikes dramatic villain poses with a cape made from a curtain, declaiming grand speeches with gothic speech-bubble lettering. Demi sits nearby doing administrative paperwork and never looks up. In the final panel Demi silently holds up a scorecard reading "6/10". Leave the speech bubbles empty for lettering.

**`webtoon/petals.png`** · Revelation (level III) · *Before They Touch the Ground*
> Vertical webtoon strip with 4 panels. 1: Verity, excited, conjures enchanted crimson rose petals in the air. 2: Demi, deadpan: "excruciating." 3: Verity deflates. 4: Demi, not looking up, flicks a finger and the petals turn black in mid-air before they reach the floor, while Verity lights up. Leave the speech bubbles empty for lettering.

### 7. Ornaments (`assets/ornaments/`)
Transparent PNG, 1:1. These are isolated objects with a soft contact shadow, used as floating, parallaxing decoration. All are public.

**`royal-marriage.png`** · Home, dusk premise
> Two gold wedding rings resting on folded ivory silk beside a white medicinal flower, a gold royal wax seal and a loop of burgundy ribbon. A subtle shadow beneath them takes the shape of a distorted, jagged crown.

**`white-flower.png`** · Home, scenarios section
> A single sprig of delicate white medicinal flowers with pale green leaves, softly illustrated.

**`burgundy-ribbon.png`** · Scenarios header
> A flowing burgundy silk ribbon tied in a loose bow, with its tails curling and an antique-gold edge.

**`hourglass.png`** · Scenarios header
> An ornate antique-gold hourglass with ivory sand, the frame engraved with botanical flourishes.

**`ledger-quill.png`** · Characters header
> A closed black leather ledger with antique silver corners and a ribbon bookmark, a black quill laid across it and a small silver horn ring resting on top.

**`healing-staff.png`** · Characters header
> The head of a refined healing staff in white wood and antique gold, with a pale blue gem cradled in gold leaves.

**`royal-seal.png`** · Kingdom header
> A large burgundy wax royal seal impressed with a crown over two interlocked rings, with a short ribbon attached.

**`dark-crown.png`** · Hidden History header
> The exaggerated distorted iron crown of Mendax, jagged and blackened, with rust and a faint crimson ember glow in the crevices, lying slightly askew.

**`rusted-chain.png`** · Hidden History header
> A short length of heavy rusted iron chain coiled loosely, with one broken link.

**`gilt-frame.png`** · Gallery header
> An empty ornate antique-gold picture frame corner fragment with botanical carving.

### 8. Texture (`assets/textures/`)

**`parchment-tile.jpg`** · 1024×1024, **seamlessly tileable** · Site background (layered under a CSS fallback)
> A subtle warm parchment paper texture in chapel ivory (#E9E1D1) with very faint fibres and mottling, low contrast and seamlessly tileable. No stains, text or borders.

---

### Checklist

| Folder | Files |
|---|---|
| key | hero-mia.png, hero-mendax.png, key-visual.jpg, scenario-hollow.jpg, scenario-ever.jpg, og-card.jpg |
| characters | mia, verity, mendax, demi, lilith, alexa, orchidea, lilianna, hayden, cinzia, kailynn, rosalia, eizan, euridice, cheyanne, kael (.png) |
| locations | capital, palace, throne-room, council, bedroom, sitting-room, demi-office, gardens, tavern, throne-of-agony, fallen-fortress, graveyard-hollow, graveyard-ever, orphanage, workshop (.jpg) |
| cg | ordinary-morning, coronation, fall-of-mendax, flowers-for-the-fallen, behind-the-dark-lord (.jpg) |
| emotion | mia-tender, mia-unguarded, verity-excited, demi-unimpressed (.png) |
| chibi | head-pat, reasonable-idea (.png) |
| webtoon | rehearsing, petals (.png) |
| ornaments | royal-marriage, white-flower, burgundy-ribbon, hourglass, ledger-quill, healing-staff, royal-seal, dark-crown, rusted-chain, gilt-frame (.png) |
| textures | parchment-tile.jpg |

**Total: 61 images.** To add more gallery images, add an entry to `gallery` in `js/data.js` with `src`, `kind`, `ratio`, `spoiler`, `title` and `alt`.

---

## Editing content

- **Characters:** `characters` in `js/data.js`. `appearances[].spoiler` controls when each form becomes visible. `secrets[].level` and `relationships[].spoiler` gate the profile text.
- **Locations:** `locations`. `variant` and `variantImg` hold the scenario-specific text and art.
- **Hidden History timeline:** `chronicle`, with a `level` per entry.
- **Seal wording:** `spoilerLevels`.

Accessibility: every control works with the keyboard and nothing depends on hover. Dialogs use native `<dialog>`, focus returns to where it was after closing, there's a skip link, and reduced motion is respected. Character identity is never conveyed by colour alone.
