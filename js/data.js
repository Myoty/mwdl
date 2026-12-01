/* ==========================================================================
   MY WIFE IS THE DARK LORD — narrative data
   All lore lives here, separate from presentation. Pages render from it.
   Spoiler levels: 0 = Public Chronicle, 1 = Whispered Secrets, 2 = Hidden History.
   NOTE: spoiler levels are a reading preference, not access control. Anything
   in this file can be read by anyone who opens it.
   ========================================================================== */
window.MWDL = {

  config: {
    /* Starting spoiler level for first-time visitors (0, 1 or 2). */
    defaultSpoilerLevel: 0,
    /* Placeholder wording for setting names that are not yet established. */
    kingdomName: 'the Kingdom',
    capitalName: 'the Capital',
    religionName: 'the Church',
    /* Fill these with real OOC links when they exist. Empty = "forthcoming". */
    playLinks: { main: '', hollow: '', ever: '' }
  },

  spoilerLevels: [
    { level: 0, name: 'The Public Chronicle', short: 'Public',
      desc: 'The opening setup, public character profiles and places. Start here if you haven’t played.' },
    { level: 1, name: 'Whispered Secrets', short: 'Secrets',
      desc: 'Major story spoilers: identities, alliances and the wartime deception.' },
    { level: 2, name: 'The Hidden History', short: 'Revelation',
      desc: 'Full spoilers: the people, motives and evidence behind the war.' }
  ],

  groups: [
    { id: 'couple',    name: 'The Royal Couple',               blurb: 'The hero who saved the kingdom, and the healer who married them.' },
    { id: 'household', name: 'The Royal Household',            blurb: 'The people who keep the palace running, and who see the marriage up close.' },
    { id: 'party',     name: 'Former Adventuring Companions',  blurb: 'The friends who fought beside you and now help you govern.' },
    { id: 'court',     name: 'The Royal Court',                blurb: 'Meet the people you can turn to for counsel, diplomacy and support.' },
    { id: 'forces',    name: 'Former Dark Lord’s Forces',      blurb: 'Those who fought for Mendax, and believed in what they were fighting for.' },
    { id: 'legend',    name: 'Figures of the War',             blurb: 'Names the whole kingdom still says quietly.', publicOnly: true }
  ],

  /* ------------------------------------------------------------------------
     CHARACTERS
     appearances: visual identities. `spoiler` = level needed to see that form
     on this record. Legend records (Mendax, Lilith) appear on their own only
     at level 0; from level 1 they fold into their owner's identity switcher.
     ------------------------------------------------------------------------ */
  characters: [
    {
      id: 'you', group: 'couple', player: true,
      name: 'You', occupation: 'Ruler of the Kingdom', former: 'The Hero who defeated Mendax',
      species: 'Yours to decide', affiliation: 'The Royal Couple',
      intro: 'You walked into the Dark Lord’s fortress and walked back out. Now you rule the kingdom you helped save. Choose your name, pronouns, species, appearance and how you wield that authority.',
      personality: [],
      playerNote: 'The courage was yours. The sacrifices were yours. What happens next is yours too.',
      significance: 'Your victory earned the crown. What you’ve done with it in the years since gives people reasons of their own to trust you or challenge you.',
      relationships: [], secrets: []
    },
    {
      id: 'mia', group: 'couple', theme: 'mia',
      name: 'Mia', occupation: 'Royal Consort', former: 'Party Healer',
      species: 'Human', affiliation: 'The Royal Couple', age: 'Mid-to-late twenties',
      appearances: [
        { key: 'mia', label: 'Mia', img: 'assets/characters/mia.png', spoiler: 0, theme: 'mia',
          alt: 'Mia, a graceful woman with pale golden hair and soft blue-green eyes, in white and cream healer’s attire embroidered with antique gold, holding a refined healing staff.' },
        { key: 'mendax', label: 'Mendax the Tortured', img: 'assets/characters/mendax.png', spoiler: 1, theme: 'mendax', isConstruct: true,
          alt: 'Mendax the Tortured, an enormous faceless figure in blackened jagged armour, rusted chains and tattered crimson, crimson eyes burning inside a hollow helm.' },
        { key: 'verity', label: 'Verity', img: 'assets/characters/verity.png', spoiler: 2, theme: 'verity', isTrueSelf: true,
          alt: 'Verity, a slender eccentric woman with plum-black hair in uneven braids streaked with lavender, amber eyes and a crooked smile, in an oversized wine-coloured coat covered in hand embroidery, mismatched buttons and handmade charms.' }
      ],
      intro: 'Your wife was the healer who kept your party on its feet during the war. These days she divides her time between the palace, her patients and the quiet hours you still make for one another.',
      personality: ['Gentle', 'Patient', 'Affectionate', 'Reassuring', 'Modest', 'Graceful', 'Exceptionally gifted healer'],
      playerNote: 'You fought together before you ever shared a home. Years into the marriage, she still makes a point of bringing you breakfast herself.',
      significance: 'As consort, Mia knows how to care for people in public. At home she has room to be playful, stubborn or tired. You know her better than most people at court.',
      relationships: [
        { with: 'demi', text: 'Manages the household and is one of Mia’s closest confidantes at court.', spoiler: 0 },
        { with: 'alexa', text: 'Close to sisters. Mia sat with Alexa through the grief of losing her brother.', spoiler: 0 },
        { with: 'lilianna', text: 'A friendship that taught a former thief that people could be trusted.', spoiler: 0 },
        { with: 'orchidea', text: 'Mutual professional respect between the party’s healer and its mage.', spoiler: 0 },
        { with: 'kailynn', text: 'Partners in reconstruction and charity work. Kailynn’s family died in Mendax’s campaign.', spoiler: 0 },
        { with: 'rosalia', text: 'Mistress and attendant. Rosalia sees the marriage at its most ordinary and its most sincere.', spoiler: 0 },
        { with: 'demi', text: 'Childhood friends from the same orphanage. Her oldest confidante and her accomplice.', spoiler: 1 },
        { with: 'demi', text: 'Demi is the only person alive who knows Verity, the woman under the role, and the only one who has never needed Mia.', spoiler: 2 }
      ],
      secrets: [
        { level: 1, title: 'The Puppet on the Throne',
          text: 'Mendax the Tortured was never alive. He was an enormous artificial construct, all jagged armour, chains and borrowed fire, and every proclamation he made was hers. She designed him to be the most hateful villain imaginable, so that the person she loved would have something worth defeating.' },
        { level: 1, title: 'Her Victory Conditions',
          text: 'She never wanted the throne, or conquest, or power over you. She wanted a life with you and an end to the old king’s order. Making you the hero accomplished both. She knew people would die in the process.' },
        { level: 1, title: 'Small Cracks in the Glaze',
          text: 'Now and then the composure slips: an oddly specific joke, a sudden rapture over theatre, a suspiciously expert opinion on how a costume ought to be lined. Nobody has ever thought much of it.' },
        { level: 2, title: 'Mia Was Also a Role',
          text: 'Mia is a role Verity performs with a blonde wig, coloured contacts, cosmetics, costume and years of rehearsal. She does not change her body with magic. She can lose the wig and still be wearing Mia’s clothes, using her voice and speaking as the woman you married.' },
        { level: 2, title: 'What Was Real',
          text: 'The healing was real. The breakfasts, the gifts and the waiting by the window were real. Her love for you is real. She hid her name and history, and engineered opportunities for you to draw closer. She did not enchant your feelings or dictate how you responded.' },
        { level: 2, title: 'What Her Love Cost',
          text: 'She engineered a war. Soldiers and civilians died in it, families were broken by it, and her own companions grieved through it with her beside them. She knew the cost in advance. She believes neglect under the old king would have killed as many or more people. No one can prove that comparison, and the families who lost people are entitled to their own answer.' }
      ],
      knows: 'Everything.'
    },
    {
      id: 'demi', group: 'household', theme: 'demi',
      name: 'Demi', occupation: 'Royal Household Steward', former: 'Unrecorded',
      species: 'Sheepkin', affiliation: 'The Royal Household',
      heightNote: 'About 5′3″ in boots (5′1″ without)',
      appearances: [
        { key: 'demi', label: 'Demi', img: 'assets/characters/demi.png', spoiler: 0, theme: 'demi', heightCm: 160,
          alt: 'Demi, a petite sheepkin woman with curly silver-white hair, small rounded horns ringed in silver, soft drooping ears and violet eyes, in a fitted high-collared black outfit and long charcoal coat, holding a ledger.' },
        { key: 'lilith', label: 'Lilith', img: 'assets/characters/lilith.png', spoiler: 1, theme: 'lilith', heightCm: 190,
          alt: 'Lilith, a towering demonic aristocrat with porcelain skin, vast obsidian hair, enormous ridged goat horns and crimson eyes, in black and crimson ceremonial robes with a tall collar and a sceptre.' }
      ],
      intro: 'Demi runs the royal household with a ledger, a schedule and very little patience for nonsense. She is efficient, sardonic and impeccably dressed in black, and she has never once asked for a head pat.',
      personality: ['Pragmatic', 'Sardonic', 'Highly organised', 'Quietly alternative', 'Protective', 'Emotionally restrained', 'Secretly fond of the macabre'],
      playerNote: 'She is courteous to you, and occasionally even warm. Her loyalty, though, seems to run somewhere a little to the side of you.',
      significance: 'Nothing in the palace happens without passing through Demi’s ledger.',
      relationships: [
        { with: 'mia', text: 'Steward to the consort, and her steadiest presence at court.', spoiler: 0 },
        { with: 'mia', text: 'They grew up in the same orphanage. Demi is her oldest friend, her collaborator, and the one who made the impossible practical.', spoiler: 1 },
        { with: 'mia', text: 'Demi has loved her for a very long time. She knows Mia’s devotion belongs to you. They both understand this, and neither of them has ever said it aloud.', spoiler: 1 }
      ],
      secrets: [
        { level: 1, title: 'Grand Vizier',
          text: 'Lilith, the dreaded Grand Vizier of Mendax, was Demi, transformed by Mia’s magic. The spell made her tall and changed her features. The robes and sceptre were real and did not change with her. The height was for command presence, according to Demi.' },
        { level: 1, title: 'The Pragmatist',
          text: 'Mia dreamed up the spectacle and Demi worked out how to pay for it, staff it, supply it and keep it secret. She knew people would die and chose to help end a system she had seen discard poor children and nonhuman families. Loyalty to Verity was part of her choice, not an excuse to escape responsibility.' },
        { level: 2, title: 'The Girl, Not the Heroine',
          text: 'Demi loves Verity, crooked grin and all. She helped her prepare for a life with somebody else and never treated that help as something Verity owed her for.' },
        { level: 2, title: 'If You Punish Her',
          text: 'Demi’s loyalty is to Mia first. Even if Mia accepted a judgement against her, Demi might refuse to.' }
      ],
      knows: 'Everything. She helped build it.'
    },
    {
      id: 'rosalia', group: 'household',
      name: 'Rosalia', occupation: 'Personal Attendant to the Consort', species: 'Rabbitkin',
      affiliation: 'The Royal Household', age: 'Early-to-mid twenties',
      appearances: [{ key: 'rosalia', label: 'Rosalia', img: 'assets/characters/rosalia.png', spoiler: 0,
        alt: 'Rosalia, a rabbitkin woman with long upright ears and tidy braided chocolate-brown hair, in a slate-blue household uniform and cream apron.' }],
      intro: 'Industrious, affectionate and easily flustered, Rosalia knows Mia’s days better than anyone: the breakfasts made by hand, the agonising over gifts, the long waits by the window when you are late.',
      personality: ['Industrious', 'Affectionate', 'Sincere', 'Observant', 'Deeply loyal', 'Occasionally flustered'],
      playerNote: 'She will tell you, unprompted and in great detail, how much your wife missed you.',
      significance: 'Rosalia knows the private routines of the royal household. She can tell you what changed, and she knows the difference between seeing something herself and hearing it from someone else.',
      relationships: [{ with: 'mia', text: 'Devoted attendant, and witness to a thousand small sincere kindnesses.', spoiler: 0 }],
      secrets: [], knows: 'Nothing, by default.'
    },
    {
      id: 'alexa', group: 'party',
      name: 'Alexa', occupation: 'Commander of the Royal Guard', former: 'Party Knight',
      species: 'Wolfkin', affiliation: 'Former Adventuring Companions', age: 'Early thirties',
      appearances: [{ key: 'alexa', label: 'Alexa', img: 'assets/characters/alexa.png', spoiler: 0,
        alt: 'Alexa, a tall muscular wolfkin woman with an auburn ponytail, brown wolf ears and tail and a small eyebrow scar, in silver plate over burgundy padding, with longsword and shield.' }],
      intro: 'The party’s shield wall, now the Commander of the Royal Guard. Alexa is forthright, honourable and utterly dependable, and she will not bend where justice is concerned.',
      personality: ['Forthright', 'Honourable', 'Courageous', 'Dependable', 'Uncompromising about justice'],
      playerNote: 'One of your closest comrades. She took hits meant for you more than once and never mentioned it afterwards.',
      significance: 'She lost her younger brother in the war, and Mia is the one who held her together afterwards.',
      relationships: [{ with: 'mia', text: 'Almost a sister. Mia helped carry her through her grief.', spoiler: 0 }],
      secrets: [{ level: 2, title: 'If She Learns', text: 'Of everyone, Alexa may be the least willing to compromise on accountability. The war took her brother, and she might never forgive the person who started it.' }],
      knows: 'Nothing, by default.'
    },
    {
      id: 'orchidea', group: 'party',
      name: 'Orchidea', occupation: 'Royal Magical Adviser', former: 'Party Mage',
      species: 'High Elf', affiliation: 'Former Adventuring Companions', age: 'Mature adult',
      appearances: [{ key: 'orchidea', label: 'Orchidea', img: 'assets/characters/orchidea.png', spoiler: 0,
        alt: 'Orchidea, a tall slender high elf with long pale lavender hair and rectangular spectacles, in midnight-blue and lavender scholar’s robes, carrying a heavily annotated grimoire.' }],
      intro: 'Brilliant, exacting and dry as old parchment. Orchidea was the party’s artillery, and she is now the Crown’s foremost magical mind. She has a tendency to forget that other people are in the room.',
      personality: ['Brilliant', 'Academically demanding', 'Dry-witted', 'Intellectually confident', 'Occasionally oblivious'],
      playerNote: 'She respects you, in the way she respects a well-constructed proof.',
      significance: 'Mendax’s magic fascinated her during the war, and she has never stopped studying it.',
      relationships: [{ with: 'mia', text: 'Deep professional respect for Mia’s healing.', spoiler: 0 }],
      secrets: [{ level: 2, title: 'A Thread Worth Pulling', text: 'If Orchidea keeps researching Mendax, she might eventually uncover the truth by herself.' }],
      knows: 'Nothing, by default.'
    },
    {
      id: 'lilianna', group: 'party',
      name: 'Lilianna', occupation: 'Royal Spymaster', former: 'Party Rogue',
      species: 'Catkin', affiliation: 'Former Adventuring Companions', age: 'Mid-to-late twenties',
      appearances: [{ key: 'lilianna', label: 'Lilianna', img: 'assets/characters/lilianna.png', spoiler: 0,
        alt: 'Lilianna, a petite freckled catkin woman with tousled honey-blonde hair, sandy cat ears and a long tail, in a forest-green jacket and asymmetrical cloak.' }],
      intro: 'A former thief with quick hands and quicker eyes, now the kingdom’s spymaster. Lilianna is playful, irreverent and extremely hard to fool.',
      personality: ['Playful', 'Observant', 'Streetwise', 'Irreverent', 'Charming', 'Hard to deceive'],
      playerNote: 'She trusts you, which for Lilianna is no small thing.',
      significance: 'Mia’s sincerity is what finally convinced her that other people could be trusted. These days she makes a living checking how far trust will take her. She has a good ear for the difference between a lead and a rumour.',
      relationships: [{ with: 'mia', text: 'A friend who taught her to trust.', spoiler: 0 }],
      secrets: [], knows: 'Nothing, by default.'
    },
    {
      id: 'hayden', group: 'party',
      name: 'Hayden', occupation: 'Lord Marshal', former: 'Party Lancer',
      species: 'Human', affiliation: 'Former Adventuring Companions', age: 'Early-to-mid thirties',
      appearances: [{ key: 'hayden', label: 'Hayden', img: 'assets/characters/hayden.png', spoiler: 0,
        alt: 'Hayden, a broad-shouldered man with chestnut hair and light stubble, in a weathered dark blue surcoat over steel armour, a muted red scarf, holding a long spear.' }],
      intro: 'Easygoing, reliable and modest, Hayden cared more about getting everyone home than about glory. These days he is Lord Marshal, and still the steadiest person in any room.',
      personality: ['Easygoing', 'Reliable', 'Emotionally mature', 'Modest', 'Caring'],
      playerNote: 'The friend who always had the second watch, and a spare ration.',
      significance: 'He is the warm heart of the old party. There has been talk of him retiring to raise a family.',
      relationships: [],
      secrets: [{ level: 2, title: 'The Cost of Truth', text: 'Hayden may be the most willing to weigh what exposing the truth would do to the peace. That would not mean he excused it.' }],
      knows: 'Nothing, by default.'
    },
    {
      id: 'cinzia', group: 'court',
      name: 'Cinzia', occupation: 'Royal Chancellor', species: 'Human',
      affiliation: 'The Royal Court', age: 'Mid-to-late forties',
      appearances: [{ key: 'cinzia', label: 'Cinzia', img: 'assets/characters/cinzia.png', spoiler: 0,
        alt: 'Cinzia, a composed mature woman with silver-streaked dark chestnut hair in a structured updo, in a burgundy gown and black velvet outer garment with antique-gold embroidery.' }],
      intro: 'Experienced, composed and occasionally ruthless, Cinzia runs the machinery of government, and she understands better than anyone how much of it depends on your name.',
      personality: ['Experienced', 'Politically pragmatic', 'Intelligent', 'Composed', 'Occasionally ruthless'],
      playerNote: 'She serves you well, and she will tell you plainly when you are being a fool.',
      significance: 'Your heroic legend is a load-bearing wall of the state, and Cinzia knows exactly where the cracks would show.',
      relationships: [],
      secrets: [{ level: 2, title: 'Stability First', text: 'If she learned the truth, Cinzia would probably think about the kingdom’s stability before she thought about punishment. That pragmatism comes from responsibility, not corruption.' }],
      knows: 'Nothing, by default.'
    },
    {
      id: 'kailynn', group: 'court',
      name: 'Kailynn', occupation: 'Former Princess', former: 'Heir of the Previous Dynasty',
      species: 'Half-Elf', affiliation: 'The Royal Court', age: 'Early-to-mid twenties',
      appearances: [{ key: 'kailynn', label: 'Kailynn', img: 'assets/characters/kailynn.png', spoiler: 0,
        alt: 'Kailynn, a gentle half-elf woman with long rose-gold hair and pale violet eyes, in a dusty-rose and ivory gown with sage accents and modest heirloom jewellery.' }],
      intro: 'The last heir of the old dynasty, who gave up her claim to the throne by choice. Earnest, idealistic and quietly resilient, she now spends her days on reconstruction and charity.',
      personality: ['Earnest', 'Gentle', 'Idealistic', 'Quietly resilient', 'Compassionate'],
      playerNote: 'She is grateful to you, sincerely and without reservation.',
      significance: 'Her family was killed in Mendax’s campaign, and she counts Mia among her dearest friends.',
      relationships: [{ with: 'mia', text: 'Warm friends and partners in charitable work.', spoiler: 0 }],
      secrets: [], knows: 'Nothing, by default.'
    },
    {
      id: 'eizan', group: 'court',
      name: 'Eizan', occupation: 'Archbishop', species: 'Dwarf',
      affiliation: 'The Royal Court', age: 'Elderly',
      appearances: [{ key: 'eizan', label: 'Eizan', img: 'assets/characters/eizan.png', spoiler: 0,
        alt: 'Eizan, an elderly dwarf with a long white beard and warm deep-set eyes, in ivory, antique-gold and muted green ecclesiastical vestments, holding a sunburst staff.' }],
      intro: 'Benevolent, dignified and grandfatherly, the Archbishop is a man of sincere faith. He helped proclaim you a hero, and he has called Mia a saint more than once.',
      personality: ['Benevolent', 'Dignified', 'Grandfatherly', 'Spiritually sincere', 'Doctrinally firm'],
      playerNote: 'He blessed your reign, and he meant every word of it.',
      significance: 'If the truth came out, it could become a crisis of faith for him and for his Church.',
      relationships: [{ with: 'mia', text: 'He regards her as a saintly figure.', spoiler: 0 }],
      secrets: [], knows: 'Nothing, by default.'
    },
    {
      id: 'euridice', group: 'forces',
      name: 'Euridice', occupation: 'Disillusioned former commander', former: 'General of Mendax’s Armies',
      species: 'Dragonkin', affiliation: 'Former Dark Lord’s Forces',
      appearances: [{ key: 'euridice', label: 'Euridice', img: 'assets/characters/euridice.png', spoiler: 0,
        alt: 'Euridice, a towering powerfully built dragonkin woman with burgundy scales, swept-back black horns and molten-gold eyes, in weathered blackened-steel armour with damaged insignia, holding a greatsword.' }],
      intro: 'Proud, disciplined and formidable. Euridice led Mendax’s armies because she believed in the future he promised, and she gave up soldiers, friends and her own safety for it.',
      personality: ['Proud', 'Disciplined', 'Militarily brilliant', 'Resentful', 'Burdened'],
      playerNote: 'You crossed swords on the battlefield more than once.',
      significance: 'She is a fugitive when the story begins. Hearing what she fought for may require meeting far from court.',
      relationships: [{ with: 'kael', text: 'Fellow former officers of Mendax who share a grievance. What lies between them beyond that is unwritten.', spoiler: 0 }],
      secrets: [{ level: 1, title: 'A Cause She Still Believes In', text: 'Euridice had real reasons to fight the old king. Learning that her leaders steered the war toward a staged defeat could make her furious without changing what she believes about the old regime.' }],
      knows: 'Nothing, by default.'
    },
    {
      id: 'cheyanne', group: 'forces',
      name: 'Cheyanne', occupation: 'Magical Engineer', former: 'Mendax’s Artificer',
      species: 'Canine Kobold', affiliation: 'Former Dark Lord’s Forces',
      heightNote: 'About 125 cm',
      appearances: [{ key: 'cheyanne', label: 'Cheyanne', img: 'assets/characters/cheyanne.png', spoiler: 0,
        alt: 'Cheyanne, a compact anthropomorphic canine kobold with rust-brown fur and a cream muzzle, one slightly floppy ear, brass goggles and a leather artificer’s apron full of tools.' }],
      intro: 'A brilliant, eccentric magical engineer with brass goggles and an apron full of half-finished ideas. During the war, her craft served the Dark Lord.',
      personality: ['Highly intelligent', 'Eccentric', 'Technically enthusiastic', 'Curious'],
      playerNote: 'You know her name from the war. Whether she knows yours is another question.',
      significance: 'Her post-war circumstances are not yet settled.',
      relationships: [],
      secrets: [
        { level: 1, title: 'The Vessel', text: 'Cheyanne helped build and maintain Mendax’s artificial body. She knows the Dark Lord was a construct, but not who controlled him or why.' },
        { level: 2, title: 'Surviving Notes', text: 'Her surviving research could become crucial evidence in any investigation.' }
      ],
      knows: 'Partial: that Mendax was a construct.'
    },
    {
      id: 'kael', group: 'forces',
      name: 'Kael', occupation: 'Disillusioned former knight', former: 'Black Knight of Mendax',
      species: 'Human', affiliation: 'Former Dark Lord’s Forces', age: 'Late thirties to early forties',
      appearances: [{ key: 'kael', label: 'Kael', img: 'assets/characters/kael.png', spoiler: 0,
        alt: 'Kael, a broad weathered man with grey-streaked shoulder-length black hair, a cheek scar and stubble, in dark steel armour stripped of heraldry and a heavy travelling cloak.' }],
      intro: 'Kael left the old kingdom because he believed its institutions were rotten, and he took up the Dark Lord’s banner as a way to tear them down. Now he is weathered, distrustful and still holding on to principles.',
      personality: ['Weathered', 'Introspective', 'Distrustful', 'Bitter', 'Principled'],
      playerNote: 'An enemy knight who fought you hard and, by every account, fought you fairly.',
      significance: 'Kael is a fugitive. He has reason to distrust the crown and the people who promised him a better kingdom. He still believes the cause mattered.',
      relationships: [{ with: 'euridice', text: 'A shared grievance, and a relationship that is not yet written.', spoiler: 0 }],
      secrets: [], knows: 'Nothing, by default.'
    },

    /* ---- Form-only record: the woman beneath Mia. Never listed on the roster. ---- */
    {
      id: 'verity', formOnly: true, owner: 'mia', theme: 'verity',
      name: 'Verity', occupation: 'The woman who played Mia', former: 'Architect of the war',
      species: 'Human', affiliation: 'Nobody’s, except her own', age: 'Mid-to-late twenties',
      appearances: [{ key: 'verity', label: 'Verity', img: 'assets/characters/verity.png', spoiler: 2, theme: 'verity',
        alt: 'Verity, a slender eccentric woman with plum-black hair in uneven braids streaked with lavender, amber eyes and a crooked smile, in an oversized wine-coloured coat covered in hand embroidery, mismatched buttons and handmade charms.' }],
      intro: 'Verity can spend an evening explaining a stage trick and years building one. Bullied for her odd interests as a child, she grew into a gifted magical engineer who still embroiders her own coat. She created Mia and Mendax for the same design: get rid of the old order, see you crowned and make a life at your side.',
      personality: ['Extremely imaginative', 'Theatrical', 'Unfiltered', 'Romantically obsessive', 'Exceptionally intelligent', 'A frightening long-term planner', 'Socially peculiar', 'Genuinely affectionate', 'Morally alarming'],
      playerNote: 'She remembers a kindness from before either of you had a title. Whether you remember it is up to you. She was willing to risk other people’s lives to get the future she wanted, and she understands that those lives are part of what she owes an answer for.',
      significance: 'Her name means truth. Mendax means falsehood. She had a sense of humour about it.',
      relationships: [], secrets: []
    },

    /* ---- Legend records (public-level only; fold into owners from level 1) ---- */
    {
      id: 'mendax', group: 'legend', legend: true, owner: 'mia', theme: 'mendax',
      name: 'Mendax the Tortured', occupation: 'The Dark Lord', former: 'Fallen tyrant',
      species: 'Unknown', affiliation: 'The Dark Lord’s Throne',
      appearances: [{ key: 'mendax', label: 'Mendax the Tortured', img: 'assets/characters/mendax.png', spoiler: 0, theme: 'mendax',
        alt: 'Mendax the Tortured, an enormous faceless figure in blackened jagged armour, rusted chains and tattered crimson, with two points of crimson light behind his visor.' }],
      intro: 'The Dark Lord: a towering, faceless tyrant in chains and a crown, who set the kingdom ablaze and promised his followers a new world. He fell to you.',
      personality: ['Grandiose', 'Merciless', 'Theatrical', 'Inhuman'],
      playerNote: 'Your greatest enemy, and the foundation of your crown.',
      significance: 'His name means falsehood. Few people stop to think about that.',
      relationships: [], secrets: []
    },
    {
      id: 'lilith', group: 'legend', legend: true, owner: 'demi', theme: 'lilith',
      name: 'Lilith', occupation: 'Grand Vizier of Mendax', former: 'Principal administrator of his regime',
      species: 'Demonic, by every account', affiliation: 'The Dark Lord’s Throne',
      appearances: [{ key: 'lilith', label: 'Lilith', img: 'assets/characters/lilith.png', spoiler: 0, theme: 'lilith',
        alt: 'Lilith, a towering demonic aristocrat with porcelain skin, vast obsidian hair, enormous ridged goat horns and crimson eyes, in black and crimson ceremonial robes.' }],
      intro: 'The Dark Lord’s Grand Vizier: towering, horned and immaculate. Mendax supplied the terror, and Lilith kept the regime running on time.',
      personality: ['Imposing', 'Ceremonial', 'Ruthlessly efficient'],
      playerNote: 'You saw her across the battlefield. You never quite caught her.',
      significance: 'Her fate after the fall is not publicly known.',
      relationships: [], secrets: []
    }
  ],

  /* ------------------------------------------------------------------------
     SCENARIOS
     ------------------------------------------------------------------------ */
  scenarios: [
    {
      id: 'hollow', available: false, numeral: 'II', title: 'A Hero’s Hollow Victory',
      tagline: 'The Dark Lord has just fallen. The kingdom celebrates your name, but the survivors still have to decide what victory means.',
      when: 'Shortly after Mendax’s defeat',
      img: 'assets/key/scenario-hollow.jpg',
      alt: 'Dusk over a half-rebuilt capital, with victory banners above scaffolding and smoke still rising from the far hills.',
      situation: [
        'Reconstruction has barely begun.',
        'Political arrangements are still being made.',
        'Your legitimacy is brand new.',
        'Some of the enemy’s people are still unaccounted for.',
        'Your companions are still grieving.',
        'Many of the graves are freshly dug.'
      ],
      question: 'What kind of peace can you build in the days after victory?',
      themes: ['Fresh wounds', 'An unsettled crown', 'Reconstruction', 'Wartime loyalties'],
      reveal: 'The fighting has stopped. The people who stood beside you are still grieving, and someone close to you is struggling to find the words.'
    },
    {
      id: 'ever', available: true, numeral: 'I', title: 'Happily Ever After',
      tagline: 'Years after the rebellion, you rule beside the healer you married. One afternoon, a concealed doorway opens onto costume racks, artificer’s tools and sketches of armour you recognise. Mia calls from the next room.',
      when: 'Several years after Mendax’s defeat',
      img: 'assets/key/scenario-ever.jpg',
      alt: 'Golden morning light over a prosperous rebuilt capital, with flower boxes, busy streets and the palace bright on its hill.',
      situation: [
        'The kingdom has genuinely recovered and prospered.',
        'You have a reputation as a ruler.',
        'Your marriage has had years to deepen.',
        'Your companions have settled into peacetime lives.',
        'Mendax has faded into history.',
        'The survivors still live with what he did.'
      ],
      question: 'What will you ask her when she reaches the door?',
      themes: ['Established intimacy', 'Disillusionment', 'Complicity', 'Historical accountability', 'A happy marriage at stake'],
      reveal: 'The opening hands you the room and Mia’s approaching footsteps. Start with what you examine, what you say, or whether you let her know you’re there.'
    }
  ],

  /* ------------------------------------------------------------------------
     SPECIES & INSTITUTIONS (Kingdom page)
     ------------------------------------------------------------------------ */
  species: [
    { name: 'Humans',     text: 'Found in every trade and every social class.', example: 'Mia, Hayden, Cinzia, Kael' },
    { name: 'High Elves', text: 'Humanoid, with long pointed ears.', example: 'Orchidea' },
    { name: 'Half-Elves', text: 'Humanoid, with subtler pointed ears.', example: 'Kailynn' },
    { name: 'Beastkin',   text: 'Mostly humanoid, with the ears, tails, horns and other features of their kin. Wolfkin, catkin, rabbitkin and sheepkin all live in the capital.', example: 'Alexa, Lilianna, Rosalia, Demi' },
    { name: 'Dwarves',    text: 'Short, broad and sturdy, and found in far more trades than the forge and the shield wall.', example: 'Eizan' },
    { name: 'Dragonkin',  text: 'Humanoid, with horns, scales, claws and tails. Not all of them have wings.', example: 'Euridice' },
    { name: 'Kobolds',    text: 'Fully anthropomorphic canine people with fur, muzzles and very clever hands. They are citizens like anyone else.', example: 'Cheyanne' }
  ],

  institutions: [
    { name: 'The Crown',              holder: 'You, and Mia beside you' },
    { name: 'The Chancellery',        holder: 'Cinzia, Royal Chancellor' },
    { name: 'The Royal Guard',        holder: 'Alexa, Commander' },
    { name: 'The Armies of the Realm',holder: 'Hayden, Lord Marshal' },
    { name: 'The Magical Office',     holder: 'Orchidea, Royal Magical Adviser' },
    { name: 'The Quiet Office',       holder: 'Lilianna, Royal Spymaster' },
    { name: 'The Royal Household',    holder: 'Demi, Steward' },
    { name: 'The Church',             holder: 'Eizan, Archbishop' }
  ],

  /* ------------------------------------------------------------------------
     LOCATIONS
     variant: optional per-scenario text / image
     ------------------------------------------------------------------------ */
  locations: [
    { id: 'capital', name: 'The Royal Capital', spoiler: 0, mood: 'wood', group: 'The Kingdom',
      img: 'assets/locations/capital.jpg', alt: 'A flourishing medieval city of pale stone and timber, with the palace on the hill above it.',
      text: 'Pale stone and timber, tiled roofs, narrow streets and cathedral spires, all overlooked by the palace. People of every kin live here, and the prosperity is real.',
      variant: { hollow: 'Scaffolding everywhere. New stone sits raw against the old, and victory bunting hangs over buildings that are still being rebuilt.',
                 ever: 'You can only see the seams of reconstruction if you know where to look. New stone has begun to weather to match the old.' },
      chars: ['mia', 'kailynn'] },
    { id: 'palace', name: 'The Royal Palace', spoiler: 0, mood: 'light', group: 'The Palace',
      img: 'assets/locations/palace.jpg', alt: 'An ivory-stone palace with slate roofs, towers, courtyards and burgundy-and-gold banners.',
      text: 'Part fortress, part home: ivory stone, dark slate, courtyards and gardens. It feels layered with history and genuinely lived in.', chars: ['mia', 'demi'] },
    { id: 'throne-room', name: 'The Royal Throne Room', spoiler: 0, mood: 'light', group: 'The Palace',
      img: 'assets/locations/throne-room.jpg', alt: 'A dignified pale-stone throne room with arched windows, a burgundy carpet and two complementary royal seats.',
      text: 'Audiences, diplomacy and ceremony. Two seats stand side by side, one for the hero and one for their spouse. It is built to show authority, never oppression.', chars: ['cinzia', 'eizan'] },
    { id: 'council', name: 'The Royal Council Chamber', spoiler: 0, mood: 'wood', group: 'The Palace',
      img: 'assets/locations/council.jpg', alt: 'A walnut-panelled council chamber with a long table covered in maps, ledgers and correspondence.',
      text: 'An oval walnut table covered in maps, letters and ledgers. This is where the kingdom argues, decides and keeps its confidences.', chars: ['cinzia', 'hayden', 'lilianna'] },
    { id: 'bedroom', name: 'The Royal Bedroom', spoiler: 0, mood: 'light', group: 'The Palace', thematic: 'gained',
      img: 'assets/locations/bedroom.jpg', alt: 'A warm, lived-in royal bedroom with a four-poster bed in ivory and burgundy, a low fire, books and fresh flowers.',
      text: 'A four-poster bed, a low fire, a stack of books on each side and flowers she changes herself. It looks like two people have been comfortable here for a long time.', chars: ['mia', 'rosalia'] },
    { id: 'sitting-room', name: 'Mia’s Sitting Room', spoiler: 0, mood: 'light', group: 'The Palace',
      img: 'assets/locations/sitting-room.jpg', alt: 'A refined sitting room in ivory, pale blue and sage, with a tea service, medicinal plants and embroidery.',
      text: 'Tea, medicinal plants, healing texts and an embroidery hoop. If you look closely, a few of the ornaments are a little stranger than you would expect.', chars: ['mia', 'rosalia'] },
    { id: 'demi-office', name: 'The Steward’s Office', spoiler: 0, mood: 'plum', group: 'The Palace',
      img: 'assets/locations/demi-office.jpg', alt: 'A meticulous charcoal-and-walnut office lined with labelled ledgers, with a few discreetly macabre ornaments.',
      text: 'Labelled ledgers, sealed letters and perfectly aligned quills, plus a few discreetly macabre ornaments that Demi will claim were gifts.', chars: ['demi'] },
    { id: 'gardens', name: 'The Royal Gardens', spoiler: 0, mood: 'wood', group: 'The Palace',
      img: 'assets/locations/gardens.jpg', alt: 'Expansive palace gardens with flowering hedges, fountains, a pavilion and beds of medicinal plants.',
      text: 'Flowering hedges, fountains, pavilions and medicinal beds, with wilder corners out of earshot of the court. Good for walking, talking and saying what can’t be said indoors.', chars: ['mia', 'kailynn'] },
    { id: 'tavern', name: 'The Old Adventurers’ Tavern', spoiler: 0, mood: 'wood', group: 'The Kingdom',
      img: 'assets/locations/tavern.jpg', alt: 'A weathered timber tavern with a stone fireplace, hanging lanterns and a well-worn corner table.',
      text: 'Timber beams, a stone hearth and mismatched chairs. There is one corner table that still feels like it belongs to the party.', chars: ['alexa', 'hayden', 'lilianna', 'orchidea'] },
    { id: 'throne-of-agony', name: 'The Throne of Agony', spoiler: 0, mood: 'dark', group: 'The War',
      img: 'assets/locations/throne-of-agony.jpg', alt: 'A vast gothic throne hall of black stone pillars, crimson banners, chains and a grotesquely elaborate throne.',
      text: 'Black pillars, crimson banners, chains and iron braziers around a monstrous throne. The hall as it stood during the war. The fortress around it has not escaped the years.', chars: ['mendax', 'lilith', 'euridice'] },
    { id: 'fallen-fortress', name: 'The Fallen Fortress', spoiler: 0, mood: 'dark', group: 'The War',
      img: 'assets/locations/fallen-fortress.jpg', alt: 'The breached ruins of a gothic fortress, with broken towers and torn banners slowly being reclaimed by vegetation.',
      text: 'Broken towers, breached walls and torn banners. Nothing haunts it. The damage is simply the damage, and green is slowly creeping back over it.', chars: ['euridice', 'kael'] },
    { id: 'graveyard', name: 'The Graveyard of the Fallen', spoiler: 0, mood: 'quiet', group: 'The War', thematic: 'paid',
      img: 'assets/locations/graveyard-ever.jpg', alt: 'Hundreds of modest headstones across rolling hills, with flowers, ribbons and toys left on the graves and the capital far away.',
      text: 'Hundreds upon hundreds of modest headstones, belonging to soldiers, adventurers and civilians of every kin. People have left flowers, ribbons, keepsakes and children’s toys on them. A shared memorial stands for those who were never found.',
      variant: { hollow: 'The earth is still freshly turned. There are flowers everywhere, and more graves are still being dug.',
                 ever: 'The stones have weathered and grass has grown over the earth. The world has started to move on, but not everyone has.' },
      variantImg: { hollow: 'assets/locations/graveyard-hollow.jpg', ever: 'assets/locations/graveyard-ever.jpg' },
      chars: ['alexa', 'kailynn'] },
    { id: 'orphanage', name: 'The Childhood Orphanage', spoiler: 1, mood: 'wood', group: 'The Past',
      img: 'assets/locations/orphanage.jpg', alt: 'A modest weathered stone-and-timber orphanage with a small courtyard, a vegetable patch and a slightly neglected climbing tree.',
      text: 'A modest provincial orphanage with a courtyard, a vegetable patch and a climbing tree that nobody prunes. Demi grew up here alongside the woman the court now knows as Mia. They remember the ordinary pleasures of the place as well as the children the old kingdom failed to protect.', chars: ['mia', 'demi'] },
    { id: 'workshop', name: 'The Concealed Workshop', spoiler: 2, mood: 'dark', group: 'The Past', thematic: 'how',
      img: 'assets/locations/workshop.jpg', alt: 'A vast secret workshop crowded with costume patterns, fabrics, sketches and enchanted mirrors around an oversized maintenance rig.',
      text: 'Part laboratory, part costume atelier, part theatre wing. Sketches, bolts of fabric, enchanted mirrors and unfinished projects crowd every surface, and beyond them stands the machinery that held Mendax up. It is a deeply personal creative space, and a place to look for evidence of what she built. A design alone cannot tell you who used it or under whose orders.',
      chars: ['mia', 'demi', 'mendax'] }
  ],

  /* ------------------------------------------------------------------------
     THE HIDDEN HISTORY (Chronicle page)
     ------------------------------------------------------------------------ */
  chronicle: [
    { level: 1, era: 'Before', title: 'Two Girls and a Climbing Tree',
      text: 'The woman the court knows as Mia grew up alongside Demi in a provincial orphanage. There, poor children and children of marginalised kin could die without anyone in power taking notice. Their friendship began long before the war.',
      l2: { title: 'Two Girls and a Climbing Tree', text: 'The girl who grew up beside Demi was never called Mia. Her name was Verity: plum-black hair, a crooked grin, odd interests, and bullied for all of it. They were poor enough to see what institutional neglect did to children nobody important knew by name. Both carried that memory into adulthood.' } },
    { level: 1, era: 'Before', title: 'The Kindness She Remembered',
      text: 'She remembers your kindness from before the war. The details, and whether you remember meeting her, are yours to establish.',
      l2: { title: 'The Kindness She Remembered', text: 'Verity remembers your kindness from before the war. The details, and whether you remember meeting her, are yours to establish.' } },
    { level: 2, era: 'The Design', title: 'Two Original Characters',
      text: 'Verity designed two characters. Mia was the perfect heroine: refined beyond belief, every rough edge smoothed away, impossible to dislike. Mendax was the perfect villain: built to be hated, and hollow inside. She would wear one and pull the strings of the other.' },
    { level: 1, era: 'The Design', title: 'The Most Hateful Villain Imaginable',
      text: 'Her magic grew into something extraordinary, and so did her plan. She designed Mendax the Tortured as a colossal construct that embodied everything the world should fear. Demi worked out how to staff it, supply it and keep it secret.' },
    { level: 1, era: 'The Design', title: 'The Grand Vizier',
      text: 'Mia’s magic transformed Demi into Lilith: towering, horned and immaculate. Demi insisted the height was purely for command presence.' },
    { level: 2, era: 'The War', title: 'Meant to Look Like Chance',
      text: 'Mia arranged her first meeting with you, and it was meant to look like pure coincidence. However it happened, she then became the party’s healer, and her healing was entirely real.' },
    { level: 2, era: 'The War', title: 'Many Believed',
      text: 'Mendax drew people with grievances the old king had ignored. The cause mattered to many of them. Verity and Demi shaped the campaign so you could defeat him, knowing there would be casualties. No one who fought was following a script except the people who wrote it.' },
    { level: 2, era: 'The War', title: 'The Fall',
      text: 'You and your companions defeated Mendax. She prepared his defeat. She could arrange the chance for you and the party to win, but she could not choose what you did with it.' },
    { level: 1, era: 'After', title: 'Happily Ever After',
      text: 'You took the throne. Mia became your wife and consort, and Demi became Steward of the Royal Household, close enough to keep watch over everything.' },
    { level: 1, era: 'After', title: 'The Unwritten Chapter',
      text: 'Years into your reign, you find a room Mia never mentioned. You can learn what happened, but no chronicle can decide what you do with the truth.' }
  ],

  /* ------------------------------------------------------------------------
     GALLERY
     kind: character | location | cg | chibi | webtoon | emotion | promo
     ------------------------------------------------------------------------ */
  gallery: [
    { src: 'assets/key/key-visual.jpg', kind: 'promo', ratio: '16/9', spoiler: 0, title: 'Key Visual',
      alt: 'Mia in bridal ivory and gold on the left, the black crowned silhouette of Mendax looming on the right, with white flowers falling between them.' },
    { src: 'assets/cg/ordinary-morning.jpg', kind: 'cg', ratio: '16/9', spoiler: 0, title: 'A Perfectly Ordinary Morning',
      alt: 'Seen from bed, Mia brings a breakfast tray into the sunlit royal bedroom and smiles warmly.' },
    { src: 'assets/cg/coronation.jpg', kind: 'cg', ratio: '16/9', spoiler: 0, title: 'The Crowning',
      alt: 'Seen from the dais, a cathedral filled with cheering people of every kin, with Mia in ivory and gold at the front, radiant.' },
    { src: 'assets/cg/fall-of-mendax.jpg', kind: 'cg', ratio: '16/9', spoiler: 0, title: 'The Fall of Mendax',
      alt: 'From the hero’s viewpoint, the party charges up the steps of the Throne of Agony as Mendax rises, chains swinging and crimson eyes blazing.' },
    { src: 'assets/cg/flowers-for-the-fallen.jpg', kind: 'cg', ratio: '16/9', spoiler: 0, title: 'Flowers for the Fallen',
      alt: 'Kailynn kneels to lay white flowers at a modest headstone in a vast quiet graveyard.' },
    { src: 'assets/cg/behind-the-dark-lord.jpg', kind: 'cg', ratio: '16/9', spoiler: 2, title: 'The Woman Behind the Dark Lord',
      alt: 'In a cluttered secret workshop, Verity, plum-haired and in her wine-coloured coat, stands small and awkwardly cheerful beside the colossal inactive armour of Mendax.' },
    { src: 'assets/emotion/verity-excited.png', kind: 'emotion', ratio: '3/4', spoiler: 2, title: 'Verity — Unrestrained Excitement',
      alt: 'Verity grinning crookedly and gesturing wildly, overjoyed that someone is interested in one of her peculiar ideas.' },
    { src: 'assets/emotion/mia-tender.png', kind: 'emotion', ratio: '3/4', spoiler: 0, title: 'Mia — Tender',
      alt: 'Mia smiling softly, her hands clasped near her heart.' },
    { src: 'assets/emotion/mia-unguarded.png', kind: 'emotion', ratio: '3/4', spoiler: 1, title: 'Mia — Unguarded',
      alt: 'Mia caught with a crooked, wildly excited grin, gesturing animatedly with her composure completely gone.' },
    { src: 'assets/emotion/demi-unimpressed.png', kind: 'emotion', ratio: '3/4', spoiler: 0, title: 'Demi — Unimpressed',
      alt: 'Demi looking up over her ledger with one eyebrow arched in withering patience.' },
    { src: 'assets/chibi/head-pat.png', kind: 'chibi', ratio: '1/1', spoiler: 0, title: 'Absolutely Not',
      alt: 'A chibi Lilianna reaches for a head pat while a chibi Demi glares and holds her ledger up like a shield.' },
    { src: 'assets/chibi/reasonable-idea.png', kind: 'chibi', ratio: '1/1', spoiler: 2, title: 'Another Completely Reasonable Idea',
      alt: 'A chibi Verity proudly unrolls an absurdly complicated parchment diagram in front of an exhausted chibi Demi.' },
    { src: 'assets/webtoon/rehearsing.png', kind: 'webtoon', ratio: '9/24', spoiler: 2, title: 'Rehearsing Mia',
      alt: 'A vertical comic: Verity practises her performance as the graceful healer Mia while Demi looks on.' },
    { src: 'assets/webtoon/petals.png', kind: 'webtoon', ratio: '9/24', spoiler: 2, title: 'Before They Touch the Ground',
      alt: 'A vertical comic: Verity pitches enchanted rose petals for Lilith’s entrance, Demi calls it excruciating, then corrects the timing.' }
  ]
};
