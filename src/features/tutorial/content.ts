export interface TutorialStep {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  tips: string[];
  color: string;
}

export interface TutorialChapter {
  id: string;
  title: string;
  description: string;
  steps: TutorialStep[];
}

export interface CardTypeGuide {
  id: string;
  name: string;
  deckType: "attack" | "defense";
  icon: string;
  color: string;
  borderColor: string;
  role: string;
  howItWorks: string;
  whenToUse: string;
  examples: { name: string; desc: string }[];
  strategies: string[];
}

export const CARD_TYPE_GUIDE: CardTypeGuide[] = [
  {
    id: "disarm",
    name: "Disarm",
    deckType: "attack",
    icon: "🔧",
    color: "from-red-500/20 to-orange-600/10",
    borderColor: "border-red-500/30",
    role: "Direct cap damage — your primary way to crack a seal.",
    howItWorks:
      "Disarm cards deal damage directly to cap durability. Part of the damage is absorbed by the cap's Defense stat, but the rest chips away at durability. Higher rarity disarm cards hit harder and cost more mana.",
    whenToUse:
      "Play disarm cards once you've softened the cap with sabotage, or when the defender has no shields active. Stack them in the mid-game when you have enough mana for bigger hits. Save low-cost disarm cards for finishing blows when durability is nearly zero.",
    examples: [
      { name: "Cork Puller", desc: "Basic pull — reliable early-game damage." },
      { name: "Giant Corkscrew", desc: "Heavy mechanical force for mid-game pushes." },
      { name: "Gravity Spell", desc: "Yanks the cap upward, bypassing some defense." },
      { name: "Bottle Opener of Destiny", desc: "Legendary opener — high damage finisher." },
      { name: "Rune Breaker", desc: "Shatters protective runes before striking." },
    ],
    strategies: [
      "Open with cheap disarm cards to test the defender's response.",
      "Pair with Thunder-affinity vessels for +20% disarm effectiveness.",
      "Don't waste high-mana disarm cards while cap Defense is still high — sabotage first.",
      "Watch the battle log: if damage is being fully blocked, switch to sabotage or tricks.",
    ],
  },
  {
    id: "sabotage",
    name: "Sabotage",
    deckType: "attack",
    icon: "☠️",
    color: "from-orange-500/20 to-amber-600/10",
    borderColor: "border-orange-500/30",
    role: "Weaken defenses and drain resources before the main assault.",
    howItWorks:
      "Sabotage cards reduce the cap's Defense stat, drain the defender's mana, or disable their protective cards. They deal little or no direct damage but make every subsequent disarm and siege card far more effective.",
    whenToUse:
      "Lead with sabotage against heavily defended caps — especially those with high Defense or Magic Resistance. Play them before your big disarm or siege cards. Arcane Leak is ideal when the defender is hoarding mana for recovery or guardian cards.",
    examples: [
      { name: "Rust Curse", desc: "Reduces cap Defense by 10 — essential opener." },
      { name: "Arcane Leak", desc: "Drains defender mana, preventing heals and shields." },
      { name: "Glue Dissolver", desc: "Breaks through sticky shield effects." },
      { name: "Corruption Fog", desc: "Disables guardian cards on the field." },
      { name: "Seal Breaker", desc: "Shatters magical seals and arcane locks." },
    ],
    strategies: [
      "Always sabotage before siege — a weakened cap takes 50% more siege damage.",
      "If the defender keeps healing, prioritize Arcane Leak to starve their mana.",
      "Corruption Fog is key against guardian-heavy defense decks.",
      "Include 4–6 sabotage cards in your attack deck for consistent opening plays.",
    ],
  },
  {
    id: "trick",
    name: "Trick",
    deckType: "attack",
    icon: "🎭",
    color: "from-purple-500/20 to-violet-600/10",
    borderColor: "border-purple-500/30",
    role: "Outsmart defenders — bypass shields, waste their cards, and create openings.",
    howItWorks:
      "Trick cards don't rely on brute force. They force defenders to waste turns, confuse guardian targeting, bypass the first shield layer, or set up delayed attacks. Their value is in disruption rather than raw damage.",
    whenToUse:
      "Deploy tricks when the defender has stacked shields or guardians. Fake Challenge forces them to burn a recovery card on a feint. Phantom Fingers skips the first shield entirely — follow it immediately with a disarm card for full damage. Decoy Attack sets up a devastating next turn.",
    examples: [
      { name: "Fake Challenge", desc: "Forces defender to waste a card responding to a feint." },
      { name: "Doppelganger Cap", desc: "Confuses guardians — they block the wrong target." },
      { name: "Phantom Fingers", desc: "Bypasses the first active shield completely." },
      { name: "Illusion Bottle", desc: "Creates a decoy, drawing guardian attention." },
      { name: "Decoy Attack", desc: "Real damage lands on the following turn." },
    ],
    strategies: [
      "Use tricks against turtle defenders who stack shields every turn.",
      "Phantom Fingers → Cork Puller is a classic two-card combo for early damage.",
      "Save tricks for when direct disarm cards are being fully blocked.",
      "Pair with Pirate-affinity vessels for +20% stealing and trick effectiveness.",
    ],
  },
  {
    id: "siege",
    name: "Siege",
    deckType: "attack",
    icon: "⚔️",
    color: "from-rose-600/20 to-red-800/10",
    borderColor: "border-rose-500/30",
    role: "Legendary finishers — massive damage to end the duel.",
    howItWorks:
      "Siege cards are the heaviest hitters in the attack deck. They deal 1.5× normal damage and often have additional effects like stealing defender cards or ignoring remaining defense. They cost the most mana and should be timed for the killing blow.",
    whenToUse:
      "Never play siege cards first — always soften the cap with sabotage. Save them for when durability is below 40% or when you've drained the defender's mana. Kraken Opener and Capocalypse can end a duel in a single turn if set up correctly.",
    examples: [
      { name: "Kraken Opener", desc: "Tentacles pry the cap — massive siege damage." },
      { name: "Dragon's Breath", desc: "Dragon fire melts remaining seal integrity." },
      { name: "The Collector", desc: "Steals a card from the defender's hand." },
      { name: "Capocalypse", desc: "The ultimate siege — devastating area damage." },
      { name: "Ancient Unsealer", desc: "Ancient magic that near-instantly removes caps." },
    ],
    strategies: [
      "Build to 8–10 mana before unleashing siege cards for maximum impact.",
      "Dragon-affinity vessels grant +20% legendary siege power.",
      "The Collector is perfect when the defender is holding a recovery card.",
      "Include 2–3 siege cards max — they're finishers, not spammers.",
    ],
  },
  {
    id: "shield",
    name: "Shield",
    deckType: "defense",
    icon: "🛡️",
    color: "from-blue-500/20 to-cyan-600/10",
    borderColor: "border-blue-500/30",
    role: "Fortify the cap — increase Defense and absorb incoming damage.",
    howItWorks:
      "Shield cards add a flat Defense bonus to the cap. When attackers play disarm cards, your cap's Defense absorbs a portion of the damage before durability is affected. Multiple shields stack, making the cap progressively harder to crack.",
    whenToUse:
      "Play shields early in a duel to establish a strong baseline. Re-play shields after sabotage cards reduce your defense. Prioritize shields when the attacker is playing disarm cards every turn. Crystal Seal and Arcane Lock are efficient low-mana options.",
    examples: [
      { name: "Crystal Seal", desc: "Crystalline armor — solid early-game shield." },
      { name: "Dragon Wax", desc: "Dragon wax hardens the seal against force." },
      { name: "Reinforced Cork", desc: "Iron-threaded cork — high defense boost." },
      { name: "Arcane Lock", desc: "Magical lock that binds the cap shut." },
      { name: "Iron Threads", desc: "Wraps the cap in unbreakable threads." },
    ],
    strategies: [
      "Stack 2 shields early, then switch to traps or guardians.",
      "Re-shield immediately after Rust Curse or Seal Breaker hits.",
      "Include 5–7 shield cards for consistent protection across long duels.",
      "Shields are your first line of defense — never skip them on turn 1.",
    ],
  },
  {
    id: "trap",
    name: "Trap",
    deckType: "defense",
    icon: "⚡",
    color: "from-yellow-500/20 to-amber-600/10",
    borderColor: "border-yellow-500/30",
    role: "Punish attackers — retaliate when they strike.",
    howItWorks:
      "Traps activate in response to attacker actions. They can fizzle the attacker's next card, drain their mana, reflect damage back, swap stat values, or apply poison over time. Traps turn aggression into a liability.",
    whenToUse:
      "Set traps after establishing shields, especially when the attacker is playing aggressively. Mimic Cap is devastating against siege-heavy decks — reflect 50% damage back. Sleeping Gas counters attackers saving mana for a big finisher. Shadow-affinity vessels boost trap effectiveness by 20%.",
    examples: [
      { name: "Sticky Potion", desc: "Attacker's next card fizzles — wastes their turn." },
      { name: "Sleeping Gas", desc: "Drains 2 mana from the attacker." },
      { name: "Mimic Cap", desc: "Reflects 50% of incoming damage back." },
      { name: "Reverse Curse", desc: "Swaps attack and defense values." },
      { name: "Poison Vapor", desc: "Deals 5 poison damage over subsequent turns." },
    ],
    strategies: [
      "Alternate traps with shields — attackers can't predict your pattern.",
      "Mimic Cap punishes reckless siege card players hard.",
      "Sleeping Gas is essential against decks with expensive finishers.",
      "Include 4–5 traps to keep attackers guessing every turn.",
    ],
  },
  {
    id: "guardian",
    name: "Guardian",
    deckType: "defense",
    icon: "👁️",
    color: "from-indigo-500/20 to-blue-700/10",
    borderColor: "border-indigo-500/30",
    role: "Summoned protectors — intercept and absorb attacks.",
    howItWorks:
      "Guardian cards summon entities that block the next attack, absorb a flat amount of damage, intercept sabotage attempts, or permanently boost cap Defense. They act as bodyguards between the attacker and your cap.",
    whenToUse:
      "Deploy guardians when the attacker is building momentum with consecutive disarm cards. Cap Golem absorbs 15 damage — ideal against mid-game assaults. Arcane Butler specifically counters sabotage. Rune Sentinel provides a lasting +10 Defense boost.",
    examples: [
      { name: "Bottle Sprite", desc: "Blocks the very next attack completely." },
      { name: "Cap Golem", desc: "Absorbs 15 damage before the cap is touched." },
      { name: "Cork Dragon", desc: "Mini dragon that guards the seal." },
      { name: "Arcane Butler", desc: "Intercepts sabotage cards before they land." },
      { name: "Rune Sentinel", desc: "Permanent +10 Defense while active." },
    ],
    strategies: [
      "Play Bottle Sprite right before you expect a big disarm or siege card.",
      "Arcane Butler is mandatory against sabotage-heavy attack decks.",
      "Stack Rune Sentinel early for a permanent defense advantage.",
      "Include 3–4 guardians — they're high-impact but situational.",
    ],
  },
  {
    id: "recovery",
    name: "Recovery",
    deckType: "defense",
    icon: "💚",
    color: "from-emerald-500/20 to-green-600/10",
    borderColor: "border-emerald-500/30",
    role: "Heal the cap — restore durability and undo attacker progress.",
    howItWorks:
      "Recovery cards restore cap durability, repair damage instantly, or undo the last attack's damage entirely. They don't prevent future hits but reset the attacker's progress, forcing them to start their assault over.",
    whenToUse:
      "Play recovery when durability drops below 50% — don't wait until it's critical. Time Rewind is perfect after a siege card lands. Healing Brew is efficient for regular maintenance. Save recovery for when you have enough mana and the attacker has spent their best cards.",
    examples: [
      { name: "Healing Brew", desc: "Restores 10 cap durability instantly." },
      { name: "Magical Resin", desc: "Repairs cap cracks — fast mid-duel heal." },
      { name: "Time Rewind", desc: "Undoes the last attack's damage completely." },
      { name: "Spirit Repair", desc: "Spirits mend the cap over time." },
    ],
    strategies: [
      "Keep at least 4 recovery cards — they're your comeback mechanic.",
      "Time Rewind after Capocalypse or Kraken Opener can save the duel.",
      "Nature-affinity vessels boost healing effectiveness by 20%.",
      "Don't heal too early — wait until the attacker commits big cards.",
      "Pair recovery with traps: heal after reflecting damage for a double swing.",
    ],
  },
];

