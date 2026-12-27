(() => {
'use strict';
const messages = {
  "en": {
    "coinName": "Coin Legion",
    "crownName": "Crown Sprint Workshop",
    "warducksName": "Warducks",
    "coinSubtitle": "Coin pusher & army defense · Godot 4.8",
    "coinIntro": "The pusher and the army share a budget, so each coin can go toward another drop or a new recruit.",
    "coinDesign": "From the machine to the battlefield",
    "coinEconomyTitle": "Choosing a drop lane",
    "coinEconomy": "Pick one of 15 drop slots and watch the moving shelves press into the coin towers. Iron, silver and gold that fall over the front edge go into the army budget.",
    "coinCommandTitle": "Managing the line",
    "coinCommand": "Adjust reinforcement targets for each troop type, switch the hero under your control and time their skills. Zoom in to see which lane needs help.",
    "chooseCase": "Project",
    "playFull": "Play full run",
    "jumpChapter": "Play from a chapter",
    "mediaError": "Video unavailable. Please reload the page to try again.",
    "wardBuildTitle": "Recording build",
    "wardBuild": "This offline World build reconnects the map to the game’s existing energy core item.",
    "coinFilm": "An eight-wave expedition",
    "coinRun": "Spend iron on the opening formation, then split resources between the pusher, reinforcements and heroes. Zoom in to see the front line hold against a boss, or check the ledger to see what the army costs.",
    "coinSeek0": "Deploy & push",
    "coinSeek1": "Summon a hero",
    "coinSeek2": "Ledger",
    "coinSeek3": "First boss",
    "coinSeek4": "Final boss",
    "coinSeek5": "Results",
    "crownFilm": "From workshop to podium",
    "crownRun": "Pick a bow, wings and a star decal for Milk Star. Follow it through seven sections to a last-minute lead in the switchbacks, then check all 15 places and choose a card for the next race.",
    "crownSeek0": "Choose a marble",
    "crownSeek1": "Workshop",
    "crownSeek2": "Race start",
    "crownSeek3": "Ice canyon",
    "crownSeek4": "Final sprint",
    "crownSeek5": "Results & cards",
    "wardFilm": "An airborne raid",
    "wardRun": "This solo run uses the World map. Buy a transport helicopter, land near the city and attack the core housing on foot. Breaking it is only half the job: the core must make it back to friendly territory.",
    "wardSeek0": "Loadout & map",
    "wardSeek1": "Buy a helicopter",
    "wardSeek2": "Takeoff",
    "wardSeek3": "Attack the core",
    "wardSeek4": "Extract the core",
    "wardSeek5": "Results",
    "crownSubtitle": "3D marble racing and course building · Unreal Engine 5.9",
    "crownIntro": "I tested three sets of race rules with the same 30 starts, comparing wins by racing style and the gap between first and last place.",
    "crownSourceLabel": "View the Crown Sprint Workshop source on GitHub",
    "crownImplementation": "Racing and course editing",
    "crownRaceTitle": "Race flow",
    "crownRaceBody": "A gate releases the marbles together. They roll through layered tracks and turntables, and the game records their finishing order.",
    "crownWorkshopTitle": "Course Workshop",
    "crownWorkshopBody": "Build multi-level tracks, tune individual parts, and run fixed-step trials before exporting a track as a shareable .bogcourse file.",
    "warducksSubtitle": "2.5D multiplayer action prototype · Godot 4.7",
    "warducksIntro": "This solo run on the World map shows a helicopter raid from takeoff to extraction, with the core secured on foot and no kills.",
    "warducksSourceLabel": "View the Warducks source on GitHub",
    "warducksImplementation": "Team raids and multiplayer",
    "warducksRaidTitle": "Raid objective",
    "warducksRaidBody": "Teams loot supplies and haul them in inventories and vehicles. Delivering the contested core to your team's safe zone wins the round.",
    "warducksSessionTitle": "Session options",
    "warducksSessionBody": "The main menu supports solo play, hosting, and joining. Forkland is the default map.",
    "metaDescription": "Explore six game projects on a playable board, from Coin Legion and Crown Sprint Workshop to Warducks and three UE5 combat studies.",
    "pageTitle": "Adrian Xia · Game Design Portfolio",
    "skip": "Skip to main content",
    "languageLabel": "Switch language",
    "vergilLabel": "Vergil Combat",
    "vergilRole": "UE5 Blueprints · Personal study",
    "vergilName": "Vergil",
    "vergilType": "Devil May Cry 5 · Combat study",
    "vergilIntro": "I used UE5 Blueprints to give each of the three weapons its own combos and show hits through enemy reactions.",
    "vergilPlay": "Play the Vergil combat demo, 4 minutes 14 seconds",
    "vergilCredit": "Models and effects are third-party assets used for noncommercial study.",
    "vergilFocus": "Combat breakdown",
    "vergilComboTitle": "Weapon combos",
    "vergilCombo": "I started with movement and jumping, then set up distinct attack animations and combo sequences for each weapon.",
    "vergilHitTitle": "Hit reactions",
    "vergilHit": "Both the player and AI enemies react to hits. Blade trails make the path of each swing visible.",
    "vergilUiTitle": "Score and resources",
    "vergilUi": "The interface uses Niagara UI Renderer and displays combat ratings, resources and audio visualization.",
    "vergilPlayerTitle": "Vergil combat study · UE5 Blueprint demonstration",
    "vergilRead": "Read the Vergil chapter of my Devil May Cry 5 analysis (Chinese)",
    "resumeName": "Résumé",
    "crunchSystems": "Core systems",
    "crunchAbilities": "Character abilities",
    "crunchProgression": "Stat progression",
    "crunchShop": "Resources and shop",
    "crunchTeams": "Teams and respawning",
    "crunchRole": "UE C++ · Multiplayer demo",
    "crunchType": "Multiplayer MOBA",
    "crunchIntro": "With enough gold, players can buy the last ingredient and craft the item immediately, even with a full inventory.",
    "crunchSourceLabel": "View the Crunch source code on GitHub",
    "sourceCTA": "View source",
    "crunchMatchTitle": "Match flow",
    "crunchMatchBody": "I built character movement, team, death, and respawn logic, and implemented AI enemies and the Storm Core mechanic.",
    "crunchResourcesTitle": "Characters and resources",
    "crunchResourcesBody": "GAS handles abilities and attributes. A purchase checks gold and capacity before inventory logic combines items, grants equipment and updates the UI.",
    "warriorSystems": "Core systems",
    "warriorInput": "Data-driven input",
    "warriorAnimation": "Animation layers",
    "warriorAI": "Enemy AI",
    "warriorRole": "UE C++ · Combat prototype",
    "warriorType": "Action RPG demo",
    "warriorIntro": "For each attack, the input layer reads the command, the ability layer checks the conditions and the animation layer plays the move.",
    "warriorSourceLabel": "View the Warrior source code on GitHub",
    "warriorCombatTitle": "Combat framework",
    "warriorCombatBody": "I built the framework from the underlying C++ classes through to gameplay logic and integrated GAS, with clear roles for input, abilities, and animation.",
    "warriorDeliveryTitle": "Project deliverables",
    "warriorDeliveryBody": "I implemented enemy AI, delivered a playable demo, and documented the technical design and implementation of the combat system.",
    "combatNoteTitle": "Diagnosing a failed attack: input, ability and animation",
    "combatNoteBody": "Trace a single attack to see what each module handles. The input layer reads the player’s action, the ability layer checks trigger conditions and combat rules, and the animation layer presents the action. If an attack fails to trigger as expected, follow those three steps to check the input mapping, ability conditions, and animation transitions.",
    "brandRole": "Game Design Portfolio",
    "articleLibrary": "Articles",
    "boardTitle": "Project board",
    "boardIntro": "Pick a project or the crown for my résumé.",
    "sceneLabel": "3D project board. Enter to choose a project, arrows to rotate, plus and minus to zoom, Home to reset.",
    "mouseHint": "Pieces follow your cursor · Middle-drag to orbit · Scroll to zoom",
    "touchHint": "Drag to rotate · Pinch to zoom",
    "fallbackHint": "Static view. Select a project label to open its details.",
    "viewControls": "View controls",
    "resetView": "Reset view",
    "zoomOut": "Zoom out",
    "zoomIn": "Zoom in",
    "caseNavigation": "Switch project",
    "closeProject": "Close project details",
    "crunchCoverAlt": "Cover of the Crunch multiplayer MOBA development introduction",
    "crunchCoverCaption": "Crunch · Introduction video cover",
    "crunchPlayerTitle": "Crunch multiplayer MOBA development · Introduction",
    "warriorCoverAlt": "Warrior demo cover showing a forest combat scene",
    "warriorCoverCaption": "Warrior · Demo cover",
    "playDemo": "Play demo",
    "openBilibili": "Bilibili",
    "demoSection": "Demo video",
    "crunchImplementation": "Systems implementation",
    "warriorImplementation": "Combat implementation",
    "warriorPlayerTitle": "Warrior demo video",
    "opNav": "Main navigation",
    "opIndex": "Projects",
    "opWriting": "Articles",
    "opResume": "Résumé",
    "opReplay": "Replay intro",
    "opMouse": "Drag to orbit · Select a piece",
    "opStatic": "Select a piece or open Projects",
    "opSelected": "Selected work",
    "opView": "View project",
    "opPrev": "Previous project",
    "opNext": "Next project",
    "opCloseList": "Close projects",
    "opDark": "Switch to night",
    "opDay": "Switch to daylight",
    "opCoin": "Push coins to hire troops and repel eight waves.",
    "opRace": "Build a track and race 15 marbles.",
    "opDuck": "Seize the core and fly it out by helicopter.",
    "opCrunch": "See MOBA skills, item crafting and respawns.",
    "opWarrior": "Trace an RPG attack from input to animation.",
    "opVergil": "Compare combos across three weapons.",
    "opShare": "Copy link",
    "opCopied": "Copied",
    "opManual": "Copy this link",
    "opNextTitle": "Up next",
    "opNote": "Design note",
    "opBack": "Back to board",
    "opSoundYes": "Enable board sound",
    "opSoundNo": "Mute board sound",
    "opScene": "Pick a piece or open Projects.",
    "opFacts": "Implementation",
    "opPickPlay": "Play a chapter",
    "opWatch": "Watch demo",
    "noteCoinlegion": "In wave four, you have one iron coin left, earn one per kill and need three to hire a guard.",
    "noteCrownsprint": "At 0:08 the pink bow fills the top of the marble. At 1:19 it is a few pixels wide, so the highlighted portrait in eighth place provides another cue. I still need to test how often the bow alone is enough.",
    "noteWarducks": "Carrying the core cost me about 7 km/h, so I skipped looting on the way back; the effect on pursuers still needs multiplayer testing.",
    "noteCrunch": "When a material will not fit, the server tries to complete a recipe with it. A successful combination grants the item and charges the player. A failed one leaves their gold alone.",
    "noteWarrior": "I leave the animation alone at first. If input was registered but the ability did not start, I check its conditions. Only once it activates do I look at animation transitions.",
    "noteVergil": "Blade trails show reach and reactions signal a hit; one way to test this is to hide the weapon and watch the enemy’s pose before the next swing.",
    "opPause": "Pause",
    "opContinue": "Resume",
    "myPart": "My role",
    "coinPart": "Coin economy, reinforcements and wave pacing",
    "crownPart": "Race rules, testing, balance and editor",
    "duckPart": "Loot, vehicle transport and core extraction",
    "crunchPart": "Abilities, teams, respawns and inventory",
    "warriorPart": "Solo development of the combat system and enemy AI",
    "vergilPart": "Blueprint combos, hit reactions and VFX integration",
    "sinceCrown": "Nov 2026 – present",
    "sinceDuck": "Aug 2026 – present",
    "periodCrunch": "Nov 2025 – Feb 2026",
    "periodWarrior": "May – Nov 2025",
    "periodVergil": "Feb – Apr 2025",
    "coinChange": "Pacing notes",
    "recordHeader": "Pacing notes",
    "coinProblem": "Spacing out enemy spawns extended eight waves from about 5½ to 10 minutes",
    "coinRevision": "I wanted a ten-minute battle. Enemies arrived too fast, so I kept the first row immediate and spaced the rest out to each wave’s deadline. The six-second breaks stayed.",
    "oldTiming": "Before",
    "newTiming": "After",
    "coinCaveat": "Fixed-income simulation without coin physics. Eight waves and 1,187 enemies finished 13.7 seconds over target. Times are on the battle clock, not player averages or video duration.",
    "coinCheck": "3:51　Play the ledger clip",
    "coinEnd": "10:49　See the result",
    "editorHeader": "Course editor",
    "editorTitle": "Comparing marble paths before and after moving a rail",
    "editorBody": "A race ends with a ranking. In the editor I need to spot a marble getting stuck. A fixed time step lets me change one part, compare routes, then export a .bogcourse file.",
    "editorShow": "See the actual editor and test coverage",
    "editorAlt": "Gravity Corridor in the editor, with parts on the left, dimensions on the right and a test run control at the top.",
    "editorCheck": "Editor screenshot, separate from the race recording. The project’s automation report lists seven passing editor cases, including trials, layout, parts and file transfer. These are not player tests.",
    "compareRoute": "Compare the flights",
    "outbound": "1:25　Outbound · empty",
    "inbound": "2:30　Return · core aboard",
    "routeBound": "World map, solo recording. The core travelled about 695 m in a zero-kill win. This footage does not demonstrate multiplayer combat or networked victory checks.",
    "recordRange": "Solo run",
    "readDemo": "Viewing guide · not frame data",
    "swing": "Swing",
    "hit": "Reaction",
    "chain": "Follow-up",
    "tinyCV": "CV",
    "shortGuide": "Drag to turn · Tap a piece",
    "dirCoin": "Godot · Economy & pacing",
    "dirRace": "UE5 · Race balance & AI-assisted prototyping",
    "dirDuck": "Godot · Solo extraction run",
    "dirCrunch": "UE C++ · MOBA, abilities & inventory",
    "dirWarrior": "UE C++ · GAS combat & enemy AI",
    "dirVergil": "UE5 Blueprints · Combos & hit reactions",
    "ledgerHeading": "Inspect the ledger",
    "ledgerStamp": "3:52 · Wave four",
    "ledgerPaid": "Dropped",
    "ledgerArmy": "Army & upgrades",
    "ledgerLeft": "Iron left",
    "ledgerAlt": "Wave four ledger: 75 iron coins dropped. Army and upgrades cost 280 iron, 12 silver and one gold. One coin of each remains.",
    "ledgerExplain": "The film reads 3:52 and the battle clock 3:20. Only iron coins are shown here. The 280 includes upgrades as well as troop costs. The pacing test below is a separate simulation.",
    "ledgerZoom": "Show the full frame",
    "ledgerCrop": "Enlarge the ledger",
    "seeBow": "0:08　Close-up",
    "seeTrack": "1:19　Wide shot",
    "ruleTitle": "Change a condition",
    "fullTest": "Enough gold, no space, and the material cannot stack.",
    "fitsRecipe": "Recipe complete",
    "missingPart": "Still missing a part",
    "grantItem": "Grant the crafted item, then charge for the part.",
    "declineItem": "Decline the purchase. Both inventory and gold stay unchanged.",
    "buyProof": "Read the purchase check",
    "toggleTest": "Toggle skill input: skip, try to activate or cancel",
    "notBound": "Tag mismatch",
    "idleAbility": "Inactive",
    "activeAbility": "Active",
    "skipInput": "Skip this ability and look for the next matching input tag.",
    "activate": "An exact match attempts activation. Ability requirements can still prevent it.",
    "cancel": "The matching toggle ability is already active, so the same press cancels it.",
    "tagProof": "Read the input handler",
    "ruleOnly": "Rule illustration based on project code, not a live engine test.",
    "names": "Names",
    "showNames": "Show all names",
    "closeNames": "Hide all names",
    "miniBio": "Design ideas, made playable.",
    "workCount": "6 works",
    "moreWorks": "Scroll for more",
    "fastCoin": "3:50　Watch the balance fall to one",
    "hudMachine": "Coin pusher on the left, defense on the right",
    "hudIron": "Iron",
    "hudWave": "Wave",
    "hudCamp": "Camp health",
    "hudDrop": "Deposited",
    "hudSpend": "Army and upgrades",
    "hudRemains": "Iron left",
    "proofShort": "Try the rule",
    "jumpBalance": "Tuning",
    "raceNotes": "Balance notes",
    "balanceStyles": "Race results",
    "balanceBlocks": "Blocks & counters",
    "raceProblem": "Pursuit wins: 14 → 11 → 15. The initial gain did not last.",
    "raceFix": "Each build ran 30 hands-off races with the same seeds, starting positions and layouts. I adjusted how mass affected dashes and recoil, then changed routing and surface drag.",
    "winT": "Pursuit",
    "winP": "Positioning",
    "winOther": "Other styles",
    "winLegend": "Each dot is a winner. A column compares the same race setup.",
    "winDates": "Build",
    "raceBase": "Baseline",
    "racePass": "Tuned",
    "raceShip": "Final",
    "raceGap": "Gap",
    "raceT": "Pursuit wins",
    "raceP": "Positioning wins",
    "raceStats": "15 marbles per race, 450 starts per build. Each highlighted style has 90 starts. Gap is the mean time between the first and last finisher.",
    "raceCaveat": "For release, I prioritized making repeated counters harder. Perfect blocks fell to 70.7% of successful blocks, but Pursuit still dominated. Several rules changed, so the rise in wins cannot be pinned on blocks alone.",
    "guardProblem": "Precise blocks fell from 89.4% to 70.7% of successful blocks",
    "guardFix": "Repeated counters came too easily. I narrowed the precision window to 0.15 seconds and limited counter priority to precise blocks.",
    "guardBase": "Before",
    "guardShip": "Final",
    "guardShare": "Precise blocks as a share of successful blocks",
    "guardLimit": "This separate comparison uses 30 hands-off races per build. Perfect blocks fell by 18.7 percentage points. Only playtesting can tell us whether players feel less pressure.",
    "crownSkillTitle": "Card rules",
    "crownSkillBody": "I defined the triggers and targets for each fate card. I check two boundaries: invalid targets must be ignored and effects must reset on expiry or at the next race.",
    "peekHeading": "3:52 · Iron ledger",
    "peekEnlarge": "Pause & inspect",
    "returnFilm": "Back to the recording",
    "mapLimit": "Hide names to zoom in further",
    "tapPiece": "Tap a piece",
    "dragBoard": "Drag to turn",
    "keyBoard": "Enter to browse · Arrows to turn · ± Zoom",
    "keyTurn": "Enter to browse · Arrows to turn",
    "keyMap": "Tab to browse · Enter to open",
    "ironHold": "Save for a guard",
    "ironDrop": "Play the pusher",
    "ironNow": "Iron left",
    "ironGoal": "Kills needed",
    "ironSaveResult": "Two more kills will pay for a guard.",
    "ironUseResult": "No return costs one extra kill. One iron breaks even. With two back, the guard is just one kill away.",
    "ironScope": "The figures assume no payouts or other transactions. Whether players hesitate at a low balance still needs playtesting.",
    "jumpFate": "AI + testing",
    "fateHeadline": "F09 · Speed Leech: speed transfer and protection on impact",
    "fateScope": "I specified the trigger and eligible targets. AI helped implement the effect. To check the result, I compared both speeds and tested hits that should do nothing.",
    "fateClip": "Speed Leech · silent recording at half speed",
    "fateAct": "Play 6 s replay",
    "fateStop": "Zoom on impact",
    "fateHeld": "Full frame",
    "fateSource": "In-game · 0.5× · silent",
    "fateClock": "Race time 6.07 s · Speed (cm/s)",
    "fateResult": "No. 01 hit No. 09. The first gained as much speed as the second lost. This rule transfers speed, not momentum.",
    "fateDefence": "Active defense or a block prevents the transfer.",
    "fateTarget": "Both the pair and the target are protected for two seconds. A third marble cannot drain the target again during that window.",
    "fateEnd": "The effect can trigger again once defense and target protection expire.",
    "fateTriple": "In a three-way collision, only one pair resolves in a frame.",
    "fateOrder": "Reversing or duplicating the collision callbacks must not change the result.",
    "fateTests": "5 edge cases passed at 30 and 60 Hz",
    "fateLimit": "These are separate rule tests in the project. The replay above shows just one collision.",
    "fateError": "Replay unavailable. Open the clip directly",
    "shortVergil": "Vergil",
    "coinBuild": "Dec 2026 · Prototype video",
    "raceNextTest": "Next test: run the shipped and experimental versions on the same new seeds. Pair results by seed, changing only counter priority. If Pursuit wins under 50% and the mean finish gap is no larger than the control’s, test counter pressure with players.",
    "limitNote": "Hide names to zoom",
    "compactTap": "Tap piece",
    "compactDrag": "Drag board",
    "coinAccess": "Gameplay recording only. No public build on this site.",
    "spotTitle": "Six-second close-up: a coin drop and the streak counter",
    "spotLabel": "Coin drops at the front of the machine. Silent crop at original speed.",
    "spotVideo": "7:54–8:00 · Original speed, silent",
    "spotReading": "The drop counter holds at 30 for five seconds. In the last second the display switches from “+1 iron” to “3 / 5 in a row.”",
    "spotMoney": "+1 iron",
    "spotStreak": "3 / 5 in a row",
    "spotExplain": "A later sequence from the same run, not the result of the wave-four choice. The streak counts coins, not net profit from a single drop.",
    "spotHold": "Pause on a frame",
    "spotPlay": "Play from start",
    "spotBack": "Watch in context",
    "spotError": "Clip unavailable. Try the full recording.",
    "allNames": "Show all names",
    "lensKey": "The # labels identify the marbles. 09/15 in the full frame is the race position.",
    "lensAlt": "Impact detail. Purple #09 on the left loses 6.75 cm/s. Red #01 on the right gains 6.75 cm/s.",
    "auditTitle": "Balance changes when coins go in and pay out",
    "auditGuide": "Select a time to inspect the frame. Each pair is 0.25 s apart. The detail shows iron, enemies left and the machine readout.",
    "auditSpend": "Spent, no immediate return",
    "auditEarn": "Coins fall in succession",
    "auditSpent": "36 of 36 enemies left. The drop count stays at 4.",
    "auditEarned": "164 of 250 enemies left. The streak reaches 2 of 5.",
    "auditLimit": "The enemy count stays constant in each window. The first shows a delay, not a permanent loss. The later return cannot be attributed to that feed or used to estimate odds.",
    "auditIron": "Iron",
    "auditError": "Frame unavailable. See the same time in the full recording.",
    "ruleEvent": "15-marble race · Fate card",
    "backToRace": "Overview",
    "closeCV": "Close résumé",
    "ordinal": "Project {n} of {all}.",
    "briefKeys": "Enter: pick",
    "briefTurn": "↔: turn",
    "boardTag": "Life is like chess",
    "boardInvitation": "Pick a piece to watch a clip of my work.",
    "playerRetry": "Reload",
    "playerReloading": "Retrying…",
    "playerLoading": "Loading…",
    "playerLabel": "Bilibili player",
    "playerSlow": "Loading slowly",
    "gamesName": "Play log",
    "closeGames": "Close play log",
    "panelWait": "Opening…",
    "panelFail": "This section could not load.",
    "panelRetry": "Try again",
    "localCopied": "Copied the public URL, not local edits."
  },
  "ja": {
    "coinName": "コイン軍団",
    "crownName": "Crown Sprint Workshop",
    "warducksName": "Warducks",
    "coinSubtitle": "コインプッシャーと防衛戦 · Godot 4.8",
    "coinIntro": "コイン投入と兵の補充には同じ軍資金を使うため、追加の払い出しを狙うか、増援に回すかを選びます。",
    "coinDesign": "台と戦場のつながり",
    "coinEconomyTitle": "投入口の選択",
    "coinEconomy": "15か所の投入口を選び、プッシャーがコインの塔を押す様子を観察します。手前に落ちた鉄貨、銀貨、金貨は軍資金になります。",
    "coinCommandTitle": "戦線の調整",
    "coinCommand": "兵種ごとの補充目標を変え、操作する英雄を切り替えてスキルを使います。戦場を拡大すれば、増援が必要なルートを見分けられます。",
    "chooseCase": "作品",
    "playFull": "通しプレイ",
    "jumpChapter": "チャプターから再生",
    "mediaError": "動画を読み込めませんでした。ページを再読み込みしてください。",
    "wardBuildTitle": "収録バージョン",
    "wardBuild": "Worldマップのソロプレイを収録。収録用コピーでは既存のエネルギーコアをこのマップからも参照できるようにしました。",
    "coinFilm": "全8ウェーブの遠征",
    "coinRun": "鉄貨で初期部隊を編成し、追加の投入、増援、英雄の召喚に資源を振り分けます。戦場を拡大するとボスを迎え撃つ前線が見え、遠征台帳では資源の収支を確認できます。",
    "coinSeek0": "編成と投入",
    "coinSeek1": "英雄召喚",
    "coinSeek2": "遠征台帳",
    "coinSeek3": "ボス出現",
    "coinSeek4": "最終決戦",
    "coinSeek5": "戦績",
    "crownFilm": "カスタマイズから優勝まで",
    "crownRun": "リボン、翼、星のステッカーを付けた「ミルクスター」を全 7 区間にわたって追います。最後の折り返しで首位に立ち、ゴール後は全 15 個の順位と次のレースのカード選択までを収録しました。",
    "crownSeek0": "ビー玉選び",
    "crownSeek1": "工房",
    "crownSeek2": "スタート",
    "crownSeek3": "氷の峡谷",
    "crownSeek4": "首位争い",
    "crownSeek5": "結果とカード",
    "wardFilm": "ヘリで挑むコア奪取作戦",
    "wardRun": "Worldマップのソロプレイです。セーフゾーンで輸送ヘリを購入し、市街地の近くに着陸。徒歩で装置を破壊し、コアを自陣のセーフゾーンに持ち帰って初めて勝利となります。",
    "wardSeek0": "出撃準備",
    "wardSeek1": "ヘリ購入",
    "wardSeek2": "離陸",
    "wardSeek3": "装置破壊",
    "wardSeek4": "コア輸送",
    "wardSeek5": "勝利判定",
    "crownSubtitle": "3Dビー玉レースとコース制作 · Unreal Engine 5.9",
    "crownIntro": "同じ 30 組のスタート条件で 3 つのルールを試し、タイプ別の優勝回数と先頭から最後尾までのタイム差を比べました。",
    "crownSourceLabel": "GitHubでCrown Sprint Workshopのソースコードを見る",
    "crownImplementation": "レースとコース編集",
    "crownRaceTitle": "レースの流れ",
    "crownRaceBody": "ゲートが開くとビー玉が一斉にスタートし、複数階のレールや回転台を通過します。ゴール順はリザルトに記録されます。",
    "crownWorkshopTitle": "コース工房",
    "crownWorkshopBody": "複数階のコースを組み立て、パーツを調整し、固定時間刻みのシミュレーションで試走できます。コースは.bogcourse形式で書き出して共有できます。",
    "warducksSubtitle": "2.5Dマルチプレイアクションの試作 · Godot 4.7",
    "warducksIntro": "World マップのソロプレイで、ヘリの離陸から徒歩でのコア奪取、敵を一人も倒さずに帰還するまでを収録しました。",
    "warducksSourceLabel": "GitHubでWarducksのソースコードを見る",
    "warducksImplementation": "チームレイドとマルチプレイ",
    "warducksRaidTitle": "レイドの勝利条件",
    "warducksRaidBody": "チームで物資を集め、インベントリや車両で運びます。争奪したコアを自チームのセーフゾーンへ届けると勝利します。",
    "warducksSessionTitle": "プレイ方法",
    "warducksSessionBody": "メインメニューからソロプレイ、ホスト、セッションへの参加を選べます。標準マップはForklandです。",
    "metaDescription": "ボードの駒から、コイン軍団、Crown Sprint Workshop、Warducks、UE5 のアクションなど、6 つの作品を紹介します。",
    "pageTitle": "Adrian Xia · ゲームデザイン作品集",
    "skip": "本文へ移動",
    "languageLabel": "表示言語を切り替える",
    "vergilLabel": "バージルの戦闘",
    "vergilRole": "UE5 ブループリント · 個人制作",
    "vergilName": "バージル",
    "vergilType": "『デビル メイ クライ 5』アクション再現デモ",
    "vergilIntro": "UE5 のブループリントで武器 3 種に個別のコンボを設定し、命中が敵の被弾動作で分かるようにしました。",
    "vergilPlay": "バージルのアクションデモを再生（4分14秒）",
    "vergilCredit": "モデルやエフェクトなどは外部素材で、非営利の学習目的で使用しています。",
    "vergilFocus": "戦闘システムの解説",
    "vergilComboTitle": "武器別のコンボ",
    "vergilCombo": "移動とジャンプを土台に、武器ごとに攻撃アニメーションとコンボを設定しました。",
    "vergilHitTitle": "ヒットと被弾",
    "vergilHit": "プレイヤーとAIの敵の双方に被弾リアクションを実装。斬撃の軌跡をエフェクトで表現しました。",
    "vergilUiTitle": "評価とリソース表示",
    "vergilUi": "Niagara UI Rendererを使った画面演出に加え、戦闘評価、リソース情報、音声の視覚化を紹介します。",
    "vergilPlayerTitle": "バージルのアクション再現 · UE5ブループリントの実演と解説",
    "vergilRead": "関連記事：『デビル メイ クライ 5』分析・バージル編（中国語）",
    "resumeName": "履歴書",
    "crunchSystems": "主なシステム",
    "crunchAbilities": "キャラクタースキル",
    "crunchProgression": "ステータス成長",
    "crunchShop": "リソースとショップ",
    "crunchTeams": "チームとリスポーン",
    "crunchRole": "UE C++ · マルチプレイ対戦デモ",
    "crunchType": "マルチプレイMOBA",
    "crunchIntro": "所持金が足りていれば、持ち物が満杯でも最後の素材を購入し、その場で装備を合成できます。",
    "crunchSourceLabel": "GitHubでCrunchのソースコードを見る",
    "sourceCTA": "ソースコードを見る",
    "crunchMatchTitle": "試合進行",
    "crunchMatchBody": "キャラクター移動、チーム編成、死亡、リスポーンの処理を構築し、敵AIとStorm Coreの仕組みを実装しました。",
    "crunchResourcesTitle": "キャラクターとリソース",
    "crunchResourcesBody": "GAS でスキルと属性を扱う。購入時に所持金と容量を確認し、合成・装備の付与・UI の更新につなぐ。",
    "warriorSystems": "主なシステム",
    "warriorInput": "データ駆動の入力",
    "warriorAnimation": "アニメーションレイヤー",
    "warriorAI": "敵AI",
    "warriorRole": "UE C++ · 戦闘プロトタイプ",
    "warriorType": "アクションRPGのデモ",
    "warriorIntro": "攻撃時は入力層がコマンドを読み取り、スキル層が発動条件を判定し、アニメーション層が技の動きを再生します。",
    "warriorSourceLabel": "GitHubでWarriorのソースコードを見る",
    "warriorCombatTitle": "バトルの基盤",
    "warriorCombatBody": "基盤となるC++クラスからゲームプレイのロジックまでを組み立て、GASを統合して入力、スキル、アニメーションの責務を明確にしました。",
    "warriorDeliveryTitle": "制作成果",
    "warriorDeliveryBody": "敵AIを実装してプレイ可能なデモを完成させ、バトルシステムの技術設計と実装過程を文書化しました。",
    "combatNoteTitle": "入力・スキル・アニメーションの順に技が出ない原因を調べる",
    "combatNoteBody": "一つの攻撃を追うと、各モジュールの役割を確認できます。入力層はプレイヤーの操作を読み取り、スキル層は発動条件と戦闘ルールを処理し、アニメーション層は動作を表現します。攻撃が想定どおりに発動しない場合は、この順序で入力マッピング、スキルの発動条件、アニメーション遷移を確認できます。",
    "brandRole": "ゲームデザイン作品集",
    "articleLibrary": "記事",
    "boardTitle": "作品ボード",
    "boardIntro": "王冠で履歴書、ほかの駒でプロジェクトを表示",
    "sceneLabel": "3D 作品ボード。Enter で作品を選択、矢印で回転、プラスとマイナスで拡大・縮小、Home で視点をリセット。",
    "mouseHint": "駒はカーソルを追います · 中ボタンで回転 · ホイールで拡大・縮小",
    "touchHint": "ドラッグで回転 · ピンチで拡大・縮小",
    "fallbackHint": "静止画を表示しています。作品ラベルから詳細を開けます。",
    "viewControls": "視点操作",
    "resetView": "視点をリセット",
    "zoomOut": "縮小",
    "zoomIn": "拡大",
    "caseNavigation": "作品を切り替える",
    "closeProject": "作品の詳細を閉じる",
    "crunchCoverAlt": "マルチプレイMOBA「Crunch」の開発紹介動画のサムネイル",
    "crunchCoverCaption": "Crunch · 開発紹介動画のサムネイル",
    "crunchPlayerTitle": "マルチプレイMOBA「Crunch」の開発紹介動画",
    "warriorCoverAlt": "森での戦闘シーンを使用したWarriorのデモ動画のサムネイル",
    "warriorCoverCaption": "Warrior · デモ動画のサムネイル",
    "playDemo": "デモを再生",
    "openBilibili": "Bilibili",
    "demoSection": "デモ動画",
    "crunchImplementation": "システムの実装",
    "warriorImplementation": "バトルの実装",
    "warriorPlayerTitle": "Warriorのデモ動画",
    "opNav": "メインメニュー",
    "opIndex": "作品一覧",
    "opWriting": "記事",
    "opResume": "履歴書",
    "opReplay": "もう一度",
    "opMouse": "ドラッグで回転・駒を選択",
    "opStatic": "駒または作品一覧から選択",
    "opSelected": "代表作品",
    "opView": "作品を見る",
    "opPrev": "前の作品",
    "opNext": "次の作品",
    "opCloseList": "一覧を閉じる",
    "opDark": "夜の照明へ",
    "opDay": "昼の照明へ",
    "opCoin": "コインを落として兵を雇い、全 8 波を守り抜く。",
    "opRace": "コースを作り、15 個の玉を競わせる。",
    "opDuck": "徒歩でコアを奪い、ヘリで自陣まで運ぶ。",
    "opCrunch": "MOBA でスキル、装備合成、復活の仕組みを実演。",
    "opWarrior": "アクション RPG で入力から技の発動までを追う。",
    "opVergil": "バージルの武器 3 種のコンボと敵の被弾反応を実演。",
    "opShare": "リンクをコピー",
    "opCopied": "コピーしました",
    "opManual": "リンクを選択してコピー",
    "opNextTitle": "次の作品",
    "opNote": "設計ノート",
    "opBack": "ボードへ戻る",
    "opSoundYes": "効果音をオン",
    "opSoundNo": "効果音をオフ",
    "opScene": "駒を選ぶか、作品一覧からご覧ください。",
    "opFacts": "実装",
    "opPickPlay": "チャプター再生",
    "opWatch": "デモを再生",
    "noteCoinlegion": "第 4 波の残りは鉄貨 1 枚で、敵を 1 体倒すと 1 枚増え、盾兵の雇用には 3 枚必要です。",
    "noteCrownsprint": "0:08 ではピンクのリボンが玉の上部を覆う。1:19 の遠景では数ピクセルになり、左の 8 位にある強調表示の顔も手掛かりになる。リボンだけで見分けられるかは未検証。",
    "noteWarducks": "コアを積むと時速が約 7 km 落ちたため、帰りは物資を拾わずに直帰しました。追う側への影響は対人プレイで検証が必要です。",
    "noteCrunch": "新しい素材をそのまま入れられなければ、サーバーは先に合成を試す。成功時は完成品を渡して代金を引き、失敗時は所持金を変えない。",
    "noteWarrior": "最初からアニメーションを直さない。入力済みでも技が出なければ発動条件を、発動していれば動きの遷移を調べる。",
    "noteVergil": "剣の軌跡はリーチ、被弾動作は命中を示します。検証では武器を隠し、次の一撃までの敵の姿勢だけに注目します。",
    "opPause": "一時停止",
    "opContinue": "再生を続ける",
    "myPart": "担当",
    "coinPart": "コイン経済・自動補充・襲撃のペース設計",
    "crownPart": "レース設計、カード検証、調整、コース編集",
    "duckPart": "物資回収・乗り物・コアの搬送",
    "crunchPart": "スキル・チーム・復活・インベントリ",
    "warriorPart": "戦闘システムと敵 AI の個人開発",
    "vergilPart": "ブループリントでのコンボ・被弾反応・演出の実装",
    "sinceCrown": "2026.11 〜 現在",
    "sinceDuck": "2026.08 〜 現在",
    "periodCrunch": "2025.11 〜 2026.02",
    "periodWarrior": "2025.05 〜 2025.11",
    "periodVergil": "2025.02 〜 2025.04",
    "coinChange": "調整記録",
    "recordHeader": "調整記録",
    "coinProblem": "出現間隔の調整で 8 波の戦闘時間が約 5 分半から約 10 分に",
    "coinRevision": "目標は約 10 分。敵が早く出揃ってしまうため、各波の先頭列はすぐに出し、残りは目標時刻まで分散させた。波の間の準備は 6 秒のまま。",
    "oldTiming": "調整前",
    "newTiming": "調整後",
    "coinCaveat": "落下物理を切り離し、収入を固定したシミュレーション。全 8 波、敵 1,187 体で目標より 13.7 秒長い。プレイヤー平均や動画の尺ではなく戦闘内の時間。",
    "coinCheck": "3:51　遠征台帳を見る",
    "coinEnd": "10:49　戦績を見る",
    "editorHeader": "コースエディター",
    "editorTitle": "レールの位置を変える前後で玉の軌道を比較",
    "editorBody": "本番は順位を競う。編集では、玉がどこで引っかかるかを探す。固定時間ステップで試走し、一か所だけ変えて経路を比較してから .bogcourse に書き出せる。",
    "editorShow": "エディターの実画面とテスト範囲を見る",
    "editorAlt": "「重力回廊」の編集画面。左は仕掛け、右はサイズ、上部は試走の操作。",
    "editorCheck": "レース映像とは別の編集画面。プロジェクトの自動テスト報告では、試走・配置・部品・ファイル転送など 7 件が成功。プレイテストの結果ではない。",
    "compareRoute": "往復を比べる",
    "outbound": "1:25　往路・空荷",
    "inbound": "2:30　復路・コア搭載",
    "routeBound": "World マップのソロ録画。約 695 m 運び、撃破数ゼロで勝利。対人戦やオンラインの勝敗同期は含まない。",
    "recordRange": "ソロ実演",
    "readDemo": "観察の順序・フレーム計測ではありません",
    "swing": "振り",
    "hit": "被弾",
    "chain": "次の技",
    "tinyCV": "履歴書",
    "shortGuide": "ドラッグで回転・タップで表示",
    "dirCoin": "Godot · 経済と防衛のペース",
    "dirRace": "UE5 · レース調整と AI 実装の検証",
    "dirDuck": "Godot · コア搬送のソロ実演",
    "dirCrunch": "UE C++ · MOBA・スキルと持ち物",
    "dirWarrior": "UE C++ · GAS 戦闘と敵 AI",
    "dirVergil": "UE5 BP · コンボと被弾",
    "ledgerHeading": "遠征台帳を拡大",
    "ledgerStamp": "動画 3:52・第 4 波",
    "ledgerPaid": "投入",
    "ledgerArmy": "軍費と強化",
    "ledgerLeft": "鉄貨残高",
    "ledgerAlt": "第 4 波の遠征台帳。投入は鉄貨 75 枚。軍費と強化に鉄 280、銀 12、金 1 を消費。残りは各 1 枚。",
    "ledgerExplain": "動画 3:52、戦闘内の時間は 3:20。ここでは鉄貨だけを集計。280 枚は補充だけでなく強化も含む。下の時間比較は別のシミュレーション。",
    "ledgerZoom": "全画面を表示",
    "ledgerCrop": "台帳部分を拡大",
    "seeBow": "0:08　装飾のアップ",
    "seeTrack": "1:19　コースの遠景",
    "ruleTitle": "条件を切り替える",
    "fullTest": "所持金は十分、空き枠なし、素材は重ねられない。",
    "fitsRecipe": "素材が揃う",
    "missingPart": "あと一つ不足",
    "grantItem": "合成した装備を渡して代金を引く。",
    "declineItem": "購入は成立せず、持ち物も所持金も変わらない。",
    "buyProof": "購入判定のコードを見る",
    "toggleTest": "切り替え型スキルの入力判定：スキップ、発動の試行、解除",
    "notBound": "タグ不一致",
    "idleAbility": "未発動",
    "activeAbility": "発動中",
    "skipInput": "このスキルを飛ばし、合致する入力タグを探す。",
    "activate": "完全一致なら発動を試みる。発動条件により失敗する場合もある。",
    "cancel": "対応する切り替え型スキルは既に発動中。同じ操作で解除する。",
    "tagProof": "入力処理のコードを見る",
    "ruleOnly": "プロジェクトのコードに基づく説明です。エンジンの実行結果ではありません。",
    "names": "作品名",
    "showNames": "作品名を表示",
    "closeNames": "作品名を隠す",
    "miniBio": "アイデアを、遊べる形に。",
    "workCount": "全 6 作",
    "moreWorks": "下にスクロール",
    "fastCoin": "3:50　残り 1 枚になる瞬間",
    "hudMachine": "左がコイン台、右が防衛戦",
    "hudIron": "鉄貨",
    "hudWave": "ウェーブ",
    "hudCamp": "拠点耐久",
    "hudDrop": "投入数",
    "hudSpend": "軍費と強化",
    "hudRemains": "鉄貨の残り",
    "proofShort": "ルールを試す",
    "jumpBalance": "調整記録",
    "raceNotes": "調整記録",
    "balanceStyles": "走り方と順位",
    "balanceBlocks": "ガードと反撃",
    "raceProblem": "追撃型の優勝は 14 → 11 → 15 回。初回の改善は続かなかった。",
    "raceFix": "各版でシード・初期位置・配置をそろえ、入力なしで 30 戦ずつ実施。質量差によるダッシュの推力と反動、進路選択、地面の抵抗を調整した。",
    "winT": "追撃型",
    "winP": "競り合い型",
    "winOther": "その他",
    "winLegend": "1 点が 1 レースの優勝者。縦の列は同じ条件です。",
    "winDates": "版",
    "raceBase": "調整前",
    "racePass": "初回調整",
    "raceShip": "最終版",
    "raceGap": "タイム差",
    "raceT": "追撃型",
    "raceP": "競り合い型",
    "raceStats": "1 レース 15 個、各版の出走数は延べ 450。表の 2 タイプは各 90 回出走。タイム差は先頭と最後尾のゴール時間差の平均です。",
    "raceCaveat": "最終版では連続反撃の抑制を優先。ガード成功のうちジャスト判定は 70.7% に下がったが、追撃型はなお優勢だ。複数の変更を含むため原因をガードだけには絞れない。",
    "guardProblem": "ジャストガードの割合が 89.4% から 70.7% に低下",
    "guardFix": "反撃が続きやすいため、ジャスト判定を 0.15 秒に短縮し、優先反撃をジャストガードに限定しました。",
    "guardBase": "変更前",
    "guardShip": "最終版",
    "guardShare": "ガード成功のうちジャスト判定の割合",
    "guardLimit": "初回調整とは別に各版で 30 戦ずつ自動走行した比較。ジャスト判定は 18.7 ポイント減った。体感への影響はプレイテストが必要だ。",
    "crownSkillTitle": "カードの判定",
    "crownSkillBody": "運命カードごとに発動条件と対象を定義。対象外なら無効になり、期限切れや次のレースで効果がリセットされることを確認項目にしました。",
    "peekHeading": "3:52・鉄貨の台帳",
    "peekEnlarge": "一時停止して拡大",
    "returnFilm": "動画に戻る",
    "mapLimit": "名前を非表示にするとさらに拡大できます",
    "tapPiece": "駒をタップ",
    "dragBoard": "ドラッグで回転",
    "keyBoard": "Enter で作品選択 · 矢印で回転 · ± 拡縮",
    "keyTurn": "Enter で作品選択 · 矢印で回転",
    "keyMap": "Tab で選択 · Enter で開く",
    "ironHold": "盾兵のために残す",
    "ironDrop": "もう 1 枚投入",
    "ironNow": "残りの鉄貨",
    "ironGoal": "必要な撃破数",
    "ironSaveResult": "あと 2 体倒せば盾兵を雇える。",
    "ironUseResult": "戻りがなければ敵を 1 体多く倒す必要がある。鉄貨 1 枚で元が取れ、2 枚ならあと 1 体で盾兵を雇える。",
    "ironScope": "表示値は払い戻しや他の収支を除いた試算。残高が減ると判断に迷うかは、今後のプレイテストで確かめたい。",
    "jumpFate": "AI 実装の検証",
    "fateHeadline": "F09・吸速ヒル：衝突時の速度移動と保護ルール",
    "fateScope": "発動条件と対象を私が定義し、効果の実装に AI を使った。検証では 2 球の速さの変化と、発動してはいけない衝突の両方を確認する。",
    "fateClip": "吸速ヒル・0.5 倍速の実機映像（無音）",
    "fateAct": "6 秒のスロー再生",
    "fateStop": "衝突を拡大",
    "fateHeld": "全体を表示",
    "fateSource": "実機映像 · 0.5× · 無音",
    "fateClock": "レース 6.07 秒時点・速さ（cm/秒）",
    "fateResult": "01 番が 09 番に衝突。01 番の加速分だけ 09 番が減速した。受け渡すのは運動量ではなく速さ。",
    "fateDefence": "防御中やガード成立時には奪えない。",
    "fateTarget": "同じペアと被弾側は 2 秒間保護され、別の玉からの連続吸収も防ぐ。",
    "fateEnd": "防御と対象保護が両方切れると再び発動可能。",
    "fateTriple": "3 球が同時にぶつかっても 1 フレームに処理するのは 1 組だけ。",
    "fateOrder": "衝突通知を逆順にしても、重複させても結果は変わらない。",
    "fateTests": "境界テスト 5 件・30 / 60 Hz ともに合格",
    "fateLimit": "これらはプロジェクトで別に実行したルールテスト。上の映像は衝突 1 回の記録。",
    "fateError": "動画を読み込めません。単独で開く",
    "shortVergil": "バージル",
    "coinBuild": "2026.12 · 試作映像",
    "raceNextTest": "次の検証案：新しいシードごとに現行版と実験版を対にして走らせる。実験版で変えるのは反撃の優先権だけ。追撃型の優勝率が 50% 未満で、首位と最下位の平均差が現行版以下なら、プレイヤーに反撃の負担を確かめてもらう。",
    "limitNote": "名前を隠すと拡大可",
    "compactTap": "タップ",
    "compactDrag": "ドラッグ",
    "coinAccess": "このサイトではプレイ映像のみを公開しています。",
    "spotTitle": "6 秒の拡大映像：鉄貨の落下と連続回数",
    "spotLabel": "手前に落ちるコイン。等速・音声なしの拡大映像。",
    "spotVideo": "7:54–8:00 · 等速・音声なし",
    "spotReading": "最初の 5 秒は落下数が 30 のまま。最後の 1 秒で「鉄貨 +1」から「連続落下 3 / 5」に変わる。",
    "spotMoney": "鉄貨 +1",
    "spotStreak": "連続落下 3 / 5",
    "spotExplain": "同じプレイの後半で、第 4 ウェーブの選択の結果ではない。連続落下数は、1 回の投入による純利益を示すものでもない。",
    "spotHold": "タップして一時停止",
    "spotPlay": "最初から再生",
    "spotBack": "本編で確認",
    "spotError": "映像を読み込めません。本編をご覧ください。",
    "allNames": "作品名を表示",
    "lensKey": "「#」はボール番号、元の映像の左上の 09/15 は順位です。",
    "lensAlt": "衝突の拡大図。左の紫の 09 番は秒速 6.75 cm 減速し、右の赤の 01 番は同じ分だけ加速。",
    "auditTitle": "実録比較：投入と払い戻しによる残高の変化",
    "auditGuide": "時刻を選ぶと元の映像の静止画を確認できます。各組は 0.25 秒間隔。鉄貨、残りの敵、筐体の表示を拡大しています。",
    "auditSpend": "投入直後、戻りなし",
    "auditEarn": "手前から連続で落下",
    "auditSpent": "敵は残り 36 / 36 体。落下枚数は 4 のまま。",
    "auditEarned": "敵は残り 164 / 250 体。筐体は「連続 2 / 5」と表示。",
    "auditLimit": "どちらも残りの敵数は変わりません。最初の区間で分かるのは、すぐに戻らなかったことだけです。後の区間をその 1 投の結果とは見なせず、確率も推定できません。",
    "auditIron": "鉄貨",
    "auditError": "画像を読み込めません。通し映像の同じ時刻をご確認ください。",
    "ruleEvent": "15 球のレース・運命カード",
    "backToRace": "作品概要",
    "closeCV": "履歴書を閉じる",
    "ordinal": "全 {all} 件のうち {n} 件目。",
    "briefKeys": "Enter 選択",
    "briefTurn": "矢印 回転",
    "boardTag": "人生はチェスのようなもの",
    "boardInvitation": "駒を選んで、作品の映像をご覧ください。",
    "playerRetry": "再読み込み",
    "playerReloading": "再接続中…",
    "playerLoading": "読み込み中…",
    "playerLabel": "Bilibili プレイヤー",
    "playerSlow": "読み込みが遅れています",
    "gamesName": "ゲーム遍歴",
    "closeGames": "ゲーム遍歴を閉じる",
    "panelWait": "読み込み中…",
    "panelFail": "読み込めませんでした。",
    "panelRetry": "再試行",
    "localCopied": "公開用の URL のみをコピーしました。ローカルの変更は含みません。"
  },
  "zh-CN": {
    "opNav": "主菜单",
    "opIndex": "作品目录",
    "opWriting": "文章",
    "opResume": "个人简历",
    "opReplay": "重播开场",
    "opMouse": "拖动旋转 · 点击棋子看项目",
    "opStatic": "点棋子或从目录选择项目",
    "opSelected": "精选作品",
    "opView": "查看项目",
    "opPrev": "上一个项目",
    "opNext": "下一个项目",
    "opCloseList": "关闭目录",
    "opDark": "切换到夜场",
    "opDay": "切换到日光",
    "opCoin": "推币赚军费，招兵抵挡八波进攻。",
    "opRace": "搭建赛道，让 15 颗弹珠同场竞速。",
    "opDuck": "夺取核心，驾驶直升机撤回安全区。",
    "opCrunch": "多人 MOBA 原型，展示角色技能、装备合成与复活机制。",
    "opWarrior": "演示动作 RPG 从按键到出招的流程。",
    "opVergil": "用三种武器演示连招和命中反馈。",
    "opShare": "复制链接",
    "opCopied": "已复制",
    "opManual": "复制此链接",
    "opNextTitle": "下一个作品",
    "opNote": "设计手记",
    "opBack": "返回棋盘",
    "opSoundYes": "开启棋盘音效",
    "opSoundNo": "关闭棋盘音效",
    "opScene": "点棋子查看作品，或使用作品目录。",
    "opFacts": "实现方式",
    "opPickPlay": "选择一个片段播放",
    "opWatch": "播放演示",
    "noteCoinlegion": "第 4 波还剩 1 枚铁币，每击杀一名敌人可得 1 枚，招募一名盾卫需要 3 枚。",
    "noteCrownsprint": "0:08，粉色蝴蝶结几乎占满弹珠顶部。1:19，镜头拉远，它只剩下几个像素。这时还可以对照左侧高亮的头像和第 8 名的位置。装饰能否单独帮玩家认出弹珠，仍需测试。",
    "noteWarducks": "载上核心后，直升机的时速下降了约 7 公里，我放弃沿途搜刮直接返航；减速对追击的影响还需联机验证。",
    "noteCrunch": "背包放不下新材料时，服务器先试着用它完成合成。能合成，就把成品放进背包并扣款；否则金币不动。",
    "noteWarrior": "先不改动画。如果输入已经识别、技能却没被触发，就去查释放条件。只有确认技能已启动，我才去查动作衔接。",
    "noteVergil": "刀光标出攻击范围，受击动作提示命中；验证时可以遮住武器，只看下一击前敌人的姿态变化。",
    "opPause": "暂停",
    "opContinue": "继续播放",
    "playFull": "播放全流程",
    "myPart": "我的工作",
    "coinPart": "推币经济、自动补员与八波攻防",
    "crownPart": "竞速规则、命运卡验收、平衡与赛道编辑器",
    "duckPart": "搜集、载具运输与夺核撤离流程",
    "crunchPart": "技能、队伍、复活与背包系统",
    "warriorPart": "独立实现战斗框架和敌人 AI",
    "vergilPart": "蓝图连招、受击反馈与特效接入",
    "sinceCrown": "2026.11 至今",
    "sinceDuck": "2026.08 至今",
    "periodCrunch": "2025.11 — 2026.02",
    "periodWarrior": "2025.05 — 2025.11",
    "periodVergil": "2025.02 — 2025.04",
    "coinIntro": "推币和招兵共用一笔军费，玩家可以投币争取更多回报，也可以把钱留给前线补兵。",
    "crownIntro": "我用相同的 30 组起跑条件测试三版竞速规则，对比不同跑法的夺冠次数和每场的首尾差距。",
    "warducksIntro": "这段 World 地图的单机实录展示了从直升机起飞、徒步夺核到零击杀撤离的全过程。",
    "crunchIntro": "金币足够时，即使背包已满，玩家也能买下最后一件材料并当场合成装备。",
    "warriorIntro": "角色出招时，输入层识别攻击指令，技能层检查释放条件，动画层播放对应招式。",
    "vergilIntro": "我用 UE5 蓝图为三种武器分别配置连招，并用敌人的受击动作提示攻击是否命中。",
    "coinChange": "查看调参记录",
    "recordHeader": "调参记录",
    "coinProblem": "调整出兵间隔，将八波战斗从约 5 分半延长到约 10 分钟",
    "coinRevision": "目标是一局约 10 分钟。旧版出兵太密，我保留每波第一排立即入场，把后续各排分散到该波的目标时间，波间仍留 6 秒整备。",
    "oldTiming": "调整前",
    "newTiming": "调整后",
    "coinCaveat": "固定收入模拟，隔离推币物理。调整后共 8 波、1,187 名敌人，用时比目标多 13.7 秒。这是战斗时钟，非玩家平均用时，也不是视频时长。",
    "coinCheck": "3:51　看账本片段",
    "coinEnd": "10:49　看实录结算",
    "editorHeader": "赛道编辑器",
    "editorTitle": "对比挡板调整前后的弹珠轨迹",
    "editorBody": "正式比赛看名次，编辑时更想知道弹珠会不会卡住。工坊用固定时间步长试跑，让我能改动一处再比较路径，最后导出 .bogcourse 文件。",
    "editorShow": "展开编辑器实机截图与测试范围",
    "editorAlt": "赛道工坊“重力回廊”网格视图，左侧为机关库，右侧为机器参数，上方有试跑入口。",
    "editorCheck": "画面来自编辑器，不是上方比赛录像。项目已有的引擎自动化报告中，7 项编辑器用例通过，覆盖试跑、布局、部件库和文件传输等；不代表真人试玩结果。",
    "compareRoute": "实录对照",
    "outbound": "1:25　去程 · 空载",
    "inbound": "2:30　返程 · 搭载核心",
    "routeBound": "World 单机实录 · 护送约 695 米，零击杀获胜。录像不包含多人对战或联机判胜。",
    "recordRange": "单机实录",
    "readDemo": "观察顺序 · 非逐帧计时",
    "swing": "挥刀",
    "hit": "受击",
    "chain": "衔接",
    "tinyCV": "简历",
    "shortGuide": "拖动旋转 · 点棋子",
    "dirCoin": "Godot · 经济与防守节奏",
    "dirRace": "UE5 · 竞速平衡与 AI 协作验收",
    "dirDuck": "Godot · 夺核撤离，单机实录",
    "dirCrunch": "UE C++ · MOBA、技能与背包",
    "dirWarrior": "UE C++ · GAS 战斗与敌人 AI",
    "dirVergil": "UE5 蓝图 · 连招与受击反馈",
    "ledgerHeading": "放大远征账本",
    "ledgerStamp": "实录 3:52 · 第 4 波",
    "ledgerPaid": "投币",
    "ledgerArmy": "军费及升级",
    "ledgerLeft": "铁币结余",
    "ledgerAlt": "第 4 波账本：累计投入铁币 75，军费及升级消耗 280 铁、12 银、1 金，铁银金各剩 1 枚。",
    "ledgerExplain": "视频 3:52，战斗时钟 3:20。这里只列铁币，军费及升级共 280 枚，并非全用于补员。下方的时长对照是另一次模拟。",
    "ledgerZoom": "查看完整画面",
    "ledgerCrop": "放大账本区域",
    "seeBow": "0:08　看近景装扮",
    "seeTrack": "1:19　看远景追踪",
    "crunchResourcesBody": "用 GAS 处理技能与属性。商店校验金币和容量，背包负责物品的合成、发放以及 UI 更新。",
    "ruleTitle": "切换条件",
    "fullTest": "钱够，背包已满，新材料无法堆叠。",
    "fitsRecipe": "凑齐配方",
    "missingPart": "还差一件",
    "grantItem": "合成成功，发放成品后扣款。",
    "declineItem": "购买不成立。背包不变，金币也不扣。",
    "buyProof": "查看服务器购买判定",
    "toggleTest": "切换型技能的按键判定：跳过、尝试激活或取消",
    "notBound": "标签不匹配",
    "idleAbility": "尚未激活",
    "activeAbility": "已激活",
    "skipInput": "跳过这个技能，继续查找匹配的输入标签。",
    "activate": "标签精确匹配，尝试激活。技能条件不满足时仍可能失败。",
    "cancel": "标签匹配，且切换型技能已生效。这次按键会取消它，而不是再次出招。",
    "tagProof": "查看输入分发代码",
    "ruleOnly": "根据项目源码整理的规则示意，不是引擎运行结果。",
    "names": "名称",
    "showNames": "显示全部名称",
    "closeNames": "收起全部名称",
    "miniBio": "把设计问题做成能玩的原型。",
    "workCount": "共 6 项",
    "moreWorks": "下滑查看更多",
    "fastCoin": "3:50　看余额降至 1 枚",
    "hudMachine": "左侧推币 · 右侧防守",
    "hudIron": "铁币",
    "hudWave": "波次",
    "hudCamp": "营地耐久",
    "hudDrop": "累计投币",
    "hudSpend": "军费与升级",
    "hudRemains": "剩余铁币",
    "proofShort": "试试规则",
    "crownRun": "给「牛奶星星」装上蝴蝶结、翅膀和星星贴纸，再跟着它跑完七段赛道。它在最后一段折返弯抢下第一，冲线后还能看到全部 15 颗弹珠的排名和下一场的选卡。",
    "jumpBalance": "平衡记录",
    "raceNotes": "平衡记录",
    "balanceStyles": "跑法与名次",
    "balanceBlocks": "格挡与反击",
    "raceProblem": "追击型夺冠 14 → 11 → 15 次，首轮改善没有保持。",
    "raceFix": "每版都用同一组种子、球位与布局，跑 30 场无输入比赛。我调整了质量差对冲刺和反冲的影响，之后又改了选路和地面阻力。",
    "winT": "高速追击",
    "winP": "强势争位",
    "winOther": "其他跑法",
    "winLegend": "每点代表一场的冠军，同列为同一组条件。",
    "winDates": "版本",
    "raceBase": "原始版",
    "racePass": "首轮调参",
    "raceShip": "交付版",
    "raceGap": "首尾差",
    "raceT": "追击夺冠",
    "raceP": "争位夺冠",
    "raceStats": "每场 15 球，每版 450 球次。表中两类跑法各 90 球次，首尾差是第一名与最后一名完赛时间差的均值。",
    "raceCaveat": "交付版先解决格挡太容易接反击的问题，精准格挡占比降到 70.7%。代价是追击型的优势仍在。几个规则一起变了，不能把冠军数的回升只归因于格挡。",
    "guardProblem": "精准格挡占比从 89.4% 降至 70.7%",
    "guardFix": "格挡很容易触发连续反击。我把精准判定缩到 0.15 秒，并规定只有精准格挡才有优先反击机会。",
    "guardBase": "收窄前",
    "guardShip": "交付版",
    "guardShare": "精准格挡占成功格挡的比例",
    "guardLimit": "这里对比的是收窄精准格挡窗口前后，不是上面的首轮调参。每版各跑 30 场无输入比赛，占比下降 18.7 个百分点；玩家是否感到更轻松仍需试玩。",
    "crownSkillTitle": "命运卡验收",
    "crownSkillBody": "我定义每张命运卡的触发条件与作用目标。验收时检查两条边界：不合法的目标不能生效，效果到期或换局后必须复位。",
    "peekHeading": "3:52 · 铁币账本",
    "peekEnlarge": "暂停放大",
    "returnFilm": "返回实录",
    "mapLimit": "已显示所有棋子，收起名称后可继续放大",
    "tapPiece": "点棋子",
    "dragBoard": "拖动旋转",
    "keyBoard": "回车选项目 · 方向键旋转 · ± 缩放",
    "keyTurn": "回车选项目 · 方向键旋转",
    "keyMap": "Tab 选作品 · Enter 打开",
    "ironHold": "留给盾卫",
    "ironDrop": "再投 1 枚",
    "ironNow": "铁币余额",
    "ironGoal": "还需击杀",
    "ironSaveResult": "再击杀 2 个敌人就够招一名盾卫。",
    "ironUseResult": "没有回币，要多击杀 1 个敌人。回 1 枚打平；回 2 枚，招盾卫就只差 1 次击杀。",
    "ironScope": "上方数字按无回币、无其他收支推算。玩家在低余额时是否犹豫，还需试玩验证。",
    "jumpFate": "AI 协作验收",
    "fateHeadline": "F09 窃速水蛭：碰撞时的速度转移与保护规则",
    "fateScope": "我定义触发条件和合法目标，AI 辅助接入卡牌效果。验收时，我会看两颗球的速度怎么变，也会查不该触发的碰撞。",
    "fateClip": "窃速水蛭 · 0.5 倍速实录（无声）",
    "fateAct": "播放 6 秒慢镜",
    "fateStop": "定格放大",
    "fateHeld": "查看原帧",
    "fateSource": "实机慢镜 · 0.5× · 无声",
    "fateClock": "比赛 6.07 秒 · 速度（厘米/秒）",
    "fateResult": "01 号撞上 09 号，前者加速，后者等量减速。交换的是速率，不是动量。",
    "fateDefence": "防守或格挡生效时，不能偷速。",
    "fateTarget": "同一对球和被吸方都有 2 秒保护，换一颗球来撞也不能连扣。",
    "fateEnd": "防守和目标保护都结束后，可以再次触发。",
    "fateTriple": "三球相撞时，同一帧只结算一对。",
    "fateOrder": "把回调顺序颠倒或重复，结果应保持一致。",
    "fateTests": "查看 5 条边界测试 · 30 / 60 Hz 均通过",
    "fateLimit": "这是项目里另做的规则测试，不能用这一段录像证明所有情况。",
    "fateError": "慢镜加载失败，单独打开视频",
    "shortVergil": "维吉尔",
    "coinBuild": "2026.12 · 原型实录",
    "raceNextTest": "下一轮设想：用同一批新种子配对重跑交付版和实验版。实验版只改反击优先权。如果追击型夺冠率低于 50%，平均首尾差不高于对照，再请玩家测试反击压力。",
    "sceneLabel": "3D 项目棋盘。按回车选择项目，方向键旋转，加减键缩放，Home 复位。",
    "limitNote": "收起名称即可放大",
    "compactTap": "点棋子",
    "compactDrag": "拖动旋转",
    "coinAccess": "本站提供实机录像，不提供试玩下载。",
    "spotTitle": "6 秒近景：铁币落下与连落计数",
    "spotLabel": "机台正面落币变化，实录原速裁切，无声",
    "spotVideo": "7:54–8:00 · 原速，无声",
    "spotReading": "前 5 秒，落币数一直是 30。最后 1 秒，提示从「铁币 +1」变成「连落 3 / 5」。",
    "spotMoney": "铁币 +1",
    "spotStreak": "连落 3 / 5",
    "spotExplain": "这是同一局稍后的另一段，不是第 4 波那次选择的结果。连落计的是枚数，不能当作某一投的净收益。",
    "spotHold": "点时间定格",
    "spotPlay": "从头播放",
    "spotBack": "在全流程里看",
    "spotError": "片段加载失败，可直接查看完整录像。",
    "allNames": "显示全部名称",
    "lensKey": "# 是球号，原画面左上的 09/15 是名次。",
    "lensAlt": "碰撞局部：左侧紫色 09 号减速 6.75，右侧红色 01 号加速 6.75 厘米/秒。",
    "auditTitle": "实录对比：投币和回币时的余额变化",
    "auditGuide": "点时间查看原帧。每次对比相隔 0.25 秒，放大的是铁币、剩余敌人数和机台提示。",
    "auditSpend": "投币，暂时没有返还",
    "auditEarn": "正面连续落币",
    "auditSpent": "剩余敌军 36 / 36，落币数仍为 4。",
    "auditEarned": "剩余敌军 164 / 250，机台显示「连落 2 / 5」。",
    "auditLimit": "两段里剩余敌人数都没变。第一段只说明投下去不一定立刻有回报；第二段是同一局稍后的返还，不能归到前面那一投，也不能用来估算概率。",
    "auditIron": "铁币",
    "auditError": "原帧暂时无法加载。可在完整录像中查看相应时间。",
    "ruleEvent": "15 球竞速 · 命运卡",
    "backToRace": "项目概览",
    "closeProject": "关闭项目详情",
    "closeCV": "关闭简历",
    "ordinal": "第 {n} 项，共 {all} 项。",
    "briefKeys": "回车选棋",
    "briefTurn": "箭头旋转",
    "pageTitle": "Adrian Xia · 游戏设计作品集",
    "metaDescription": "在棋盘上探索六个游戏项目：推币军团、弹珠竞赛工坊、战鸭，以及 UE5 动作与多人对战演示。",
    "boardTag": "人生如棋",
    "boardInvitation": "选一枚棋子，看看我的片段",
    "playerRetry": "重新加载",
    "playerReloading": "正在重试…",
    "playerLoading": "加载中…",
    "playerLabel": "B 站播放器",
    "playerSlow": "加载较慢",
    "resumeName": "个人简历",
    "gamesName": "游戏经历",
    "closeGames": "关闭游戏经历",
    "panelWait": "正在打开…",
    "panelFail": "内容暂时没有加载成功。",
    "panelRetry": "重试",
    "warriorRole": "UE C++ · 动作战斗原型",
    "localCopied": "只复制了公开站链接，不含本地改动。"
  }
};

const stage = document.querySelector('.board');
const language = document.querySelector('.language');
const dialog = document.querySelector('.project-dialog');
const projects = Array.from(dialog.querySelectorAll('.project'));
const tabs = Array.from(dialog.querySelectorAll('[data-project]'));
const players = Array.from(dialog.querySelectorAll('.video'), video => ({
  video,
  iframe: video.querySelector('template').content.querySelector('iframe'),
  buttons: dialog.querySelectorAll(`[aria-controls="${video.id}"]`)
}));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const defaultLocale = navigator.language.startsWith('zh') ? 'zh-CN' : navigator.language.startsWith('ja') ? 'ja' : 'en';
const storageKey = 'opening-move-language';
const choices = Array.from(language.querySelectorAll('[data-locale]'));
const libraryLinks = Array.from(document.querySelectorAll('[data-library]'), link => ({
  link,
  target: link.getAttribute('href')
}));
// Dialog focus starts at the title, after the fixed navigation in the DOM.
// Offer a single jump back to its responsive switcher, then continue reading.
for(const project of projects){
  const jump=document.createElement('button');
  jump.type='button';
  jump.className='switch-jump';
  jump.dataset.i18n='caseNavigation';
  jump.textContent='切换项目';
  jump.addEventListener('click',()=>{
    const active=tabs.find(button=>button.getAttribute('aria-pressed')==='true');
    const target=projectPicker.getClientRects().length?projectPicker:active;
    target?.focus({preventScroll:true});
  });
  project.querySelector('h2').after(jump);
}
// Add shared controls before collecting translations; iframes stay inert until requested.
const biliControls = document.getElementById('bili-controls').content;
for (const {video} of players) video.querySelector('.video-body').append(biliControls.cloneNode(true));
const targets = [...document.querySelectorAll('[data-i18n]'), ...players.map(player => player.iframe)].map(element => {
  const attribute = element.dataset.i18nAttr;
  return { element, attribute, original: attribute ? element.getAttribute(attribute) : element.textContent };
});
let board;
let opener;
let closing = false;

// The initial document contains no profile text or embedded copy of a CV.
// Classic, same-site scripts work from a downloaded folder as well as HTTPS.
// Each registration is scoped to its own script node, not a persistent global.
const viewFiles = {
  resume: 'assets/profile.js?v=6b72d441c1ce',
  games: 'assets/play-log.js?v=21ebb5db58b4',
  tracks: 'assets/offline-tracks.js?v=5ad280eb5d78',
  links: 'assets/project-links.js?v=7f8a542a7a02'
};
function loadView(key) {
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src=viewFiles[key];
    script.onload=()=>{
      const build=script.mount;
      script.remove();
      if(typeof build==='function')resolve(build);
      else reject(new Error('Missing view'));
    };
    script.onerror=()=>{script.remove();reject(new Error('View not available'))};
    document.head.append(script);
  });
}
// A local preview lives only in this tab until reload; never in an address or account.
const preview={rows:null};
let viewSequence=0;
let cvLocale='zh';
let publicSite='';
function resetPanels(){
  ++viewSequence;
  for(const slot of dialog.querySelectorAll('[data-panel]')){
    slot.replaceChildren();
    slot.removeAttribute('aria-busy');
  }
  for(const a of dialog.querySelectorAll('[data-repo]')){
    a.removeAttribute('href');
    a.hidden=true;
  }
  publicSite='';
}
function openPanel(project,restore=false) {
  resetPanels();
  const id=project.dataset.case;
  const slot=project.querySelector('[data-panel]');
  const seq=viewSequence;
  const active=()=>seq===viewSequence && dialog.open && !closing && !project.hidden;
  const lang=document.documentElement.lang;
  if(!slot && !project.querySelector('[data-repo]'))return;
  if(slot){
    slot.setAttribute('aria-busy','true');
    const status=document.createElement('p');
    status.className='panel-status';status.role='status';
    status.textContent=say('panelWait');
    slot.append(status);
  }
  loadView(slot?id:'links').then(async build=>{
    if(!active())return;
    if(!slot) {
      publicSite=build(project);
      return;
    }
    const body=document.createElement('div');
    body.className='loaded-view';
    const api={body,active,lang,preview,cvLocale,cardName,
      navigate:(next,button)=>showProject(next,button),
      change(code){
        cvLocale=code;
        updateProjectURL('resume');
      },
      scrollTop:()=>dialog.scrollTo({top:0,behavior:'instant'}),
      viewport:dialog
    };
    await build(api);
    if(!active())return;
    slot.replaceChildren(body);
    slot.setAttribute('aria-busy','false');
    if(restore)restorePlace(id);
  }).catch(()=>{
    if(!active()||!slot)return;
    slot.setAttribute('aria-busy','false');
    const status=document.createElement('p');
    status.className='panel-status';status.role='alert';
    status.textContent=say('panelFail');
    const retry=document.createElement('button');
    retry.type='button';retry.textContent=say('panelRetry');
    retry.addEventListener('click',()=>{project.querySelector('h2').focus({preventScroll:true});openPanel(project)});
    status.append(retry);slot.replaceChildren(status);
  });
}

const entries = [
  ['coin-legion','opCoin','#c58915'],
  ['crown-sprint','opRace','#ce7635'],
  ['warducks','opDuck','#167578'],
  ['crunch','opCrunch','#544aa5'],
  ['warrior','opWarrior','#8252ae'],
  ['vergil','opVergil','#2461af'],
];
const $ = id=>document.getElementById(id);
const caption = $('featured-name');
const question = $('featured-hook');
const directory = $('exhibition');
const chooser = $('all-works');
const collection = directory.querySelector('.works');
const dial = $('relight');
const resumeOpen = $('cv-link');
const gamesOpen = $('games-link');
const edition = document.querySelector('.feature');
const pins = Array.from(stage.querySelectorAll('.piece-label'));
const cardName = id => pins.find(b=>b.dataset.piece===id).textContent.trim();
const say = name => messages[document.documentElement.lang]?.[name] || messages['zh-CN'][name];
const n2 = i => String(i+1).padStart(2,'0');
let slot = 0;
let lampFocus = '';
let textAnimation, popupAnimation;
const ordinal = id=>entries.findIndex(row=>row[0]===id);
const primaryId=()=>entries[slot][0];
const placeColor = (id)=>entries.find(e=>e[0]===id)?.[2] || (id==='resume'?'#ce8622':id==='games'?'#bc495b':'#f7a549');