function buildCardsChapter(): TutorialChapter {
  return {
    id: "cards",
    title: "Card Mastery",
    description:
      "Deep dive into all 8 card types — what they do, when to play them, and how to build winning decks.",
    steps: CARD_TYPE_GUIDE.map((card) => ({
      id: card.id,
      title: `${card.name} Cards`,
      subtitle: card.deckType === "attack" ? "Attack Deck" : "Defense Deck",
      description: `${card.role} ${card.howItWorks}`,
      icon: card.icon,
      tips: [`When to use: ${card.whenToUse}`, ...card.strategies],
      color: card.color,
    })),
  };
}

export const TUTORIAL_CHAPTERS: TutorialChapter[] = [
  {
    id: "basics",
    title: "The Realm of Caps",
    description: "Learn the core idea behind DareTo Bezar — vessels, caps, and conquest.",
    steps: [
      {
        id: "concept",
        title: "Put Your Cap On It",
        subtitle: "Core Concept",
        description:
          "Every magical vessel in the realm has a cap. Whoever owns the cap owns the vessel. Your goal is not to destroy vessels — it is to remove the owner's cap and replace it with your own.",
        icon: "🎩",
        tips: [
          "Vessels are permanent collectibles with unique lore and history.",
          "Ownership changes are recorded forever on each vessel's timeline.",
          "The phrase \"DareTo Bezar\" means \"Put Your Cap On It.\"",
        ],
        color: "from-amber-500/20 to-orange-600/10",
      },
      {
        id: "vessels",
        title: "Magical Vessels",
        subtitle: "10 Vessel Types",
        description:
          "Vessels come in many forms — potion bottles, alchemy flasks, witch cauldrons, crystal jars, dragon kettles, and more. Each has a rarity, affinity, and value that grows with its battle history.",
        icon: "⚗️",
        tips: [
          "Rarities: Common → Rare → Epic → Legendary → Mythic.",
          "Affinities grant bonuses (Fire, Ice, Nature, Shadow, Pirate, Dragon, Arcane, Thunder).",
          "Inspect any vessel to read its lore and ownership history.",
        ],
        color: "from-purple-500/20 to-indigo-600/10",
      },
      {
        id: "caps",
        title: "Caps & Seals",
        subtitle: "Your Line of Defense",
        description:
          "Every cap has Durability, Defense, and Magic Resistance. These stats determine how hard it is for an attacker to break through. Stronger caps mean safer vessels — even while you are offline.",
        icon: "👑",
        tips: [
          "Durability is the cap's health — when it hits zero, the cap is removed.",
          "Defense reduces incoming attack damage.",
          "Magic Resistance counters arcane and sabotage cards.",
        ],
        color: "from-blue-500/20 to-cyan-600/10",
      },
    ],
  },
  {
    id: "explore",
    title: "Finding Rivals",
    description: "How to browse players, inspect collections, and initiate challenges.",
    steps: [
      {
        id: "browse",
        title: "Explore Players",
        subtitle: "The Player Directory",
        description:
          "Visit the Explore page to browse all players in the realm. Filter by online status, search by name or title, and preview each player's vessel collection before deciding to challenge.",
        icon: "🔍",
        tips: [
          "Online players may respond faster, but offline defenders still have active decks.",
          "Click any vessel thumbnail to inspect it in detail.",
          "Look for high-value or rare vessels worth conquering.",
        ],
        color: "from-emerald-500/20 to-green-600/10",
      },
      {
        id: "inspect",
        title: "Inspect Before You Strike",
        subtitle: "Vessel Details",
        description:
          "Open a vessel's detail page to see its artwork, cap stats, owner info, battle records, and full ownership history. Study the defender's cap durability and defenses before committing to a duel.",
        icon: "🔮",
        tips: [
          "Check the cap's Defense and Magic Resistance stats.",
          "Read the ownership timeline — heavily contested vessels are often more valuable.",
          "Note the vessel's affinity bonus for your attack strategy.",
        ],
        color: "from-violet-500/20 to-purple-600/10",
      },
      {
        id: "challenge",
        title: "Initiate a Challenge",
        subtitle: "Start a Duel",
        description:
          "When you find a vessel you want, hit \"Challenge for Vessel\" to enter the Duel Arena. Your offensive deck faces the defender's pre-built defensive deck — even if they are offline.",
        icon: "⚔️",
        tips: [
          "You can challenge from the Explore page or any Vessel Details page.",
          "Defensive decks remain active 24/7 for asynchronous PvP.",
          "Winning grants gold, XP, and sometimes new cards or caps.",
        ],
        color: "from-red-500/20 to-orange-600/10",
      },
    ],
  },
  {
    id: "duel",
    title: "The Duel Arena",
    description: "Master turn-based cap battles with cards, mana, and strategy.",
    steps: [
      {
        id: "turns",
        title: "Turn-Based Combat",
        subtitle: "Battle Flow",
        description:
          "Duels alternate between attacker and defender turns. Each turn you gain +2 mana (up to 10 max) and draw a card. Play cards from your hand by spending mana, then pass or end your turn.",
        icon: "🔄",
        tips: [
          "You play as the attacker — your goal is to reduce cap durability to zero.",
          "The defender plays automatically with their defensive deck.",
          "Watch the battle log for real-time feedback on each action.",
        ],
        color: "from-amber-500/20 to-yellow-600/10",
      },
      {
        id: "attack-cards",
        title: "Attack Deck Overview",
        subtitle: "20 Cards, 4 Categories",
        description:
          "Your attack deck has 20 cards split across Disarm, Sabotage, Trick, and Siege categories. Each type plays a different role — see the Card Mastery chapter for full details on every card type and how to use them.",
        icon: "🗡️",
        tips: [
          "Disarm deals direct cap damage — your main weapon.",
          "Sabotage weakens defenses before the assault.",
          "Tricks bypass shields and waste defender cards.",
          "Siege cards are high-cost finishers for the killing blow.",
        ],
        color: "from-red-500/20 to-rose-600/10",
      },
      {
        id: "defense-cards",
        title: "Defense Deck Overview",
        subtitle: "20 Cards, 4 Categories",
        description:
          "Your defense deck protects all your vessels while offline. It uses Shields, Traps, Guardians, and Recovery cards. See the Card Mastery chapter for a full breakdown of each type and defensive strategies.",
        icon: "🛡️",
        tips: [
          "Shields boost cap Defense to absorb damage.",
          "Traps punish attackers when they strike.",
          "Guardians intercept and block incoming attacks.",
          "Recovery heals cap durability to undo attacker progress.",
        ],
        color: "from-blue-500/20 to-indigo-600/10",
      },
      {
        id: "victory",
        title: "Cap Removal & Claim",
        subtitle: "Winning the Duel",
        description:
          "When cap durability reaches zero, a victory animation plays. The cap is removed and you choose one of your caps to install. Ownership transfers immediately and is added to the vessel's permanent history.",
        icon: "🏆",
        tips: [
          "Choose a strong cap to protect your newly conquered vessel.",
          "Rewards include gold, XP, and occasionally rare cards or caps.",
          "Your conquest is recorded on the vessel's ownership timeline forever.",
        ],
        color: "from-amber-400/20 to-amber-600/10",
      },
    ],
  },
  buildCardsChapter(),
  {
    id: "progression",
    title: "Grow Your Legend",
    description: "Collections, customization, rankings, and titles.",
    steps: [
      {
        id: "inventory",
        title: "Your Inventory",
        subtitle: "Collections",
        description:
          "Manage all your vessels, caps, cards, and rewards from the Inventory page. Organize your collection, review card stats, and prepare decks for future battles.",
        icon: "📦",
        tips: [
          "Each player can own multiple vessels and caps.",
          "Cards are split into attack and defense types for deck building.",
          "Higher rarity items have stronger stats and visual effects.",
        ],
        color: "from-purple-500/20 to-fuchsia-600/10",
      },
      {
        id: "customize",
        title: "Customization Workshop",
        subtitle: "Make It Yours",
        description:
          "Customize vessels with colors, materials, glows, engravings, runes, and particle effects. Customize caps with shapes, horns, crystals, feathers, and magical auras. Preview changes in real time.",
        icon: "✨",
        tips: [
          "Open the Customization tab on any vessel you own.",
          "Glow colors and particle effects make rare vessels stand out.",
          "Cap horns, crystals, and auras are visible to other players.",
        ],
        color: "from-pink-500/20 to-purple-600/10",
      },
      {
        id: "ranks",
        title: "Titles & Leaderboards",
        subtitle: "Climb the Ranks",
        description:
          "Earn XP to level up and unlock titles from Bottle Novice to Grand Bezar Master. Compete on leaderboards for most conquests, best defenses, most valuable vessels, and rarest caps.",
        icon: "🎖️",
        tips: [
          "Titles: Bottle Novice → Cap Hunter → Seal Breaker → Potion Raider → Vessel Conqueror → Lord of Lids → Arch Capper → Grand Bezar Master.",
          "Check Leaderboards to see top attackers and defenders.",
          "Your profile tracks battles won, conquests, and achievements.",
        ],
        color: "from-yellow-500/20 to-amber-600/10",
      },
    ],
  },
];

export const QUICK_START_STEPS = [
  { step: 1, label: "Explore players", href: "/explore" },
  { step: 2, label: "Inspect a vessel", href: "/vessel/vessel-0" },
  { step: 3, label: "Challenge & duel", href: "/explore" },
  { step: 4, label: "Claim your prize", href: "/inventory" },
];