// A quiet, per-session sound option. No files, music, automatic playback or context before opt-in.
// Brief band-filtered noise models the tap of a piece landing on a wooden board.
const sound = $('sound');
const Audio = window.AudioContext || window.webkitAudioContext;
let output,grain,enabled=false;
function tick(heavy=false) {
  if (!enabled || !output || document.hidden || reduceMotion.matches && !heavy) return;
  const now=output.currentTime;
  const src=output.createBufferSource();
  const gain=output.createGain();
  const wood=output.createBiquadFilter();
  src.buffer=grain;
  wood.type='bandpass';
  wood.frequency.value=heavy ? 680 : 1260;
  wood.Q.value=1.5;
  gain.gain.setValueAtTime(.00001,now);
  gain.gain.linearRampToValueAtTime(heavy ? .23 : .12,now+.002);
  gain.gain.exponentialRampToValueAtTime(.00001,now+(heavy ? .1 : .055));
  src.connect(wood).connect(gain).connect(output.destination);
  src.start();
  src.onended=()=>{src.disconnect();gain.disconnect();wood.disconnect()};
}
if (Audio) {
  sound.hidden=false;
  sound.addEventListener('click',async()=>{
    try {
      if(!output) {
        output=new Audio();
        grain=output.createBuffer(1,Math.ceil(output.sampleRate*.12),output.sampleRate);
        const samples=grain.getChannelData(0);
        for(let i=0;i<samples.length;i++) samples[i]=2*Math.random()-1;
      }
      if (output.state==='suspended') await output.resume();
      enabled=!enabled;
      setDialText();
      tick(true);
    } catch {
      enabled=false;sound.hidden=true;
    }
  });
}

// Static projection from the same board render as assets/board.webp.
// A device without WebGL can still click the actual pieces.
const staticMap = stage.querySelector('.map-pins');
const staticProjection = {"width":1064,"height":691,"coords":{"library":[863,180],"resume":[782,112],"games":[606,185],"vergil":[359,475],"crunch":[382,140],"warrior":[535,473],"crown-sprint":[216,421],"warducks":[663,489],"coin-legion":[506,310]}};
const surface = stage.querySelector('.viewport');
// A place-name layer is optional. On small touchscreens two labels also
// appear automatically when rotating the board puts pieces within one tap.

const controlsAround=[...document.querySelectorAll('.gallery-head,.signature h1,.discipline,.credo,#cv-link,#games-link,.orbit-tip,.stage-actions')];
function labelZones(){
  const v=surface.getBoundingClientRect();
  const zones=[];
  for(const other of controlsAround){
    const r=other.getBoundingClientRect();
    if(!r.width || !r.height || r.right<v.left-4 || r.left>v.right+4 || r.bottom<v.top-4 || r.top>v.bottom+4)continue;
    zones.push({x:r.x-v.x-1,y:r.y-v.y-1,w:r.width+2,h:r.height+2});
  }
  return zones;
}
const guideButton=$('show-names');
const guideLayer=stage.querySelector('.name-layer');
const coarse=matchMedia('(pointer: coarse)');
let showNames=coarse.matches;
const markers=[...entries,['games']].map(([id],i)=>{
  const el=document.createElement('button');
  el.type='button'; el.className='board-name'; el.dataset.marker=id;
  el.id='map-'+id;
  el.setAttribute('aria-haspopup','dialog');
  el.style.setProperty('--signal',placeColor(id));
  el.innerHTML='<span></span>';
  el.addEventListener('click',()=>showProject(id,el));
  guideLayer.append(el);
  return {el,id,i};
});

// Segment / rectangle test. In addition to horizontal and vertical
// separation, compare the shape to the normal of the short leader.
// No DOM reads, image samples, or per-pixel collision searches.
function crosses(line,box){
  const {x,y,u,v}=line;
  // Account for antialiasing and the stroke radius on rounded labels.
  const pad=box.owner?0:1.3;
  if(Math.max(x,u)<=box.x-pad || Math.max(y,v)<=box.y-pad ||
     Math.min(x,u)>=box.x+box.w+pad || Math.min(y,v)>=box.y+box.h+pad)return false;
  const dx=u-x,dy=v-y;
  const d=(x-box.x-box.w*.5)*dy-(y-box.y-box.h*.5)*dx;
  return 2*Math.abs(d)<=(box.w+2*pad)*Math.abs(dy)+(box.h+2*pad)*Math.abs(dx);
}

function positionNames({spots,width,height,unit,obstacles=[],labelled=null,activeLine=null}){
  const visible=spots.filter(p=>p.x>0 && p.x<width && p.y<height && p.baseY>0);
  const close=new Set();
  if(!showNames && coarse.matches){
    for(const a of visible)for(const b of visible){
      if(a.id===b.id)continue;
      const gap=Math.hypot(a.x-b.x,((a.y+a.baseY)-(b.y+b.baseY))*.48);
      if(gap<34){close.add(a.id);close.add(b.id);}
    }
  }
  // A small signpost distinguishes the play log from the six case studies.
  if(!showNames && !coarse.matches && width>=410 && labelled!=='games')close.add('games');
  if(!showNames && !close.size){guideLayer.hidden=true;return;}
  guideLayer.hidden=false;
  const chips=[];
  for(const marker of markers){
    const {el,id}=marker;
    const p=visible.find(other=>other.id===id);
    el.hidden=!p || labelled===id || (!showNames&&!close.has(id));
    if(!el.hidden){
      // Compact callouts leave room for three adjacent front-row pieces.
      // The full localized title remains the accessible name and case title.
      const compact=width<359 || height<274;
      let name=cardName(id);
      if(compact && id==='vergil')name=say('shortVergil');
      if(compact && id==='crown-sprint' && document.documentElement.lang!=='zh-CN')name='Crown Sprint';
      const span=el.firstElementChild;
      if(span.textContent!==name)span.textContent=name;
      chips.push({...marker,p});
    }
  }
  const occupied=obstacles.slice();
  // Keep every face and foot accessible, even with the map switched on.
  for(const p of visible)occupied.push({owner:p,x:p.x-unit*.434-3,y:p.y-2,w:unit*.868+6,h:p.baseY-p.y+6});
  for(const c of chips){c.w=c.el.offsetWidth;c.h=c.el.offsetHeight}
  // Only compare alternate packing orders on crowded projections. All
  // candidate layouts use cached dimensions; only the winner writes styles.
  chips.sort((a,b)=>a.p.x-b.p.x);
  function guide(p,box){
    const {x,y,w,h}=box;
    const startX=Math.max(x+8,Math.min(x+w-8,p.x));
    const startY=Math.max(y,Math.min(y+h,(p.y+p.baseY)/2));
    const u=p.x+(startY>p.y && startY<p.baseY ? Math.sign(startX-p.x)*unit*.32 : 0);
    const v=Math.max(p.y,Math.min(p.baseY,startY));
    return {x:startX+Math.max(-8,Math.min(8,u-startX)),y:startY,u,v};
  }
  function place(order,dense){
    const taken=occupied.slice(),placed=[],items=[];
    const drawn=activeLine?[activeLine]:[];
    let cost=0,longest=0;
    for(const {p,el,w,h} of order){
      const gap=unit*.45+7;
      const m=(p.y+p.baseY)/2;
      const xs=[p.x,p.x-w/2-gap,p.x+w/2+gap,p.x-w*.28,p.x+w*.28,p.x-w*.47,p.x+w*.47];
      for(const box of placed)xs.push(box.x+box.w+w/2+5,box.x-w/2-5);
      const ys=[p.y-h/2-8,p.baseY+h/2+5,p.y+h*.14,m,h/2+4,height-h/2-4];
      for(const box of placed)ys.push(box.y+box.h+h/2+4,box.y-h/2-4);
      const fit=(value,size,limit)=>Math.max(size/2+3,Math.min(limit-size/2-3,value));
      let best,bestScore=Infinity;
      const tryPosition=(x0,y0)=>{
        const x=fit(x0,w,width),y=fit(y0,h,height);
        const dx=x-p.x,dy=y-m;
        const offsetX=Math.max(0,Math.abs(dx)-w*.5);
        const offsetY=Math.max(0,Math.abs(dy)-(h+p.baseY-p.y)*.5);
        let score=dx*dx*1.13+dy*dy+(offsetX>0?96:0)+(offsetX*offsetX+offsetY*offsetY)*1.4;
        if(score>=bestScore)return;
        const box={x:x-w/2,y:y-h/2,w,h};
        for(const a of taken){
          if(a.x<box.x+w+3 && a.y<box.y+h+3 && a.x+a.w>box.x-3 && a.y+a.h>box.y-3)return;
        }
        const line=guide(p,box);
        // A slightly more distant label with a clear stem is easier to read
        // than one pointing through another piece. Respect earlier stems too.
        const blocked=taken.some(a=>a.owner!==p && crosses(line,a)) ||
          drawn.some(other=>crosses(other,box));
        if(blocked)score+=14000;
        if(score<bestScore){best={x,y,box,line,blocked};bestScore=score;}
      };
      if(dense){
        for(const a of occupied)xs.push(a.x-w/2-4,a.x+a.w+w/2+4);
      }
      for(const y of ys)for(const x of xs)tryPosition(x,y);
      // The nearest clear space may sit just beyond another piece. Check it
      // before accepting a long leader that would run across the board.
      if(bestScore>Math.max(38,unit*1.7)**2)for(const a of taken)for(const x of xs){
        tryPosition(x,a.y-h/2-4);tryPosition(x,a.y+a.h+h/2+4);
      }
      // A packed layout may have a clear path only along the outside
      // edge. Try the boundaries of the free rectangles just in that case.
      if((!best || best.blocked) && width<=540){
        const sides=[w/2+3,width-w/2-3];
        const rows=[h/2+3,height-h/2-3];
        for(const a of taken){
          sides.push(a.x-w/2-3.1,a.x+a.w+w/2+3.1);
          rows.push(a.y-h/2-3.1,a.y+a.h+h/2+3.1);
        }
        for(const cy of rows)for(const cx of sides)tryPosition(cx,cy);
      }
      if(!best){cost+=1e7;longest=Infinity;items.push({el});continue}
      const {x,y,box,line,blocked}=best;
      taken.push(box);placed.push(box);drawn.push(line);
      const {x:start,y:py,u:tx,v:ty}=line;
      const dy=ty-py;
      if(blocked)cost+=16000;
      const length=Math.hypot(tx-start,dy);
      longest=Math.max(longest,length);
      cost+=length*length+.035*bestScore;
      items.push({el,box,x,y,start,py,tx,dy,length,blocked});
    }
    return {items,cost:cost+(Number.isFinite(longest)?longest*longest:0),longest};
  }
  let layout=place(chips,false);
  if(layout.longest>40 || layout.items.some(a=>a.blocked)){
    const urgent=[...layout.items].sort((a,b)=>(b.length??Infinity)-(a.length??Infinity))[0].el;
    const orders=[chips.slice().reverse(),[...chips].sort((a,b)=>b.w-a.w),
      [...chips].sort((a,b)=>Number(b.el===urgent)-Number(a.el===urgent)),chips];
    for(const order of orders){
      const next=place(order,true);
      if(next.cost<layout.cost)layout=next;
      if(layout.longest<30 && !layout.items.some(a=>a.blocked))break;
    }
  }
  for(const {el,box,x,y,start,py,tx,dy,length} of layout.items){
    if(!box){el.hidden=true;continue;}
    el.style.left=x+'px'; el.style.top=y+'px';
    el.style.setProperty('--lx',(start-box.x-1)+'px');
    el.style.setProperty('--ly',(py-box.y-1)+'px');
    el.style.setProperty('--turn',Math.atan2(dy,tx-start)+'rad');
    el.style.setProperty('--reach',Math.max(0,length-1)+'px');
  }
}
function labelStatic(scale){
  const width=surface.clientWidth,height=surface.clientHeight;
  const left=(width-staticProjection.width*scale)/2,top=(height-staticProjection.height*scale)/2;
  const unit=staticProjection.width*scale/17.06;
  const spots=Object.entries(staticProjection.coords).map(([id,[x,y]])=>({
    id,x:left+x*scale,y:top+y*scale-unit*.91,baseY:top+y*scale+unit*.81
  }));
  positionNames({width,height,unit,spots,obstacles:labelZones()});
  // On the static board the token is a second hit area for the SAME button.
  // Only use a separate native button when its project name isn't visible.
  for(const {el,id} of markers){
    const item=staticMap.querySelector('[data-hotspot="'+id+'"]');
    const named=!guideLayer.hidden&&!el.hidden;
    if(item && named!==(item.tagName==='LABEL'))item.replaceWith(makeSpot(id,named));
  }
}
// Touch starts named. Only an explicit toggle hides the map, never a zoom.
function setGuide(visible,preview=false){
  showNames=visible;
  stage.classList.remove('at-limit');
  guideButton.setAttribute('aria-pressed',String(showNames));
  // The labels live in the camera coordinate system, not inside the toolbar.
  for(const {el} of markers) el.tabIndex=showNames?-1:0;
  for(const el of pins) el.tabIndex=showNames?-1:0;
  if(preview)return;
  labelGuide();
  board?.endOpening();
  if(board){
    if(showNames)board.showOverview();
    board.queueDraw();
  }else sizeStatic();
}
if(showNames)setGuide(true,true);
guideButton.addEventListener('click',()=>setGuide(!showNames));
let limitTimeout;
function onLimit(){
  stage.classList.add('at-limit');
  clearTimeout(limitTimeout);
  limitTimeout=setTimeout(()=>stage.classList.remove('at-limit'),2700);
}
stage.querySelector('canvas').addEventListener('keydown',event=>{
  if(!board || event.ctrlKey || event.metaKey || event.altKey || event.repeat)return;
  if(event.key!=='Enter'&&event.key!==' ')return;
  event.preventDefault();
  board.endOpening();
  if(!showNames)setGuide(true);
  board.queueDraw();
  requestAnimationFrame(()=>{
    if(dialog.open||directory.open)return;
    const order=guideOrder();
    const active=order.find(el=>(el.dataset.marker||el.dataset.piece)===primaryId());
    (active||order[0]||guideButton).focus({preventScroll:true});
  });
});
// Follow the switch with the six works, then the play log.
function guideOrder() {
  return markers.map(({id,el})=>el.getClientRects().length?el:
    pins.find(pin=>pin.dataset.piece===id&&pin.getClientRects().length)).filter(Boolean);
}
stage.addEventListener('keydown',event=>{
  if(!showNames || event.ctrlKey || event.metaKey || event.altKey)return;
  const current=event.target;
  const after=stage.classList.contains('ready')?$('zoom-out'):$('inspect-work');
  if(current!==guideButton && current!==after && !current.matches('.board-name,.piece-label'))return;
  const order=guideOrder();
  if(!order.length)return;
  const i=order.indexOf(current);
  let dest;
  if(event.key==='Tab'){
    if(current===guideButton&&!event.shiftKey)dest=order[0];
    else if(current===after&&event.shiftKey)dest=order.at(-1);
    else if(i>=0)dest=event.shiftKey?(order[i-1]||guideButton):(order[i+1]||after);
  }else if(i>=0||current===guideButton){
    if(event.key==='Escape'){guideButton.click();dest=guideButton}
    if(event.key==='ArrowRight'||event.key==='ArrowDown')dest=order[(i+1)%order.length];
    if(event.key==='ArrowLeft'||event.key==='ArrowUp')dest=order[i<=0?order.length-1:i-1];
    if(event.key==='Home')dest=order[0];
    if(event.key==='End')dest=order.at(-1);
  }
  if(dest){
    event.preventDefault();
    event.stopPropagation();
    dest.focus({preventScroll:true});
  }
});
function labelGuide(){
  const zoomIn=$('zoom-in');
  zoomIn.dataset.limitHint=say('mapLimit');
  zoomIn.title=zoomIn.getAttribute('aria-disabled')==='true'?zoomIn.dataset.limitHint:zoomIn.getAttribute('aria-label');
  guideButton.title=say(showNames?'closeNames':'showNames');
  guideButton.setAttribute('aria-label',guideButton.title);
  guideButton.querySelector('[data-i18n=allNames]').textContent=guideButton.title;
  for(const {el,id} of markers){
    el.querySelector('span').textContent=cardName(id);
    el.setAttribute('aria-label',cardName(id));
  }
}
// The highlighted piece is the current work, not a pressed toggle. Mirror
// it on whichever view (3D label, name map or static board) is exposed.
function markCurrent(button,id){
  if(id===primaryId())button.setAttribute('aria-current','true');
  else button.removeAttribute('aria-current');
}
function makeSpot(id,named=false){
  const [x,y]=staticProjection.coords[id];
  const item=document.createElement(named?'label':'button');
  if(named){
    item.htmlFor='map-'+id;
    item.setAttribute('aria-hidden','true');
  }else{
    item.type='button';
    markCurrent(item,id);
    item.title=cardName(id);
    item.setAttribute('aria-label',item.title);
    item.addEventListener('click',()=>showProject(id,item));
    item.addEventListener('focus',()=>pointAtPiece(id));
  }
  item.style.setProperty('--signal',placeColor(id));
  item.dataset.hotspot=id;
  item.classList.toggle('active',lampFocus===id);
  item.style.left=(x/staticProjection.width*100)+'%';
  item.style.top=(y/staticProjection.height*100)+'%';
  item.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pointAtPiece(id)});
  item.addEventListener('pointerleave',()=>pointAtPiece(null));
  return item;
}
for(const id of Object.keys(staticProjection.coords))staticMap.append(makeSpot(id));
function sizeStatic(){
  if (stage.classList.contains('ready')) return;
  const scale=Math.min(surface.clientWidth/staticProjection.width,surface.clientHeight/staticProjection.height);
  staticMap.style.width=staticProjection.width*scale+'px';
  staticMap.style.height=staticProjection.height*scale+'px';
  labelStatic(scale);
}
window.addEventListener('resize',sizeStatic,{passive:true});
sizeStatic();


let homeTitle;
function aim(id,animate=true) {
  if(lampFocus===id)return;
  lampFocus=id;
  let focusButton;
  for(const button of pins){
    const enabled=button.dataset.piece===id;
    button.classList.toggle('spotlit',enabled);
    if(enabled)focusButton=button;
    button.style.setProperty('--signal',placeColor(button.dataset.piece));
  }
  for (const hotspot of staticMap.children) hotspot.classList.toggle('active',hotspot.dataset.hotspot===id);
  board?.pointTo(id,animate);

  if(animate && !reduceMotion.matches && focusButton){
    popupAnimation?.cancel();
    popupAnimation=focusButton.animate([{opacity:.1,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:290,easing:'cubic-bezier(.19,.8,.29,1)'});
  }
}
function present(i, animate = true) {
  const old=slot;
  slot=(i+entries.length)%entries.length;
  const [id,tag] = entries[slot];
  caption.textContent=cardName(id);
  question.textContent=say(tag);
  $('work-no').textContent=n2(slot);
  $('work-order').textContent=say('ordinal').replace('{n}',slot+1).replace('{all}',entries.length)+' ';
  for(const pin of pins)markCurrent(pin,pin.dataset.piece);
  for(const entry of markers)markCurrent(entry.el,entry.id);
  for(const item of staticMap.querySelectorAll('button'))markCurrent(item,item.dataset.hotspot);
  edition.style.setProperty('--slot',slot);
  for(const item of collection.children) item.setAttribute('aria-current',String(item.dataset.jump===id));
  if(old!==slot && animate && !reduceMotion.matches){
    textAnimation?.cancel();
    textAnimation=caption.parentElement.animate([{opacity:.12,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:320,easing:'cubic-bezier(.15,.8,.3,1)'});
  }
  aim(id,animate);
  edition.style.setProperty('--dot',placeColor(id));
}
let over, lastCue = -Infinity;
function pointAtPiece(id) {
  if (dialog.open || directory.open || over===id && (!id || id===lampFocus)) return;
  over=id;
  if (!id) {
    if (ordinal(lampFocus)===-1) aim(primaryId(),false);
    return;
  }
  const now=performance.now();
  const index=ordinal(id);
  if (lampFocus!==id) {
    if (index>=0) present(index);
    else aim(id);
  } else if (now-lastCue > 1300 && !stage.classList.contains('sweep')) {
    board?.pointTo(id,true,true);
  }
  lastCue=now;
}
function setDialText(){
  const isNight=document.documentElement.dataset.light==='night';
  dial.setAttribute('aria-pressed',String(isNight));
  dial.setAttribute('aria-label',say(isNight?'opDay':'opDark'));
  dial.title=dial.ariaLabel;
  document.querySelector('meta[name="theme-color"]').content=isNight?'#16162e':'#f5f2ef';
  sound.setAttribute('aria-pressed',String(enabled));
  sound.title=say(enabled?'opSoundNo':'opSoundYes');
  sound.setAttribute('aria-label',sound.title);
  $('replay').title=say('opReplay');
  $('replay').setAttribute('aria-label',say('opReplay'));
}
function translateGallery() {
  setDialText();
  collection.replaceChildren();
  homeTitle=document.title;
  for (const item of staticMap.children) {
    if (item.dataset.hotspot==='resume') item.dataset.label=say('tinyCV');
    if(item.tagName==='LABEL')continue;
    const name=cardName(item.dataset.hotspot);
    item.title=item.dataset.label&&!name.includes(item.dataset.label)?item.dataset.label+' · '+name:name;
    item.setAttribute('aria-label',item.title);
  }
  shareButton.title=say('opShare');
  labelGuide();
  sizeStatic();
  for(const [i,[id,tag]] of entries.entries()) {
    const b=document.createElement('button');
    b.type='button';b.dataset.jump=id;
    b.innerHTML='<span class="digit"></span><img alt="" loading="lazy" decoding="async" width="46" height="50"><span><b></b><em></em><small></small></span><svg class="directory-arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.8 13.2 13 3M3.5 3h9.6v9.6"/></svg>';
    b.querySelector('.digit').textContent=n2(i);
    b.querySelector('img').src='assets/pieces/'+id+'.webp';
    b.querySelector('b').textContent=cardName(id);
    const next = projects.find(item=>item.dataset.case===id).querySelector('.next-case');
    next.dataset.next=entries[(i+1)%entries.length][0];
    next.querySelector('strong').textContent=cardName(next.dataset.next);
    b.querySelector('em').textContent=say('dir'+tag.slice(2));
    b.querySelector('small').textContent=say(tag);
    b.addEventListener('click',()=>{
      saveDirectory(id);
      closeLayer(directory);
      present(i);
      showProject(id,chooser);
    });
    collection.append(b);
  }
  present(slot,false);
}
// Native modal dialogs already trap Tab. Also keep background nodes out
// of assistive and programmatic traversal while a layer is on screen.
const background=[document.querySelector('.skip'),document.querySelector('.gallery-head'),$('main')];
function lockPage(value){
  for(const element of background){
    element.inert=value;
    if(value)element.setAttribute('aria-hidden','true');
    else element.removeAttribute('aria-hidden');
  }
}
function openLayer(layer){
  layer.showModal();
  lockPage(true);
}
function closeLayer(layer){
  lockPage(false);
  layer.close();
}
directory.addEventListener('cancel',event=>{event.preventDefault();dismissDirectory()});
for(const layer of [directory,dialog])layer.addEventListener('close',()=>{
  if(!directory.open && !dialog.open)lockPage(false);
});
document.addEventListener('pointerdown',()=>document.documentElement.classList.add('pointer-mode'),true);
document.addEventListener('keydown',()=>document.documentElement.classList.remove('pointer-mode'),true);
function showOverflowHint(){
  const overflow=collection.scrollHeight-collection.clientHeight;
  directory.classList.toggle('long-list',directory.open && overflow>1);
  directory.classList.toggle('has-more',directory.open && overflow-collection.scrollTop>4);
}
// A directory visit stays in this tab's history, not in shared project URLs.
// Back retraces list → board or case → list. Escape from a case still goes home.
let directoryTop=0,directoryItem='',directoryLeaving=false;
function saveDirectory(id){
  directoryTop=collection.scrollTop;
  directoryItem=id || document.activeElement?.dataset.jump || '';
}
function openDirectory(revisit=false){
  if(directory.open||dialog.open)return;
  board?.endOpening();
  if(!revisit){
    directoryTop=0;
    directoryItem='';
    if(location.protocol!=='file:'){
      try{
        history.pushState({axDirectory:true,axDepth:1},'',location.href);
        reading=depth();
        readings.clear();
      }catch{/* The native close control also works without session history. */}
    }
  }
  openLayer(directory);
  const item=Array.from(collection.children).find(b=>b.dataset.jump===directoryItem);
  if(item)item.focus({preventScroll:true});
  // The overflow hint takes space on short screens. Lay it out before restoring.
  showOverflowHint();
  collection.scrollTop=directoryTop;
  showOverflowHint();
}
function hideDirectory(){
  if(!directory.open)return;
  saveDirectory();
  closeLayer(directory);
  chooser.focus({preventScroll:true});
}
function dismissDirectory(){
  if(directoryLeaving||!directory.open)return;
  if(history.state?.axDirectory&&history.length>1){
    directoryLeaving=true;
    history.back();
  }else hideDirectory();
}
chooser.addEventListener('click',()=>openDirectory());
collection.addEventListener('scroll',showOverflowHint,{passive:true});
new ResizeObserver(showOverflowHint).observe(collection);
$('close-index').addEventListener('click',dismissDirectory);
directory.addEventListener('click',event=>{
  if(event.target!==directory)return;
  const rect=directory.getBoundingClientRect();
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dismissDirectory();
});
function step(direction){
  board?.endOpening();
  tick();
  present(slot+direction);
  board?.revealSelected();
}
stage.querySelector('.crown-id').addEventListener('click',()=>showProject('resume',resumeOpen));
$('prev-work').addEventListener('click',()=>step(-1));
$('next-work').addEventListener('click',()=>step(1));
$('inspect-work').addEventListener('click',()=>showProject(primaryId(),$('inspect-work')));
edition.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    step(e.key==='ArrowRight'?1:-1);
  }
});
gamesOpen.addEventListener('click',()=>showProject('games',gamesOpen));
resumeOpen.addEventListener('click',()=>showProject('resume',resumeOpen));
for(const [trigger,id] of [[resumeOpen,'resume'],[gamesOpen,'games'],[$('writing'),'library']]){
  trigger.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')aim(id)});
  trigger.addEventListener('pointerleave',()=>{if(!dialog.open)aim(primaryId(),false)});
  trigger.addEventListener('focus',()=>aim(id));
  trigger.addEventListener('blur',()=>{if(!dialog.open)aim(primaryId(),false)});
}
dial.addEventListener('click',()=>{
  const dark=document.documentElement.dataset.light!=='night';
  document.documentElement.dataset.light=dark?'night':'day';
  try { localStorage.setItem('ax-stage',dark?'night':'day'); } catch {}
  board?.relight(dark);
  tick();
  setDialText();
});
$('replay').addEventListener('click',()=>{
  present(0,false);
  tick();
  board?.replayOpening();
});

// Native recordings only attach media when the corresponding case is opened.
const projectPicker = dialog.querySelector('.case-select select');
const shortSelection=matchMedia('(max-width:388px)');
function labelPicker(){
  const selected=projectPicker.value;
  projectPicker.replaceChildren(...tabs.map(tab=>{
    const id=tab.dataset.project;
    const full=tab.textContent.trim();
    const text=shortSelection.matches && id==='crown-sprint' && document.documentElement.lang!=='zh-CN'?'Crown Sprint':full;
    const option=new Option(text,id);
    option.title=full;
    return option;
  }));
  if(selected)projectPicker.value=selected;
}
shortSelection.addEventListener('change',labelPicker);
projectPicker.addEventListener('change', () => showProject(projectPicker.value, projectPicker));
const recordings = Array.from(dialog.querySelectorAll('.playthrough video'));
let localTracks;
async function prepareRecording(project) {
  const media = project.querySelector('.playthrough video');
  if (!media) return;
  if (!media.hasAttribute('poster')) media.poster = media.dataset.poster;
  const locale = document.documentElement.lang;
  if (media.dataset.locale === locale) return;
  if (location.protocol==='file:') {
    try {
      localTracks ||= loadView('tracks');
      (await localTracks)(media);
      if(project.hidden || document.documentElement.lang!==locale)return;
    } catch {
      localTracks=null; // Let the browser try the native track URL.
    }
  }
  if (media.currentTime>0 && !media.ended) project.querySelector('[data-show-demo] [data-i18n]').textContent=say('opContinue');
  media.dataset.locale = locale;
  for (const track of media.querySelectorAll('track')) {
    track.default = track.srclang === locale;
    track.track.mode = track.default ? 'showing' : 'disabled';
  }
}

for (const media of recordings) {
  const project = media.closest('.project');
  const chapters = Array.from(project.querySelectorAll('[data-seek]'));
  const start = project.querySelector('[data-show-demo]');
  const posterButton = project.querySelector('.film-start');
  const error = project.querySelector('.media-error');
  const peek=project.querySelector('.ledger-peek');
  if(peek){
    // The ledger occupies the middle and bottom of the actual video.
    for(const track of media.querySelectorAll('track')){
      const raiseCaption=()=>{
        for(const cue of track.track.cues||[]){
          if(cue.startTime>=231 && cue.startTime<235)cue.line=0;
        }
      };
      track.addEventListener('load',raiseCaption);
      raiseCaption();
    }
    const ledger=$('wave-four');
    peek.addEventListener('click',()=>{
      media.pause();
      ledger.open=true;
      ledger.querySelector('summary').focus({preventScroll:true});
      ledger.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
    });
    ledger.querySelector('.ledger-back').addEventListener('click',()=>{
      media.focus({preventScroll:true});
      media.scrollIntoView({block:'center',behavior:reduceMotion.matches?'instant':'smooth'});
    });
  }
  let pendingSeek = null;
  let current = null;
  const onLedgerChapter=seconds=>seconds>=229.5&&seconds<312;
  function playAt(seconds) {
    if(peek&&seconds!==null) peek.hidden=!onLedgerChapter(seconds);
    if (!media.hasAttribute('src') || media.error) {
      media.controls = true;
      media.src = media.dataset.src;
      posterButton.hidden = true;
      error.hidden = true;
    }
    if (seconds === null) pendingSeek = null;
    if (seconds !== null) {
      if (media.readyState >= 1) media.currentTime = seconds;
      else pendingSeek = seconds;
    }
    highlight();
    media.focus({ preventScroll: true });
    media.scrollIntoView({ block: peek&&!peek.hidden?'start':'nearest', behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    media.play().catch(reason => {
      if (reason.name === 'AbortError') return;
      if (media.error) error.hidden = false;
      if (media.error || !media.controls) posterButton.hidden = false;
    });
  }
  function highlight() {
    const time=pendingSeek ?? media.currentTime;
    if(peek)peek.hidden=!onLedgerChapter(time);
    let chapter = chapters[0];
    for (const item of chapters) {
      // The fast ledger link starts one second before the chapter thumbnail.
      const cue=peek && item.dataset.seek==='231'?230:Number(item.dataset.seek);
      if(cue>time+.015)break;
      chapter = item;
    }
    if (chapter === current) return;
    current?.removeAttribute('aria-current');
    chapter?.setAttribute('aria-current', 'true');
    current = chapter;
  }
  media.addEventListener('loadedmetadata', () => {
    if (pendingSeek !== null) media.currentTime = pendingSeek;
    pendingSeek = null;
    highlight();
  });
  media.addEventListener('error', () => { error.hidden = false; posterButton.hidden = false; });
  media.addEventListener('playing', () => { error.hidden = true; });
  media.addEventListener('timeupdate', highlight);
  media.addEventListener('seeked', highlight);
  media.addEventListener('seeking', highlight);
  posterButton.addEventListener('click', () => playAt(null));
  start.addEventListener('click', () => {
    if (!media.paused) media.pause();
    else playAt(null);
  });
  function refreshPlayLabel(){
    const playing = !media.paused && !media.ended;
    start.classList.toggle('playing',playing);
    start.querySelector('[data-i18n]').textContent=say(playing?'opPause':media.currentTime>0&&!media.ended?'opContinue':'playFull');
  }
  for (const name of ['play','pause','ended']) media.addEventListener(name,refreshPlayLabel);
  for (const proof of project.querySelectorAll('[data-proof]')) {
    proof.addEventListener('click',()=>playAt(Number(proof.dataset.proof)));
  }
  for (const chapter of chapters) {
    chapter.addEventListener('click', () => playAt(Number(chapter.dataset.seek)));
  }
}

// Case changes are visits; local evidence tabs and CV language choices are not.
// Entries hold no personal data or media. Only this page remembers reading positions.
const readings=new Map();
const depth=()=>Number.isSafeInteger(history.state?.axDepth)?history.state.axDepth:0;
let reading=depth(), returningToBoard=false;
function rememberPlace(){
  if(!dialog.open)return;
  const focused=document.activeElement;
  const inPanel=focused?.closest('[data-panel]');
  readings.set(reading,{id:dialog.dataset.work,top:dialog.scrollTop,
    focus:inPanel?null:focused,focusId:inPanel?focused?.id:null});
}
function restorePlace(id){
  const saved=readings.get(reading);
  if(!saved || saved.id!==id)return;
  const focus=saved.focusId?$(saved.focusId):saved.focus;
  if(focus?.getClientRects().length && dialog.contains(focus))focus.focus({preventScroll:true});
  const index=reading;
  const move=()=>{
    if(index===reading && dialog.open && dialog.dataset.work===id)
      dialog.scrollTo({top:saved.top,behavior:'instant'});
  };
  move();
  requestAnimationFrame(move);
}
function updateProjectURL(id, push = false) {
  try {
    const url = new URL(location.href);
    if (id) url.searchParams.set('project', id);
    else url.searchParams.delete('project');
    if (id === 'resume') url.searchParams.set('cv',cvLocale);
    else url.searchParams.delete('cv');
    if (push && location.protocol!=='file:') {
      const next=depth()+1;
      history.pushState({axDepth:next},'',url);
      for(const step of readings.keys())if(step>=next)readings.delete(step);
    } else history.replaceState(id ? history.state : null, '', url);
    reading=depth();
  } catch {
    // Local HTML previews may not allow replaceState.
  }
}

function resolveLocale() {
  const query = new URLSearchParams(location.search).get('lang');
  if (choices.some(choice => choice.dataset.locale === query)) return query;
  try {
    const saved = localStorage.getItem(storageKey);
    if (choices.some(choice => choice.dataset.locale === saved)) return saved;
  } catch {
    // The page remains fully usable without storage.
  }
  return defaultLocale;
}

function labelClose(){
  dialog.querySelector('.close-dialog').setAttribute('aria-label',say(dialog.dataset.work==='resume'?'closeCV':dialog.dataset.work==='games'?'closeGames':'closeProject'));
}
function setLocale(locale) {
  for (const { element, attribute, original } of targets) {
    const translation = messages[locale]?.[element.dataset.i18n] ?? original;
    if (attribute) element.setAttribute(attribute, translation);
    else element.textContent = translation;
  }
  for (const decision of dialog.querySelectorAll('.decision')){
    const selected=decision.querySelector('[data-example][aria-pressed=true]').dataset.example;
    decision.querySelector('.outcome').textContent=messages[locale][selected];
  }
  const ledger=dialog.querySelector('.ledger-photo');
  ledger.querySelector('span').textContent=messages[locale][ledger.getAttribute('aria-pressed')==='true'?'ledgerCrop':'ledgerZoom'];
  document.documentElement.lang = locale;
  translateGallery();
  labelClose();
  cvLocale=locale==='zh-CN'?'zh':locale;
  labelPicker();
  $('small-language').value=locale;
  choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice.dataset.locale === locale)));
  for (const { link, target } of libraryLinks) {
    const url = new URL(target, location.href);
    url.searchParams.set('lang', locale);
    link.href = url.href;
  }
  board?.queueDraw();
}

function rememberLocale(locale) {
  try {
    localStorage.setItem(storageKey, locale);
  } catch {
    // Storage can be disabled for local files or private browsing.
  }
  try {
    const url = new URL(location.href);
    url.searchParams.set('lang', locale);
    history.replaceState(null, '', url);
  } catch {
    // Some browsers restrict changing the address of local HTML files.
  }
}

// Browser Back retraces the work being read. Esc / Close always returns to the board.
function showProject(id, trigger, fromAddress = false) {
  if (id === 'library') {
    location.assign($('writing').href);
    return;
  }
  const project = projects.find(item => item.dataset.case === id);
  if (!project || closing) return;
  const first = !dialog.open;
  if (!first && !project.hidden) return;
  if(!first)rememberPlace();
  if(fromAddress)reading=depth();
  stopPlayers();
  hideMessage();
  board?.endOpening();
  if (id === 'resume' || id === 'games') aim(id,false);
  else present(ordinal(id),false);
  projects.forEach(item => { item.hidden = item !== project; });
  tabs.forEach(tab => tab.setAttribute('aria-pressed',String(tab.dataset.project === id)));
  projectPicker.value = id;
  dialog.dataset.work = id;
  labelClose();
  const title = project.querySelector('h2');
  dialog.setAttribute('aria-labelledby',title.id);
  if (first) {
    opener = trigger || (id==='resume'?resumeOpen:id==='games'?gamesOpen:$('inspect-work'));
    const viaPiece = trigger === stage.querySelector('canvas') || trigger?.matches('[data-piece],[data-hotspot],[data-marker],.crown-id');
    const travel = viaPiece && board && !reduceMotion.matches;
    dialog.classList.toggle('journey',Boolean(travel));
    const origin = (trigger === stage.querySelector('canvas') ? stage.querySelector('.spotlit') : trigger)?.getBoundingClientRect();
    const pivot = origin?.width ?
      (origin.left+origin.width/2)/innerWidth*100+'% '+(origin.top+origin.height/2)/innerHeight*100+'%' : '50% 50%';
    dialog.style.setProperty('--pivot',pivot);
    stage.classList.add('in-case');
    if (travel) board.framePiece(id);
    openLayer(dialog);
    title.focus({preventScroll:true});
  } else if (trigger !== projectPicker && !tabs.includes(trigger)) {
    title.focus({preventScroll:true});
  }
  document.title = cardName(id)+' · '+homeTitle;
  openPanel(project,fromAddress);
  if (!fromAddress) {
    updateProjectURL(id,true);
    tick(true);
  }
  dialog.scrollTo({top:0,behavior:'instant'});
  prepareRecording(project);
  if(fromAddress)restorePlace(id);
}

function dismiss() {
  if (!dialog.open || closing) return;
  closing=true;
  stopPlayers();
  if (dialog.classList.contains('journey')) board?.framePiece(null);
  stage.classList.remove('in-case');
  dialog.classList.add('is-closing');
  const finish=()=>{
    closeLayer(dialog);
    dialog.classList.remove('journey','is-closing');
    closing=false;
  };
  if (reduceMotion.matches || !dialog.animate) return finish();
  const {opacity,transform}=getComputedStyle(dialog);
  const exit=dialog.animate([{opacity,transform},{opacity:0,transform:'translateY(12px) scale(.95)'}],
    {duration:170,easing:'cubic-bezier(.52,.05,.85,.7)',fill:'forwards'});
  exit.finished.catch(()=>{}).finally(()=>{finish();exit.cancel()});
}

function closeProject() {
  if (!dialog.open || closing) return;
  rememberPlace();
  const hops=depth();
  if(hops>0 && hops<history.length){
    returningToBoard=true;
    history.go(-hops);
  }else updateProjectURL(null);
  dismiss();
}

function fromAddress() {
  directoryLeaving=false;
  if(returningToBoard){
    returningToBoard=false;
    // The first visit may have been a direct project link, not a blank board.
    if(new URL(location.href).searchParams.has('project')) updateProjectURL(null);
    reading=depth();
    return;
  }
  const url = new URL(location.href);
  const requested=url.searchParams.get('lang');
  if(requested && requested!==document.documentElement.lang && choices.some(c=>c.dataset.locale===requested))
    setLocale(requested);
  const id = url.searchParams.get('project');
  if (id && tabs.some(tab=>tab.dataset.project===id)) {
    if (directory.open) closeLayer(directory);
    if (id==='resume' && ['zh','en','ja'].includes(url.searchParams.get('cv'))) cvLocale=url.searchParams.get('cv');
    if (closing) dialog.addEventListener('close',fromAddress,{once:true});
    else showProject(id,null,true);
  } else {
    rememberPlace();
    if (id) updateProjectURL(null);
    reading=depth();
    if(history.state?.axDirectory){
      const restore=()=>{if(history.state?.axDirectory)openDirectory(true)};
      if(dialog.open)dialog.addEventListener('close',restore,{once:true});
      else restore();
    }else hideDirectory();
    dismiss();
  }
}

window.addEventListener('popstate',fromAddress);
$('small-language').addEventListener('change',event=>{
  setLocale(event.target.value);
  rememberLocale(event.target.value);
});
language.addEventListener('click', event => {
  const choice = event.target.closest('[data-locale]');
  if (!choice) return;
  setLocale(choice.dataset.locale);
  rememberLocale(choice.dataset.locale);
});
pins.forEach(label => label.addEventListener('click', () => showProject(label.dataset.piece,label)));
tabs.forEach(tab => tab.addEventListener('click', () => showProject(tab.dataset.project,tab)));
for(const button of dialog.querySelectorAll('[data-to-rule]')){
  button.addEventListener('click',()=>{
    const entry=button.closest('.project').querySelector('.decision');
    entry.focus({preventScroll:true});
    entry.scrollIntoView({block:'center',behavior:reduceMotion.matches?'instant':'smooth'});
  });
}
dialog.querySelector('[data-to-timing]').addEventListener('click',()=>{
  const evidence=$('battle-timing');
  evidence.focus({preventScroll:true});
  evidence.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
});
// A shield guard costs 3. Keep the game's guaranteed one iron per kill
// separate from the unpredictable return at the front of the pusher.
const ironChoice=dialog.querySelector('.coin-choice');
const wallet=ironChoice.querySelector('.coin-effect');
for(const option of ironChoice.querySelectorAll('[data-iron]')){
  option.addEventListener('click',()=>{
    for(const other of ironChoice.querySelectorAll('[data-iron]'))
      other.setAttribute('aria-pressed',String(other===option));
    const coins=Number(option.dataset.iron);
    const [left,kills]=wallet.querySelectorAll('b');
    left.textContent=coins;
    kills.textContent=3-coins;
    wallet.classList.toggle('spent',coins===0);
    const note=wallet.querySelector('p');
    note.dataset.i18n=coins?'ironSaveResult':'ironUseResult';
    note.textContent=say(note.dataset.i18n);
    // Show the whole consequence, not just the two choices. Do not move
    // the page at all if it is already in view or change keyboard focus.
    const end=dialog.getBoundingClientRect().top+dialog.clientHeight;
    const hidden=wallet.getBoundingClientRect().bottom+14-end;
    if(hidden>0){
      const room=option.getBoundingClientRect().top-dialog.querySelector('.dialog-top').getBoundingClientRect().bottom-9;
      if(room>0)dialog.scrollBy({top:Math.min(hidden,room),behavior:reduceMotion.matches?'instant':'smooth'});
    }
  });
}
// A six-second, unretimed crop from the existing recording. A cue can
// arrive before the first byte on slow connections, so keep the last request.
const drops=ironChoice.querySelector('.drop-proof');
const front=$('drop-clip');
const fullRun=$('coin-legion-film');
const startDrop=drops.querySelector('.start-drop');
const dropError=drops.querySelector('.drop-error');
let pendingMoment=null;
function prepareDrop(){
  if(!front.hasAttribute('src')||front.error){
    dropError.hidden=true;
    front.preload='auto';
    front.src=front.dataset.src;
  }
}
function applyMoment(){
  if(pendingMoment===null||front.readyState<1)return;
  front.currentTime=pendingMoment;
  pendingMoment=null;
}
drops.addEventListener('toggle',()=>{
  if(drops.open){
    prepareDrop();
    drops.scrollIntoView({block:'nearest',behavior:reduceMotion.matches?'instant':'smooth'});
  }else{
    pendingMoment=null;
    front.pause();
  }
});
front.addEventListener('error',()=>{ dropError.hidden=false; });
front.addEventListener('loadedmetadata',applyMoment);
fullRun.addEventListener('play',()=>front.pause());
front.addEventListener('play',()=>{
  pendingMoment=null;
  fullRun.pause();
});
function viewFront(){
  fullRun.pause();
  prepareDrop();
  front.scrollIntoView({block:'nearest',behavior:reduceMotion.matches?'instant':'smooth'});
}
const moments=drops.querySelectorAll('[data-moment]');
function markMoment(){
  for(const cue of moments){
    if(front.paused && Math.abs(front.currentTime-Number(cue.dataset.moment))<.018)cue.setAttribute('aria-current','time');
    else cue.removeAttribute('aria-current');
  }
}
for(const type of ['play','pause','seeked'])front.addEventListener(type,markMoment);
for(const cue of moments){
  cue.addEventListener('click',()=>{
    viewFront();
    front.pause();
    pendingMoment=Number(cue.dataset.moment);
    applyMoment();
  });
}
startDrop.addEventListener('click',()=>{
  if(!front.paused){front.pause();return}
  viewFront();
  pendingMoment=null;
  // Always play the complete six seconds after a freeze.
  if(front.readyState>=1)front.currentTime=0;
  front.play().catch(e=>{if(e.name!=='AbortError')dropError.hidden=false});
});
function labelDrop(){
  const key=front.paused?'spotPlay':'opPause';
  const text=startDrop.querySelector('[data-i18n]');
  text.dataset.i18n=key;
  text.textContent=say(key);
  startDrop.firstElementChild.textContent=front.paused?'▷ ':'Ⅱ ';
}
for(const type of ['play','pause','ended'])front.addEventListener(type,labelDrop);
// These four full frames are lossless exports. Read both HUD strips from the
// selected image, not from a second source or a simulated counter.
const audit=ironChoice.querySelector('.balance-audit');
const auditFrame=$('audit-still');
const auditImage=auditFrame.querySelector('img');
const auditCaption=auditFrame.querySelector('figcaption');
const auditDetail=auditFrame.querySelector('.audit-detail');
const auditError=auditFrame.querySelector('[role=alert]');
const auditChoices=audit.querySelectorAll('button[data-original]');
function selectFrame(button){
  for(const b of auditChoices)b.setAttribute('aria-pressed',String(b===button));
  if(auditImage.getAttribute('src')===button.dataset.original && auditImage.naturalWidth)return;
  auditFrame.setAttribute('aria-busy','true');
  auditError.hidden=true;
  auditCaption.textContent=button.querySelector('time').textContent+'   ·   '+button.querySelector('strong').textContent;
  auditImage.src=button.dataset.original;
}
auditImage.addEventListener('load',()=>{
  const screen=document.createElement('canvas');
  screen.width=292;
  screen.height=78;
  const ctx=screen.getContext('2d');
  if(ctx){
    ctx.drawImage(auditImage,311,6,117,44,10,0,117,44);
    ctx.drawImage(auditImage,716,58,130,44,151,0,130,44);
    ctx.drawImage(auditImage,2,437,292,34,0,44,292,34);
    auditDetail.replaceChildren(screen);
  }
  auditFrame.removeAttribute('aria-busy');
});
auditImage.addEventListener('error',()=>{
  auditDetail.replaceChildren();
  auditError.hidden=false;
  auditFrame.removeAttribute('aria-busy');
});
audit.addEventListener('toggle',()=>{
  if(!audit.open)return;
  front.pause();
  fullRun.pause();
  selectFrame(audit.querySelector('[aria-pressed=true]'));
  audit.scrollIntoView({block:'nearest',behavior:reduceMotion.matches?'instant':'smooth'});
});
for(const button of auditChoices)button.addEventListener('click',()=>{
  selectFrame(button);
  const top=button.getBoundingClientRect().top,tail=auditFrame.getBoundingClientRect().bottom;
  if(tail>dialog.getBoundingClientRect().bottom-18 && tail-top<dialog.clientHeight-90)
    auditFrame.scrollIntoView({block:'nearest',behavior:reduceMotion.matches?'instant':'smooth'});
});
// Matched seed order; dots are individual recorded winners, not a simulation.
for (const row of dialog.querySelectorAll('[data-winners]')) {
  for (const symbol of row.dataset.winners) {
    const marble=document.createElement('i');
    marble.className=symbol==='t'?'pursuit':symbol==='p'?'position':'';
    row.append(marble);
  }
}
const balance=$('race-balance');
dialog.querySelector('[data-to-balance]').addEventListener('click',()=>{
  balance.focus({preventScroll:true});
  balance.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
});
const studies=balance.querySelectorAll('[data-study]');
for(const control of studies){
  control.addEventListener('click',()=>{
    for(const tab of studies){
      tab.setAttribute('aria-pressed',String(control===tab));
      $(tab.getAttribute('aria-controls')).hidden=tab!==control;
    }
  });
}
// The F09 close-up is an independent, silent half-speed recording.
// The impact is at 2 s in the clip (6.0667 s on the game's own clock).
const lab=$('fate-lab');
const clip=$('fate-clip');
const still=lab.querySelector('.fate-start');
const freeze=lab.querySelector('.freeze-hit');
const failedClip=lab.querySelector('.fate-error');
const raceFilm=$('crown-sprint-film');
const lens=$('hit-lens');
const lensKey=lab.querySelector('.lens-key');
let freezeRequested=false, magnify=false;
function loadStill(){
  const image=still.querySelector('img');
  if(!image.hasAttribute('src'))image.src=image.dataset.original;
}
if('IntersectionObserver' in window){
  const nearby=new IntersectionObserver(items=>{
    if(items.some(item=>item.isIntersecting)){
      loadStill();
      nearby.disconnect();
    }
  },{root:dialog,rootMargin:'220px'});
  nearby.observe(lab);
}else loadStill();
function inspectRule(direct=false){
  loadStill();
  raceFilm.pause();
  lab.focus({preventScroll:true});
  lab.scrollIntoView({block:'start',behavior:direct||reduceMotion.matches?'instant':'smooth'});
}
dialog.querySelector('[data-to-fate]').addEventListener('click',()=>inspectRule());
lab.querySelector('[data-overview]').addEventListener('click',()=>{
  $('fate-clip').pause();
  $('crown-sprint-title').focus({preventScroll:true});
  dialog.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});
});
// Move the same play-log button into the header rather than duplicating
// keyboard stops on a short landscape screen.
const narrowStage=matchMedia('(orientation:landscape) and (max-height:619px), (orientation:landscape) and (max-width:1023px)');
function placeShortcuts(){
  const active=document.activeElement;
  if(narrowStage.matches)document.querySelector('.quick-access').append(gamesOpen);
  else if(gamesOpen.parentNode!==resumeOpen.parentNode)resumeOpen.after(gamesOpen);
  if(active===gamesOpen)active.focus({preventScroll:true});
}
placeShortcuts();
narrowStage.addEventListener('change',placeShortcuts);
function cueHit(){
  if(freezeRequested && clip.readyState>=1){
    clip.currentTime=2;
    freezeRequested=false;
  }
}
function openClip(hold){
  raceFilm.pause();
  failedClip.hidden=true;
  clip.controls=true;
  still.hidden=true;
  freezeRequested=hold;
  magnify=hold;
  if(!clip.hasAttribute('src')||clip.error){
    clip.preload='auto';
    clip.src=clip.dataset.src;
  }
  if(hold){
    clip.pause();
    cueHit();
    reflectClip();
  }else{
    clip.play().catch(error=>{
      if(error.name!=='AbortError')failedClip.hidden=false;
    });
  }
  if(!hold)clip.focus({preventScroll:true});
  clip.scrollIntoView({block:'nearest',behavior:reduceMotion.matches?'instant':'smooth'});
}
// Crop the actual decoded 1280 × 820 frame. The runner IDs come from the
// recorded deal (seed 6530, Ruby and Indigo), not the rank at top left.
function renderImpact(){
  if(clip.videoWidth!==1280 || clip.videoHeight!==820)return false;
  let frame=lens.querySelector('canvas');
  if(!frame){
    frame=document.createElement('canvas');
    frame.width=328;
    frame.height=140;
    lens.querySelector('.lens-frame').prepend(frame);
  }
  try{
    const ctx=frame.getContext('2d');
    if(!ctx)return false;
    ctx.drawImage(clip,462,236,328,140,0,0,328,140);
    return true;
  }catch{return false} // Native video remains available without a canvas.
}
function reflectClip(){
  const held=magnify && clip.paused && !clip.seeking && clip.readyState>=2
    && Math.abs(clip.currentTime-2)<.02 && renderImpact();
  lens.hidden=lensKey.hidden=!held;
  freeze.setAttribute('aria-expanded',String(held));
  const label=freeze.querySelector('span');
  label.dataset.i18n=held?'fateHeld':'fateStop';
  label.textContent=say(label.dataset.i18n);
}
still.addEventListener('click',()=>openClip(false));
freeze.addEventListener('click',()=>{
  if(lens.hidden)openClip(true);
  else {magnify=false;reflectClip()}
});
clip.addEventListener('loadedmetadata',cueHit);
clip.addEventListener('error',()=>{
  magnify=freezeRequested=false;
  reflectClip();
  failedClip.hidden=false;
  still.hidden=false;
});
clip.addEventListener('play',()=>{magnify=false;reflectClip()});
clip.addEventListener('seeking',()=>{
  if(Math.abs(clip.currentTime-2)>=.02)magnify=false;
  reflectClip();
});
for(const event of ['loadeddata','seeked','pause'])clip.addEventListener(event,reflectClip);
raceFilm.addEventListener('play',()=>clip.pause());
clip.addEventListener('play',()=>raceFilm.pause());
// Actual video stills are fetched only when a reader asks to inspect one.
for(const disclosure of dialog.querySelectorAll('.editor-shot,.ledger-record')){
  disclosure.addEventListener('toggle',()=>{
    const img=disclosure.querySelector('img');
    if(!disclosure.open) return;
    if(!img.hasAttribute('src')) img.src=img.dataset.original;
    const area=disclosure.getBoundingClientRect();
    const bounds=dialog.getBoundingClientRect();
    if(area.bottom>bounds.bottom || area.top<bounds.top+66){
      disclosure.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
    }
  });
}
const photo=dialog.querySelector('.ledger-photo');
photo.addEventListener('click',()=>{
  const full=photo.getAttribute('aria-pressed')!=='true';
  photo.setAttribute('aria-pressed',String(full));
  photo.querySelector('span').textContent=say(full?'ledgerCrop':'ledgerZoom');
});
for (const section of dialog.querySelectorAll('.decision')){
  const options=section.querySelectorAll('[data-example]');
  const result=section.querySelector('.outcome');
  for (const option of options){
    option.addEventListener('click',()=>{
      for(const sibling of options)sibling.setAttribute('aria-pressed',String(sibling===option));
      result.textContent=say(option.dataset.example);
    });
  }
}
for (const next of dialog.querySelectorAll('.next-case')) {
  next.addEventListener('click',()=>showProject(next.dataset.next,next));
}
for(const exit of dialog.querySelectorAll('.back-board,.close-dialog')) exit.addEventListener('click',closeProject);
dialog.addEventListener('cancel',event=>{event.preventDefault();closeProject()});
dialog.addEventListener('click',event=>{
  if (event.target!==dialog) return;
  const bounds=dialog.getBoundingClientRect();
  if(event.clientX<bounds.left || event.clientX>bounds.right || event.clientY<bounds.top || event.clientY>bounds.bottom) closeProject();
});
dialog.addEventListener('close',()=>{
  if (dialog.open) return;
  hideMessage();
  document.title=homeTitle;
  resetPanels();
  manual.value='';
  // The play-log signpost and its active label are two renderings of
  // one piece. Re-aiming the board can replace the button on the next frame.
  const pinId=opener?.dataset.marker || opener?.dataset.piece;
  const restore=()=>{
    if(dialog.open || directory.open)return;
    if(pinId){
      const pin=pins.find(el=>el.dataset.piece===pinId&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');
      const badge=markers.find(e=>e.id===pinId)?.el;
      const alt=pinId==='games'?gamesOpen:pinId==='resume'?resumeOpen:guideButton;
      opener=pin || (badge?.getClientRects().length?badge:alt);
    }
    if(!opener?.getClientRects().length)opener=$('inspect-work');
    opener.focus({preventScroll:true});
  };
  restore();
  aim(primaryId(),false);
  if(pinId)requestAnimationFrame(()=>{
    if(document.activeElement===opener || document.activeElement===document.body)restore();
  });
});

const shareButton = dialog.querySelector('.share-case');
const message = dialog.querySelector('.share-message');
const manual = message.querySelector('input');
let expiry;
function hideMessage(){
  clearTimeout(expiry);
  message.hidden=true;
  manual.hidden=true;
}
shareButton.addEventListener('click',async()=>{
  const source = new URL(location.href);
  source.searchParams.set('lang',document.documentElement.lang);
  source.searchParams.set('project',projectPicker.value);
  if (projectPicker.value === 'resume') source.searchParams.set('cv',cvLocale);
  // Never put a file path, form values, or unrelated query data on the clipboard.
  const local=location.protocol==='file:';
  const current=viewSequence;
  const params=new URLSearchParams();
  for(const key of ['lang','project','cv'])if(source.searchParams.has(key))params.set(key,source.searchParams.get(key));
  if(local&&!publicSite){
    try{
      const make=await loadView('links');
      if(current!==viewSequence||!dialog.open)return;
      publicSite=make(null);
    }catch{return}
  }
  const link = (local?publicSite:source.origin+source.pathname)+'?'+params;
  hideMessage();
  try {
    await navigator.clipboard.writeText(link);
    if(current!==viewSequence||!dialog.open)return;
    message.querySelector('span').textContent=say(local?'localCopied':'opCopied');
    message.hidden=false;
    expiry=setTimeout(hideMessage,2100);
  } catch {
    if(current!==viewSequence||!dialog.open)return;
    message.querySelector('span').textContent=say('opManual');
    manual.value=link;
    message.hidden=manual.hidden=false;
    manual.focus();manual.select();
  }
});
manual.addEventListener('blur',hideMessage);


function stopPlayers() {
  pendingMoment=null;
  front.pause();
  clip.pause();
  for (const media of recordings) media.pause();
  for (const player of players) player.stop();
}

for (const player of players) {
  const {video, iframe: source, buttons} = player;
  const summary = video.querySelector('summary');
  const surface = video.querySelector('.player-surface');
  const status = video.querySelector('.player-status');
  const retry = video.querySelector('.player-retry');
  const original = video.closest('article').querySelector('a.bilibili');
  video.querySelector('.player-link').href = original.href;
  let frame = null, timer;

  function dispose() {
    clearTimeout(timer);
    frame?.remove();
    frame = null;
    surface.removeAttribute('aria-busy');
    status.textContent = '';
  }
  function setStatus(key) {
    status.textContent = say(key);
  }
  function active() {
    return video.open && dialog.open && !video.closest('article').hidden;
  }
  function mount(alternate = false) {
    dispose();
    if (!active()) return;
    const next = source.cloneNode(false);
    const url = new URL(source.dataset.src);
    // The three demos are all part 1. Keep the pinned CID on first load;
    // a fresh player can also resolve the part directly from the BV number.
    if (alternate) {
      url.searchParams.delete('cid');
      url.searchParams.set('p', '1');
    }
    frame = next;
    surface.setAttribute('aria-busy','true');
    setStatus(alternate ? 'playerReloading' : 'playerLoading');
    // A cross-origin frame load is NOT proof of playback. Keep both controls
    // available even if the third-party page has loaded but is blank.
    next.addEventListener('load', () => {
      if (frame !== next) return;
      clearTimeout(timer);
      surface.removeAttribute('aria-busy');
      setStatus('playerLabel');
    }, {once:true});
    timer = setTimeout(() => {
      if (frame !== next || !active()) return;
      // Recover once from a stalled initial navigation. Never reset an
      // already loaded frame or interrupt a viewer using its controls.
      if (!alternate && !document.hidden && document.activeElement !== next) mount(true);
      else setStatus('playerSlow');
    }, 8000);
    next.src = url.href;
    surface.append(next);
  }
  function sync() {
    for (const button of buttons) button.setAttribute('aria-expanded', String(video.open));
    if (!active()) dispose();
    else if (!frame) mount();
  }
  player.stop = () => { video.open = false; sync(); };
  video.addEventListener('toggle', sync);
  retry.addEventListener('click', () => mount(true));
  function openDemo() {
    video.open = true;
    // Reserve the video height and issue the request during the user's click.
    sync();
    summary.focus({preventScroll:true});
    summary.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
  }
  for (const button of buttons) button.addEventListener('click', openDemo);
}

function fallback() {
  board=null;
  stage.classList.remove('ready','sweep');
  stage.querySelector('.thread').style.visibility='hidden';
  sizeStatic();
  stage.querySelector('.fallback-text').hidden = false;
  stage.querySelector('.instructions').hidden = true;
}

setLocale(resolveLocale());
language.hidden = false;
fallback();

document.fonts.addEventListener('loadingdone', () => board?.queueDraw());

window.addEventListener('portfolio:board', ({detail: mountBoard}) => {
  try {
    const enter = !dialog.open && !directory.open && lampFocus === 'coin-legion' && !reduceMotion.matches;
    board = mountBoard(stage,{onPick:showProject,onLimit,positionNames,labelZones,crosses,onFailure:fallback,pointAtPiece,initialId:lampFocus || primaryId(),dark:document.documentElement.dataset.light==='night',enter});
    stage.classList.add('ready');
    stage.querySelector('.fallback-text').hidden = true;
    stage.querySelector('.instructions').hidden = false;
    if (enter) board.replayOpening();
    board.queueDraw();
    $('reset-view').addEventListener('click',board.reset);
    $('zoom-in').addEventListener('click',()=>board?.zoom(1.16));
    $('zoom-out').addEventListener('click',()=>board?.zoom(1/1.16));
  } catch (error) {
    console.warn('3D board unavailable; switching to the static stage.',error);
    fallback();
  }
},{once:true});

fromAddress();
})();
