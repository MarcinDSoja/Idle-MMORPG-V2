export const SAVE_KEY = "main";
export const DB_NAME = "runevale_idle_db";
export const DB_VERSION = 1;
export const STORE_NAME = "saves";
export const MAX_LOG = 72;
export const INVENTORY_SIZE = 30;
export const DEPOT_BASE_SLOTS = 48;

export const slotOrder = [
  "head",
  "amulet",
  "backpack",
  "weapon",
  "body",
  "shield",
  "legs",
  "feet",
  "ring"
];

export const slotLabels = {
  head: "Helm",
  amulet: "Neck",
  backpack: "Bag",
  weapon: "Hand",
  body: "Body",
  shield: "Off",
  legs: "Legs",
  feet: "Boots",
  ring: "Ring"
};

export const attackModes = {
  balanced: { label: "Balanced", damage: 1, armor: 1, speed: 1 },
  offensive: { label: "Offensive", damage: 1.22, armor: 0.76, speed: 0.92 },
  defensive: { label: "Defensive", damage: 0.82, armor: 1.28, speed: 1.18 }
};

export const loadoutPresets = [
  {
    id: "duelist",
    name: "Duelist",
    title: "Fast blade pressure",
    theme: "crimson",
    icon: "sword",
    minLevel: 1,
    attackMode: "offensive",
    bonuses: { damage: 0.035, attackSpeed: 0.025 },
    caption: "A bright aggressive preset for quick kills and spicy streak starts."
  },
  {
    id: "bulwark",
    name: "Bulwark",
    title: "Long hunt survival",
    theme: "midnight",
    icon: "shield",
    minLevel: 6,
    attackMode: "defensive",
    bonuses: { armor: 0.055, hp: 24 },
    caption: "A steady defensive setup that lets the fight breathe."
  },
  {
    id: "arcanist",
    name: "Arcanist",
    title: "Spell and rune burst",
    theme: "arcane",
    icon: "spark",
    minLevel: 10,
    attackMode: "balanced",
    bonuses: { spellPower: 0.055, mana: 18 },
    caption: "A glowing caster setup for spell-heavy idle loops."
  },
  {
    id: "treasure_runner",
    name: "Treasure Runner",
    title: "Loot and payout route",
    theme: "gold",
    icon: "chest",
    minLevel: 14,
    attackMode: "balanced",
    bonuses: { loot: 0.04, gold: 0.045 },
    caption: "A greedy setup for farming bags, coins, and shiny surprises."
  },
  {
    id: "momentum_chaser",
    name: "Momentum Chaser",
    title: "Streak-charged hunting",
    theme: "ember",
    icon: "bolt",
    minLevel: 18,
    attackMode: "offensive",
    bonuses: { momentum: 0.08, xp: 0.035 },
    caption: "A hot-running preset that feeds momentum charge and XP."
  }
];

export const skillFocuses = [
  {
    id: "blade_focus",
    name: "Blade Focus",
    title: "Weapon rhythm",
    theme: "crimson",
    icon: "sword",
    minLevel: 1,
    skill: "sword",
    bonus: "damage",
    value: 0.018,
    skillXp: 0.16,
    trainingSpeed: 0.08,
    caption: "A focused sword routine that turns every swing into cleaner blade memory."
  },
  {
    id: "guard_focus",
    name: "Guard Focus",
    title: "Shield discipline",
    theme: "midnight",
    icon: "shield",
    minLevel: 4,
    skill: "shielding",
    bonus: "armor",
    value: 0.024,
    skillXp: 0.16,
    trainingSpeed: 0.08,
    caption: "A patient defensive focus for blocks, armor, and long-session safety."
  },
  {
    id: "arcane_focus",
    name: "Arcane Focus",
    title: "Spell memory",
    theme: "arcane",
    icon: "spark",
    minLevel: 8,
    skill: "magic",
    bonus: "spellPower",
    value: 0.026,
    skillXp: 0.18,
    trainingSpeed: 0.1,
    caption: "A bright caster lens that keeps mana, runes, and spell hits sharp."
  },
  {
    id: "vital_focus",
    name: "Vital Focus",
    title: "Body engine",
    theme: "verdant",
    icon: "heart",
    minLevel: 12,
    skill: "vitality",
    bonus: "hp",
    value: 32,
    skillXp: 0.18,
    trainingSpeed: 0.1,
    caption: "A resilient focus for health, recovery, and surviving bad streaks."
  },
  {
    id: "artisan_focus",
    name: "Artisan Focus",
    title: "Resource hands",
    theme: "gold",
    icon: "hammer",
    minLevel: 16,
    skill: "profession",
    bonus: "craftSpeed",
    value: 0.035,
    skillXp: 0.14,
    trainingSpeed: 0.12,
    caption: "A workshop lens that helps fishing, chopping, mining, and alchemy move faster."
  }
];

export const campfireNodes = [
  {
    id: "warm_blanket",
    name: "Warm Blanket",
    title: "Rested XP burns longer",
    theme: "sunrise",
    icon: "heart",
    minLevel: 1,
    max: 8,
    baseCost: 30,
    costScale: 1.5,
    bonus: "restedXp",
    value: 0.012,
    caption: "A soft blanket that turns saved rest into cleaner kill XP."
  },
  {
    id: "ember_bench",
    name: "Ember Bench",
    title: "Training stamina recovers faster",
    theme: "ember",
    icon: "dumbbell",
    minLevel: 4,
    max: 8,
    baseCost: 42,
    costScale: 1.52,
    bonus: "trainingRecovery",
    value: 0.08,
    caption: "A warm bench where tired skill drills come back sooner."
  },
  {
    id: "quiet_coals",
    name: "Quiet Coals",
    title: "Rested pool fills faster",
    theme: "gold",
    icon: "sun",
    minLevel: 8,
    max: 7,
    baseCost: 62,
    costScale: 1.55,
    bonus: "restGain",
    value: 0.08,
    caption: "Low coals that keep house rest ticking even when the town sleeps."
  },
  {
    id: "pack_hook",
    name: "Pack Hook",
    title: "More training stamina capacity",
    theme: "aqua",
    icon: "bag",
    minLevel: 12,
    max: 7,
    baseCost: 82,
    costScale: 1.58,
    bonus: "trainingCap",
    value: 420,
    caption: "A tidy place for training gear that extends rested drill time."
  },
  {
    id: "camp_kettle",
    name: "Camp Kettle",
    title: "Better resting regen",
    theme: "verdant",
    icon: "drop",
    minLevel: 16,
    max: 6,
    baseCost: 112,
    costScale: 1.62,
    bonus: "manaRegen",
    value: 0.18,
    caption: "A bubbling kettle that restores the mind while you are out of combat."
  },
  {
    id: "return_lantern",
    name: "Return Lantern",
    title: "More embers while offline",
    theme: "arcane",
    icon: "moon",
    minLevel: 22,
    max: 6,
    baseCost: 150,
    costScale: 1.66,
    bonus: "emberGain",
    value: 0.08,
    caption: "A lantern that keeps glowing through offline return reports."
  }
];

export const prismNodes = [
  {
    id: "rose_lens",
    name: "Rose Lens",
    title: "Brighter kill XP",
    theme: "rose",
    icon: "spark",
    minLevel: 1,
    max: 9,
    baseCost: 24,
    costScale: 1.48,
    bonus: "xp",
    value: 0.012,
    caption: "A pink glass shard that makes every kill feel a little more celebratory."
  },
  {
    id: "coin_prism",
    name: "Coin Prism",
    title: "Gold glints harder",
    theme: "gold",
    icon: "coin",
    minLevel: 3,
    max: 9,
    baseCost: 32,
    costScale: 1.5,
    bonus: "gold",
    value: 0.012,
    caption: "Splits dull coins into a louder, warmer shine."
  },
  {
    id: "jade_scanner",
    name: "Jade Scanner",
    title: "Loot tables sparkle",
    theme: "verdant",
    icon: "gem",
    minLevel: 6,
    max: 8,
    baseCost: 48,
    costScale: 1.54,
    bonus: "loot",
    value: 0.01,
    caption: "A green sweep that nudges creature drops toward the lucky side."
  },
  {
    id: "crimson_edge",
    name: "Crimson Edge",
    title: "Weapon hits burn brighter",
    theme: "crimson",
    icon: "sword",
    minLevel: 10,
    max: 8,
    baseCost: 70,
    costScale: 1.56,
    bonus: "damage",
    value: 0.01,
    caption: "A hot red bevel for faster early kills and louder streak starts."
  },
  {
    id: "violet_core",
    name: "Violet Core",
    title: "Spell power blooms",
    theme: "arcane",
    icon: "spark",
    minLevel: 14,
    max: 7,
    baseCost: 96,
    costScale: 1.6,
    bonus: "spellPower",
    value: 0.012,
    caption: "A tiny violet reactor for runes, healing, and spell-heavy loops."
  },
  {
    id: "azure_clock",
    name: "Azure Clock",
    title: "Attacks tick faster",
    theme: "aqua",
    icon: "bolt",
    minLevel: 18,
    max: 6,
    baseCost: 132,
    costScale: 1.64,
    bonus: "attackSpeed",
    value: 0.008,
    caption: "A blue timing wheel that shaves small moments from every swing."
  },
  {
    id: "rainbow_capacitor",
    name: "Rainbow Capacitor",
    title: "More prism shards",
    theme: "rainbow",
    icon: "star",
    minLevel: 24,
    max: 6,
    baseCost: 180,
    costScale: 1.68,
    bonus: "shards",
    value: 0.08,
    caption: "A bright little loop that makes the whole prism machine feed itself."
  }
];

export const VOCATION_MAX_RANK = 10;

export const BESTIARY_KILL_TIERS = [
  { id: "observed", label: "Observed", kills: 10, points: 1 },
  { id: "studied", label: "Studied", kills: 50, points: 2 },
  { id: "decoded", label: "Decoded", kills: 150, points: 3 },
  { id: "mastered", label: "Mastered", kills: 500, points: 5 }
];

export const vocations = [
  {
    id: "knight",
    name: "Knight",
    promotedName: "Elite Knight",
    order: "Royal Steel Circle",
    minLevel: 8,
    promotionLevel: 35,
    promotionCost: 12000,
    promotionMarks: 80,
    focus: "Melee, shielding, and carrying capacity.",
    description: "A close-combat vocation with heavy armor, high HP, and steady weapon pressure.",
    bonuses: [
      { key: "hp", label: "Max HP", base: 42, perRank: 12, promoted: 90, format: "flat" },
      { key: "capacity", label: "Capacity", base: 60, perRank: 18, promoted: 120, format: "flat" },
      { key: "armor", label: "Armor", base: 0.06, perRank: 0.012, promoted: 0.08, format: "percent" },
      { key: "damage", label: "Weapon Damage", base: 0.04, perRank: 0.012, promoted: 0.06, format: "percent" }
    ]
  },
  {
    id: "paladin",
    name: "Paladin",
    promotedName: "Royal Paladin",
    order: "Golden Bow Company",
    minLevel: 8,
    promotionLevel: 35,
    promotionCost: 12000,
    promotionMarks: 80,
    focus: "Fast attacks, loot, and efficient hunts.",
    description: "A flexible hunter with quick weapon tempo, better loot flow, and balanced survival.",
    bonuses: [
      { key: "hp", label: "Max HP", base: 26, perRank: 8, promoted: 55, format: "flat" },
      { key: "mana", label: "Max Mana", base: 18, perRank: 7, promoted: 45, format: "flat" },
      { key: "attackSpeed", label: "Attack Cooldown", base: 0.03, perRank: 0.008, promoted: 0.04, format: "percent" },
      { key: "loot", label: "Loot Chance", base: 0.03, perRank: 0.008, promoted: 0.04, format: "percent" }
    ]
  },
  {
    id: "sorcerer",
    name: "Sorcerer",
    promotedName: "Master Sorcerer",
    order: "Edron Fire Circle",
    minLevel: 8,
    promotionLevel: 35,
    promotionCost: 12000,
    promotionMarks: 80,
    focus: "Mana, spells, and rune burst.",
    description: "A volatile magic vocation that turns mana and runes into high damage windows.",
    bonuses: [
      { key: "mana", label: "Max Mana", base: 48, perRank: 16, promoted: 110, format: "flat" },
      { key: "spellPower", label: "Spell Power", base: 0.06, perRank: 0.014, promoted: 0.08, format: "percent" },
      { key: "runePower", label: "Rune Power", base: 0.06, perRank: 0.014, promoted: 0.08, format: "percent" },
      { key: "xp", label: "Kill XP", base: 0.02, perRank: 0.006, promoted: 0.03, format: "percent" }
    ]
  },
  {
    id: "druid",
    name: "Druid",
    promotedName: "Elder Druid",
    order: "Carlin Grove",
    minLevel: 8,
    promotionLevel: 35,
    promotionCost: 12000,
    promotionMarks: 80,
    focus: "Healing, sustain, and resource work.",
    description: "A sustain-heavy magic vocation that stretches supplies and keeps long hunts stable.",
    bonuses: [
      { key: "mana", label: "Max Mana", base: 42, perRank: 14, promoted: 90, format: "flat" },
      { key: "healingPower", label: "Healing Power", base: 0.08, perRank: 0.018, promoted: 0.1, format: "percent" },
      { key: "craftSpeed", label: "Craft Speed", base: 0.03, perRank: 0.008, promoted: 0.04, format: "percent" },
      { key: "armor", label: "Armor", base: 0.025, perRank: 0.006, promoted: 0.03, format: "percent" }
    ]
  }
];

export const rarityTiers = {
  common: { label: "Common", color: "#c9c9c9" },
  uncommon: { label: "Uncommon", color: "#70b85f" },
  rare: { label: "Rare", color: "#5b93d6" },
  epic: { label: "Epic", color: "#b06adf" },
  legendary: { label: "Legendary", color: "#d6a84f" }
};

export const itemRarities = {
  gold: "common",
  ham: "common",
  raw_fish: "common",
  rat_tail: "common",
  worm_scale: "common",
  spider_silk: "common",
  slime_glob: "common",
  orc_tooth: "common",
  bog_moss: "common",
  iron_ore: "common",
  oak_log: "common",
  healing_herb: "common",
  health_potion: "uncommon",
  mana_potion: "uncommon",
  blank_rune: "common",
  hmm_rune: "uncommon",
  fireball_rune: "uncommon",
  intense_healing_rune: "rare",
  paralyze_rune: "rare",
  explosion_rune: "rare",
  sudden_death_rune: "epic",
  bandit_mask: "uncommon",
  minotaur_horn: "uncommon",
  ghoul_dust: "uncommon",
  vampire_fang: "uncommon",
  scarab_shell: "uncommon",
  blessed_cloth: "uncommon",
  cobra_scale: "uncommon",
  ectoplasm: "uncommon",
  yeti_fur: "uncommon",
  dwarven_gear: "uncommon",
  pirate_hook: "uncommon",
  swamp_amber: "uncommon",
  plague_gland: "uncommon",
  bone_splinter: "uncommon",
  grave_silk: "uncommon",
  wooden_shield: "common",
  leather_armor: "common",
  leather_legs: "common",
  old_boots: "common",
  short_sword: "common",
  mace: "uncommon",
  brass_shield: "uncommon",
  soldier_helmet: "uncommon",
  steel_axe: "rare",
  chain_armor: "rare",
  long_sword: "rare",
  signet_ring: "rare",
  tower_shield: "rare",
  plate_armor: "rare",
  dragon_scale: "rare",
  crystal_shard: "rare",
  wyvern_talon: "rare",
  warlock_rune: "rare",
  serpent_crest: "rare",
  frost_core: "rare",
  glacial_shard: "rare",
  aurora_crystal: "rare",
  tempest_charm: "rare",
  black_pearl: "rare",
  tidal_signet: "rare",
  jade_fang: "rare",
  witchdoctor_mask: "rare",
  rotten_totem: "rare",
  moonlit_ash: "rare",
  shadow_gem: "rare",
  royal_helmet: "epic",
  crystal_sword: "epic",
  guardian_boots: "epic",
  dragon_armor: "epic",
  demon_essence: "epic",
  hydra_eye: "epic",
  behemoth_claw: "epic",
  nightmare_ash: "epic",
  titan_plate: "epic",
  storm_feather: "epic",
  leviathan_scale: "epic",
  corsair_blade: "epic",
  plague_mail: "epic",
  miasma_staff: "epic",
  umbral_robe: "epic",
  void_blade: "epic",
  chaos_orb: "legendary",
  obsidian_blade: "legendary",
  phoenix_feather: "legendary",
  celestial_sigil: "legendary",
  skyfire_lance: "legendary",
  abyssal_crown: "legendary",
  viridian_aegis: "legendary",
  serpentbane_knife: "legendary",
  soul_orb: "legendary"
};

export const items = {
  gold: {
    name: "Gold Coin",
    icon: "/assets/items/gold.svg",
    stackable: true,
    value: 1,
    weight: 0
  },
  short_sword: {
    name: "Short Sword",
    icon: "/assets/items/short_sword.svg",
    slot: "weapon",
    attack: 8,
    speed: 1.2,
    value: 18,
    weight: 3
  },
  mace: {
    name: "Iron Mace",
    icon: "/assets/items/mace.svg",
    slot: "weapon",
    attack: 14,
    speed: 1.45,
    value: 58,
    weight: 5
  },
  steel_axe: {
    name: "Steel Axe",
    icon: "/assets/items/steel_axe.svg",
    slot: "weapon",
    attack: 20,
    speed: 1.75,
    value: 128,
    weight: 8
  },
  long_sword: {
    name: "Long Sword",
    icon: "/assets/items/long_sword.svg",
    slot: "weapon",
    attack: 27,
    speed: 1.6,
    value: 260,
    weight: 7
  },
  wooden_shield: {
    name: "Wooden Shield",
    icon: "/assets/items/wooden_shield.svg",
    slot: "shield",
    defense: 6,
    value: 16,
    weight: 4
  },
  brass_shield: {
    name: "Brass Shield",
    icon: "/assets/items/brass_shield.svg",
    slot: "shield",
    defense: 12,
    value: 70,
    weight: 7
  },
  tower_shield: {
    name: "Tower Shield",
    icon: "/assets/items/tower_shield.svg",
    slot: "shield",
    defense: 21,
    value: 360,
    weight: 12
  },
  leather_armor: {
    name: "Leather Armor",
    icon: "/assets/items/leather_armor.svg",
    slot: "body",
    armor: 3,
    value: 24,
    weight: 6
  },
  chain_armor: {
    name: "Chain Armor",
    icon: "/assets/items/chain_armor.svg",
    slot: "body",
    armor: 7,
    value: 92,
    weight: 11
  },
  plate_armor: {
    name: "Plate Armor",
    icon: "/assets/items/plate_armor.svg",
    slot: "body",
    armor: 12,
    value: 320,
    weight: 17
  },
  dragon_armor: {
    name: "Dragon Armor",
    icon: "/assets/items/dragon_armor.svg",
    slot: "body",
    armor: 21,
    hp: 35,
    value: 1500,
    weight: 16
  },
  soldier_helmet: {
    name: "Soldier Helmet",
    icon: "/assets/items/soldier_helmet.svg",
    slot: "head",
    armor: 3,
    value: 48,
    weight: 4
  },
  leather_legs: {
    name: "Leather Legs",
    icon: "/assets/items/leather_legs.svg",
    slot: "legs",
    armor: 2,
    value: 32,
    weight: 5
  },
  old_boots: {
    name: "Old Boots",
    icon: "/assets/items/old_boots.svg",
    slot: "feet",
    armor: 1,
    value: 18,
    weight: 2
  },
  signet_ring: {
    name: "Signet Ring",
    icon: "/assets/items/signet_ring.svg",
    slot: "ring",
    magic: 1,
    value: 120,
    weight: 1
  },
  health_potion: {
    name: "Health Potion",
    icon: "/assets/items/health_potion.svg",
    stackable: true,
    use: "health",
    heal: 70,
    value: 24,
    weight: 1
  },
  mana_potion: {
    name: "Mana Potion",
    icon: "/assets/items/mana_potion.svg",
    stackable: true,
    use: "mana",
    mana: 55,
    value: 28,
    weight: 1
  },
  blank_rune: {
    name: "Blank Rune",
    icon: "/assets/items/blank_rune.svg",
    stackable: true,
    resource: true,
    value: 12,
    weight: 0.2
  },
  hmm_rune: {
    name: "HMM Rune",
    icon: "/assets/items/hmm_rune.svg",
    stackable: true,
    rune: true,
    value: 34,
    weight: 0.2
  },
  fireball_rune: {
    name: "Fireball Rune",
    icon: "/assets/items/fireball_rune.svg",
    stackable: true,
    rune: true,
    value: 56,
    weight: 0.2
  },
  intense_healing_rune: {
    name: "Intense Healing Rune",
    icon: "/assets/items/intense_healing_rune.svg",
    stackable: true,
    rune: true,
    value: 72,
    weight: 0.2
  },
  paralyze_rune: {
    name: "Paralyze Rune",
    icon: "/assets/items/paralyze_rune.svg",
    stackable: true,
    rune: true,
    value: 160,
    weight: 0.2
  },
  explosion_rune: {
    name: "Explosion Rune",
    icon: "/assets/items/explosion_rune.svg",
    stackable: true,
    rune: true,
    value: 190,
    weight: 0.2
  },
  sudden_death_rune: {
    name: "Sudden Death Rune",
    icon: "/assets/items/sudden_death_rune.svg",
    stackable: true,
    rune: true,
    value: 520,
    weight: 0.2
  },
  ham: {
    name: "Ham",
    icon: "/assets/items/ham.svg",
    stackable: true,
    use: "food",
    foodSeconds: 45,
    value: 3,
    weight: 1
  },
  raw_fish: {
    name: "Raw Fish",
    icon: "/assets/items/raw_fish.svg",
    stackable: true,
    use: "food",
    foodSeconds: 28,
    value: 4,
    weight: 1
  },
  iron_ore: {
    name: "Iron Ore",
    icon: "/assets/items/iron_ore.svg",
    stackable: true,
    resource: true,
    value: 7,
    weight: 2
  },
  oak_log: {
    name: "Oak Log",
    icon: "/assets/items/oak_log.svg",
    stackable: true,
    resource: true,
    value: 5,
    weight: 2
  },
  healing_herb: {
    name: "Healing Herb",
    icon: "/assets/items/healing_herb.svg",
    stackable: true,
    resource: true,
    value: 9,
    weight: 1
  },
  rat_tail: {
    name: "Rat Tail",
    icon: "/assets/items/rat_tail.svg",
    stackable: true,
    junk: true,
    value: 2,
    weight: 1
  },
  worm_scale: {
    name: "Worm Scale",
    icon: "/assets/items/worm_scale.svg",
    stackable: true,
    junk: true,
    value: 5,
    weight: 1
  },
  orc_tooth: {
    name: "Orc Tooth",
    icon: "/assets/items/orc_tooth.svg",
    stackable: true,
    junk: true,
    value: 9,
    weight: 1
  },
  minotaur_horn: {
    name: "Minotaur Horn",
    icon: "/assets/items/minotaur_horn.svg",
    stackable: true,
    junk: true,
    value: 18,
    weight: 1
  },
  ghoul_dust: {
    name: "Ghoul Dust",
    icon: "/assets/items/ghoul_dust.svg",
    stackable: true,
    junk: true,
    value: 22,
    weight: 1
  },
  spider_silk: {
    name: "Spider Silk",
    icon: "/assets/items/spider_silk.svg",
    stackable: true,
    junk: true,
    value: 6,
    weight: 1
  },
  slime_glob: {
    name: "Slime Glob",
    icon: "/assets/items/slime_glob.svg",
    stackable: true,
    junk: true,
    value: 8,
    weight: 1
  },
  bandit_mask: {
    name: "Bandit Mask",
    icon: "/assets/items/bandit_mask.svg",
    stackable: true,
    junk: true,
    value: 24,
    weight: 1
  },
  vampire_fang: {
    name: "Vampire Fang",
    icon: "/assets/items/vampire_fang.svg",
    stackable: true,
    junk: true,
    value: 42,
    weight: 1
  },
  dragon_scale: {
    name: "Dragon Scale",
    icon: "/assets/items/dragon_scale.svg",
    stackable: true,
    junk: true,
    value: 90,
    weight: 1
  },
  demon_essence: {
    name: "Demon Essence",
    icon: "/assets/items/demon_essence.svg",
    stackable: true,
    junk: true,
    value: 180,
    weight: 1
  },
  scarab_shell: {
    name: "Scarab Shell",
    icon: "/assets/items/scarab_shell.svg",
    stackable: true,
    junk: true,
    value: 72,
    weight: 1
  },
  blessed_cloth: {
    name: "Blessed Cloth",
    icon: "/assets/items/blessed_cloth.svg",
    stackable: true,
    resource: true,
    value: 95,
    weight: 1
  },
  crystal_shard: {
    name: "Crystal Shard",
    icon: "/assets/items/crystal_shard.svg",
    stackable: true,
    resource: true,
    value: 120,
    weight: 1
  },
  wyvern_talon: {
    name: "Wyvern Talon",
    icon: "/assets/items/wyvern_talon.svg",
    stackable: true,
    junk: true,
    value: 165,
    weight: 1
  },
  hydra_eye: {
    name: "Hydra Eye",
    icon: "/assets/items/hydra_eye.svg",
    stackable: true,
    junk: true,
    value: 230,
    weight: 1
  },
  royal_helmet: {
    name: "Royal Helmet",
    icon: "/assets/items/royal_helmet.svg",
    slot: "head",
    armor: 8,
    hp: 20,
    value: 860,
    weight: 5
  },
  crystal_sword: {
    name: "Crystal Sword",
    icon: "/assets/items/crystal_sword.svg",
    slot: "weapon",
    attack: 36,
    speed: 1.55,
    magic: 2,
    value: 1450,
    weight: 6
  },
  guardian_boots: {
    name: "Guardian Boots",
    icon: "/assets/items/guardian_boots.svg",
    slot: "feet",
    armor: 5,
    hp: 18,
    value: 980,
    weight: 4
  },
  cobra_scale: {
    name: "Cobra Scale",
    icon: "/assets/items/cobra_scale.svg",
    stackable: true,
    junk: true,
    value: 84,
    weight: 1
  },
  ectoplasm: {
    name: "Ectoplasm",
    icon: "/assets/items/ectoplasm.svg",
    stackable: true,
    resource: true,
    value: 105,
    weight: 1
  },
  warlock_rune: {
    name: "Warlock Rune",
    icon: "/assets/items/warlock_rune.svg",
    stackable: true,
    resource: true,
    value: 190,
    weight: 1
  },
  serpent_crest: {
    name: "Serpent Crest",
    icon: "/assets/items/serpent_crest.svg",
    stackable: true,
    junk: true,
    value: 210,
    weight: 1
  },
  behemoth_claw: {
    name: "Behemoth Claw",
    icon: "/assets/items/behemoth_claw.svg",
    stackable: true,
    junk: true,
    value: 260,
    weight: 1
  },
  nightmare_ash: {
    name: "Nightmare Ash",
    icon: "/assets/items/nightmare_ash.svg",
    stackable: true,
    resource: true,
    value: 320,
    weight: 1
  },
  chaos_orb: {
    name: "Chaos Orb",
    icon: "/assets/items/chaos_orb.svg",
    stackable: true,
    resource: true,
    value: 740,
    weight: 1
  },
  obsidian_blade: {
    name: "Obsidian Blade",
    icon: "/assets/items/obsidian_blade.svg",
    slot: "weapon",
    attack: 48,
    speed: 1.7,
    value: 4200,
    weight: 9
  },
  phoenix_feather: {
    name: "Phoenix Feather",
    icon: "/assets/items/phoenix_feather.svg",
    stackable: true,
    resource: true,
    value: 980,
    weight: 1
  },
  yeti_fur: {
    name: "Yeti Fur",
    icon: "/assets/items/yeti_fur.svg",
    stackable: true,
    junk: true,
    value: 135,
    weight: 1
  },
  frost_core: {
    name: "Frost Core",
    icon: "/assets/items/frost_core.svg",
    stackable: true,
    resource: true,
    value: 260,
    weight: 1
  },
  glacial_shard: {
    name: "Glacial Shard",
    icon: "/assets/items/glacial_shard.svg",
    stackable: true,
    resource: true,
    value: 340,
    weight: 1
  },
  dwarven_gear: {
    name: "Dwarven Gear",
    icon: "/assets/items/dwarven_gear.svg",
    stackable: true,
    resource: true,
    value: 180,
    weight: 1
  },
  aurora_crystal: {
    name: "Aurora Crystal",
    icon: "/assets/items/aurora_crystal.svg",
    stackable: true,
    resource: true,
    value: 460,
    weight: 1
  },
  tempest_charm: {
    name: "Tempest Charm",
    icon: "/assets/items/tempest_charm.svg",
    slot: "amulet",
    armor: 4,
    mana: 48,
    value: 1800,
    weight: 1
  },
  titan_plate: {
    name: "Titan Plate",
    icon: "/assets/items/titan_plate.svg",
    slot: "body",
    armor: 36,
    hp: 70,
    value: 5600,
    weight: 14
  },
  storm_feather: {
    name: "Storm Feather",
    icon: "/assets/items/storm_feather.svg",
    stackable: true,
    resource: true,
    value: 620,
    weight: 1
  },
  celestial_sigil: {
    name: "Celestial Sigil",
    icon: "/assets/items/celestial_sigil.svg",
    stackable: true,
    resource: true,
    value: 1300,
    weight: 1
  },
  skyfire_lance: {
    name: "Skyfire Lance",
    icon: "/assets/items/skyfire_lance.svg",
    slot: "weapon",
    attack: 62,
    speed: 1.55,
    value: 8800,
    weight: 10
  },
  pirate_hook: {
    name: "Pirate Hook",
    icon: "/assets/items/pirate_hook.svg",
    stackable: true,
    junk: true,
    value: 155,
    weight: 1
  },
  black_pearl: {
    name: "Black Pearl",
    icon: "/assets/items/black_pearl.svg",
    stackable: true,
    resource: true,
    value: 420,
    weight: 1
  },
  tidal_signet: {
    name: "Tidal Signet",
    icon: "/assets/items/tidal_signet.svg",
    slot: "ring",
    armor: 4,
    hp: 20,
    mana: 35,
    value: 2200,
    weight: 1
  },
  leviathan_scale: {
    name: "Leviathan Scale",
    icon: "/assets/items/leviathan_scale.svg",
    stackable: true,
    resource: true,
    value: 760,
    weight: 1
  },
  corsair_blade: {
    name: "Corsair Blade",
    icon: "/assets/items/corsair_blade.svg",
    slot: "weapon",
    attack: 54,
    speed: 1.42,
    value: 6200,
    weight: 7
  },
  abyssal_crown: {
    name: "Abyssal Crown",
    icon: "/assets/items/abyssal_crown.svg",
    slot: "head",
    armor: 24,
    mana: 90,
    value: 9000,
    weight: 5
  },
  bog_moss: {
    name: "Bog Moss",
    icon: "/assets/items/bog_moss.svg",
    stackable: true,
    value: 34,
    weight: 1
  },
  swamp_amber: {
    name: "Swamp Amber",
    icon: "/assets/items/swamp_amber.svg",
    stackable: true,
    value: 140,
    weight: 1
  },
  plague_gland: {
    name: "Plague Gland",
    icon: "/assets/items/plague_gland.svg",
    stackable: true,
    value: 210,
    weight: 1
  },
  jade_fang: {
    name: "Jade Fang",
    icon: "/assets/items/jade_fang.svg",
    stackable: true,
    value: 520,
    weight: 1
  },
  witchdoctor_mask: {
    name: "Witchdoctor Mask",
    icon: "/assets/items/witchdoctor_mask.svg",
    slot: "head",
    armor: 16,
    mana: 32,
    value: 2400,
    weight: 4
  },
  rotten_totem: {
    name: "Rotten Totem",
    icon: "/assets/items/rotten_totem.svg",
    slot: "amulet",
    armor: 5,
    mana: 44,
    value: 2600,
    weight: 2
  },
  plague_mail: {
    name: "Plague Mail",
    icon: "/assets/items/plague_mail.svg",
    slot: "body",
    armor: 42,
    hp: 95,
    value: 7600,
    weight: 18
  },
  miasma_staff: {
    name: "Miasma Staff",
    icon: "/assets/items/miasma_staff.svg",
    slot: "weapon",
    attack: 58,
    speed: 1.35,
    mana: 70,
    value: 8200,
    weight: 7
  },
  viridian_aegis: {
    name: "Viridian Aegis",
    icon: "/assets/items/viridian_aegis.svg",
    slot: "shield",
    defense: 60,
    hp: 130,
    value: 12000,
    weight: 16
  },
  serpentbane_knife: {
    name: "Serpentbane Knife",
    icon: "/assets/items/serpentbane_knife.svg",
    slot: "weapon",
    attack: 72,
    speed: 1.05,
    value: 14000,
    weight: 5
  },
  bone_splinter: {
    name: "Bone Splinter",
    icon: "/assets/items/bone_splinter.svg",
    stackable: true,
    value: 260,
    weight: 1
  },
  grave_silk: {
    name: "Grave Silk",
    icon: "/assets/items/grave_silk.svg",
    stackable: true,
    value: 320,
    weight: 1
  },
  moonlit_ash: {
    name: "Moonlit Ash",
    icon: "/assets/items/moonlit_ash.svg",
    stackable: true,
    value: 720,
    weight: 1
  },
  shadow_gem: {
    name: "Shadow Gem",
    icon: "/assets/items/shadow_gem.svg",
    stackable: true,
    value: 980,
    weight: 1
  },
  umbral_robe: {
    name: "Umbral Robe",
    icon: "/assets/items/umbral_robe.svg",
    slot: "body",
    armor: 28,
    mana: 130,
    value: 10400,
    weight: 7
  },
  void_blade: {
    name: "Void Blade",
    icon: "/assets/items/void_blade.svg",
    slot: "weapon",
    attack: 78,
    speed: 1.28,
    mana: 32,
    value: 13200,
    weight: 8
  },
  soul_orb: {
    name: "Soul Orb",
    icon: "/assets/items/soul_orb.svg",
    slot: "ring",
    armor: 6,
    hp: 60,
    mana: 120,
    value: 18000,
    weight: 1
  }
};

export const monsters = {
  rat: {
    name: "Rat",
    icon: "/assets/creatures/rat.svg",
    hp: 24,
    attack: 3,
    armor: 0,
    speed: 1.8,
    xp: 8,
    gold: [0, 3],
    loot: [
      ["rat_tail", 0.42, 1, 1],
      ["ham", 0.12, 1, 1]
    ]
  },
  cave_rat: {
    name: "Cave Rat",
    icon: "/assets/creatures/cave_rat.svg",
    hp: 38,
    attack: 5,
    armor: 1,
    speed: 1.8,
    xp: 15,
    gold: [1, 6],
    loot: [
      ["rat_tail", 0.52, 1, 2],
      ["health_potion", 0.04, 1, 1]
    ]
  },
  spider: {
    name: "Venom Spider",
    icon: "/assets/creatures/spider.svg",
    hp: 54,
    attack: 7,
    armor: 1,
    speed: 1.6,
    xp: 28,
    gold: [1, 9],
    loot: [
      ["spider_silk", 0.56, 1, 2],
      ["healing_herb", 0.14, 1, 1],
      ["raw_fish", 0.06, 1, 1]
    ]
  },
  rotworm: {
    name: "Rotworm",
    icon: "/assets/creatures/rotworm.svg",
    hp: 82,
    attack: 9,
    armor: 3,
    speed: 2.1,
    xp: 48,
    gold: [3, 13],
    loot: [
      ["worm_scale", 0.55, 1, 2],
      ["ham", 0.2, 1, 2],
      ["mace", 0.035, 1, 1]
    ]
  },
  poison_slime: {
    name: "Poison Slime",
    icon: "/assets/creatures/slime.svg",
    hp: 96,
    attack: 11,
    armor: 4,
    speed: 2.4,
    xp: 62,
    gold: [4, 18],
    loot: [
      ["slime_glob", 0.62, 1, 3],
      ["healing_herb", 0.2, 1, 1],
      ["mana_potion", 0.045, 1, 1]
    ]
  },
  orc: {
    name: "Orc Raider",
    icon: "/assets/creatures/orc.svg",
    hp: 118,
    attack: 13,
    armor: 5,
    speed: 2,
    xp: 84,
    gold: [8, 24],
    loot: [
      ["orc_tooth", 0.62, 1, 2],
      ["brass_shield", 0.045, 1, 1],
      ["mana_potion", 0.08, 1, 1]
    ]
  },
  bandit: {
    name: "Road Bandit",
    icon: "/assets/creatures/bandit.svg",
    hp: 148,
    attack: 17,
    armor: 6,
    speed: 1.9,
    xp: 112,
    gold: [16, 46],
    loot: [
      ["bandit_mask", 0.45, 1, 1],
      ["long_sword", 0.025, 1, 1],
      ["health_potion", 0.1, 1, 1]
    ]
  },
  minotaur: {
    name: "Minotaur Guard",
    icon: "/assets/creatures/minotaur.svg",
    hp: 172,
    attack: 18,
    armor: 8,
    speed: 2.3,
    xp: 135,
    gold: [13, 36],
    loot: [
      ["minotaur_horn", 0.48, 1, 2],
      ["chain_armor", 0.035, 1, 1],
      ["soldier_helmet", 0.035, 1, 1]
    ]
  },
  ghoul: {
    name: "Crypt Ghoul",
    icon: "/assets/creatures/ghoul.svg",
    hp: 225,
    attack: 24,
    armor: 7,
    speed: 1.7,
    xp: 210,
    gold: [19, 52],
    loot: [
      ["ghoul_dust", 0.58, 1, 3],
      ["signet_ring", 0.025, 1, 1],
      ["steel_axe", 0.025, 1, 1]
    ]
  },
  vampire: {
    name: "Vampire Noble",
    icon: "/assets/creatures/vampire.svg",
    hp: 310,
    attack: 30,
    armor: 10,
    speed: 1.6,
    xp: 325,
    gold: [30, 82],
    loot: [
      ["vampire_fang", 0.54, 1, 2],
      ["signet_ring", 0.04, 1, 1],
      ["tower_shield", 0.018, 1, 1]
    ]
  },
  cyclops: {
    name: "Cyclops",
    icon: "/assets/creatures/cyclops.svg",
    hp: 340,
    attack: 34,
    armor: 12,
    speed: 2.6,
    xp: 360,
    gold: [31, 86],
    loot: [
      ["steel_axe", 0.045, 1, 1],
      ["health_potion", 0.18, 1, 2],
      ["mana_potion", 0.12, 1, 1]
    ]
  },
  dragon_hatchling: {
    name: "Dragon Hatchling",
    icon: "/assets/creatures/dragon.svg",
    hp: 440,
    attack: 44,
    armor: 17,
    speed: 2.4,
    xp: 560,
    gold: [52, 140],
    loot: [
      ["dragon_scale", 0.74, 1, 2],
      ["plate_armor", 0.026, 1, 1],
      ["long_sword", 0.032, 1, 1]
    ]
  },
  dragon: {
    name: "Red Dragon",
    icon: "/assets/creatures/dragon.svg",
    hp: 820,
    attack: 72,
    armor: 26,
    speed: 2.7,
    xp: 1240,
    gold: [110, 280],
    loot: [
      ["dragon_scale", 0.9, 2, 5],
      ["dragon_armor", 0.018, 1, 1],
      ["tower_shield", 0.024, 1, 1]
    ]
  },
  demon: {
    name: "Infernal Demon",
    icon: "/assets/creatures/demon.svg",
    hp: 1580,
    attack: 122,
    armor: 38,
    speed: 2.2,
    xp: 3600,
    gold: [240, 620],
    loot: [
      ["demon_essence", 0.82, 1, 3],
      ["dragon_armor", 0.026, 1, 1],
      ["mana_potion", 0.22, 1, 3]
    ]
  },
  ancient_scarab: {
    name: "Ancient Scarab",
    icon: "/assets/creatures/scarab.svg",
    hp: 390,
    attack: 38,
    armor: 18,
    speed: 1.9,
    xp: 440,
    gold: [42, 96],
    loot: [
      ["scarab_shell", 0.72, 1, 3],
      ["crystal_shard", 0.08, 1, 1],
      ["royal_helmet", 0.012, 1, 1]
    ]
  },
  necromancer: {
    name: "Necromancer",
    icon: "/assets/creatures/necromancer.svg",
    hp: 620,
    attack: 64,
    armor: 16,
    speed: 1.5,
    xp: 880,
    gold: [74, 168],
    loot: [
      ["blessed_cloth", 0.5, 1, 2],
      ["ghoul_dust", 0.64, 1, 3],
      ["signet_ring", 0.035, 1, 1],
      ["mana_potion", 0.18, 1, 2]
    ]
  },
  royal_guard: {
    name: "Royal Guard",
    icon: "/assets/creatures/royal_guard.svg",
    hp: 760,
    attack: 68,
    armor: 24,
    speed: 1.8,
    xp: 1050,
    gold: [96, 220],
    loot: [
      ["royal_helmet", 0.03, 1, 1],
      ["plate_armor", 0.05, 1, 1],
      ["crystal_shard", 0.16, 1, 2]
    ]
  },
  wyvern: {
    name: "Frost Wyvern",
    icon: "/assets/creatures/wyvern.svg",
    hp: 1100,
    attack: 92,
    armor: 30,
    speed: 2.3,
    xp: 1800,
    gold: [160, 360],
    loot: [
      ["wyvern_talon", 0.68, 1, 3],
      ["dragon_scale", 0.42, 1, 2],
      ["crystal_shard", 0.18, 1, 2],
      ["crystal_sword", 0.012, 1, 1]
    ]
  },
  hydra: {
    name: "Temple Hydra",
    icon: "/assets/creatures/hydra.svg",
    hp: 1450,
    attack: 108,
    armor: 34,
    speed: 2.1,
    xp: 2600,
    gold: [210, 480],
    loot: [
      ["hydra_eye", 0.72, 1, 2],
      ["dragon_scale", 0.58, 1, 3],
      ["guardian_boots", 0.018, 1, 1],
      ["demon_essence", 0.14, 1, 2]
    ]
  },
  cobra: {
    name: "Cobra Sentinel",
    icon: "/assets/creatures/cobra.svg",
    hp: 520,
    attack: 48,
    armor: 18,
    speed: 1.55,
    xp: 640,
    gold: [58, 130],
    loot: [
      ["cobra_scale", 0.74, 1, 3],
      ["health_potion", 0.16, 1, 2],
      ["crystal_shard", 0.07, 1, 1]
    ]
  },
  sand_stalker: {
    name: "Sand Stalker",
    icon: "/assets/creatures/sand_stalker.svg",
    hp: 690,
    attack: 62,
    armor: 21,
    speed: 1.7,
    xp: 920,
    gold: [82, 190],
    loot: [
      ["scarab_shell", 0.5, 1, 3],
      ["cobra_scale", 0.46, 1, 2],
      ["royal_helmet", 0.018, 1, 1]
    ]
  },
  warlock: {
    name: "Warlock",
    icon: "/assets/creatures/warlock.svg",
    hp: 980,
    attack: 96,
    armor: 22,
    speed: 1.45,
    xp: 1720,
    gold: [170, 420],
    loot: [
      ["warlock_rune", 0.62, 1, 2],
      ["mana_potion", 0.28, 1, 3],
      ["crystal_sword", 0.018, 1, 1],
      ["chaos_orb", 0.006, 1, 1]
    ]
  },
  serpent: {
    name: "Emerald Serpent",
    icon: "/assets/creatures/serpent.svg",
    hp: 1240,
    attack: 102,
    armor: 32,
    speed: 1.9,
    xp: 2350,
    gold: [210, 510],
    loot: [
      ["serpent_crest", 0.66, 1, 2],
      ["cobra_scale", 0.52, 2, 4],
      ["guardian_boots", 0.014, 1, 1],
      ["phoenix_feather", 0.004, 1, 1]
    ]
  },
  lich: {
    name: "Lich Scholar",
    icon: "/assets/creatures/lich.svg",
    hp: 1320,
    attack: 116,
    armor: 28,
    speed: 1.55,
    xp: 2850,
    gold: [230, 560],
    loot: [
      ["ectoplasm", 0.74, 1, 3],
      ["warlock_rune", 0.36, 1, 2],
      ["demon_essence", 0.24, 1, 2],
      ["chaos_orb", 0.008, 1, 1]
    ]
  },
  behemoth: {
    name: "Behemoth",
    icon: "/assets/creatures/behemoth.svg",
    hp: 2200,
    attack: 150,
    armor: 48,
    speed: 2.6,
    xp: 5200,
    gold: [420, 940],
    loot: [
      ["behemoth_claw", 0.76, 1, 3],
      ["tower_shield", 0.06, 1, 1],
      ["obsidian_blade", 0.01, 1, 1],
      ["chaos_orb", 0.01, 1, 1]
    ]
  },
  nightmare: {
    name: "Nightmare",
    icon: "/assets/creatures/nightmare.svg",
    hp: 2500,
    attack: 174,
    armor: 42,
    speed: 1.85,
    xp: 6400,
    gold: [500, 1200],
    loot: [
      ["nightmare_ash", 0.84, 1, 3],
      ["demon_essence", 0.34, 1, 3],
      ["obsidian_blade", 0.014, 1, 1],
      ["phoenix_feather", 0.006, 1, 1]
    ]
  },
  phoenix: {
    name: "Ash Phoenix",
    icon: "/assets/creatures/phoenix.svg",
    hp: 3200,
    attack: 188,
    armor: 44,
    speed: 1.7,
    xp: 8200,
    gold: [720, 1500],
    loot: [
      ["phoenix_feather", 0.42, 1, 2],
      ["chaos_orb", 0.045, 1, 1],
      ["crystal_shard", 0.5, 2, 5],
      ["obsidian_blade", 0.012, 1, 1]
    ]
  },
  frost_wolf: {
    name: "Frost Wolf",
    icon: "/assets/creatures/frost_wolf.svg",
    hp: 420,
    attack: 39,
    armor: 13,
    speed: 1.6,
    xp: 500,
    gold: [46, 110],
    loot: [
      ["yeti_fur", 0.34, 1, 2],
      ["frost_core", 0.12, 1, 1],
      ["ham", 0.1, 1, 2]
    ]
  },
  ice_witch: {
    name: "Ice Witch",
    icon: "/assets/creatures/ice_witch.svg",
    hp: 520,
    attack: 52,
    armor: 14,
    speed: 1.45,
    xp: 720,
    gold: [64, 145],
    loot: [
      ["glacial_shard", 0.28, 1, 2],
      ["frost_core", 0.18, 1, 1],
      ["mana_potion", 0.16, 1, 2]
    ]
  },
  yeti: {
    name: "Yeti",
    icon: "/assets/creatures/yeti.svg",
    hp: 860,
    attack: 76,
    armor: 28,
    speed: 2.4,
    xp: 1420,
    gold: [130, 310],
    loot: [
      ["yeti_fur", 0.86, 1, 3],
      ["frost_core", 0.34, 1, 2],
      ["glacial_shard", 0.16, 1, 2],
      ["guardian_boots", 0.01, 1, 1]
    ]
  },
  dwarven_machinist: {
    name: "Dwarven Machinist",
    icon: "/assets/creatures/dwarven_machinist.svg",
    hp: 1180,
    attack: 104,
    armor: 38,
    speed: 2.2,
    xp: 2100,
    gold: [180, 430],
    loot: [
      ["dwarven_gear", 0.72, 1, 3],
      ["iron_ore", 0.5, 2, 6],
      ["tower_shield", 0.026, 1, 1],
      ["aurora_crystal", 0.08, 1, 1]
    ]
  },
  crystal_golem: {
    name: "Crystal Golem",
    icon: "/assets/creatures/crystal_golem.svg",
    hp: 1700,
    attack: 128,
    armor: 58,
    speed: 2.8,
    xp: 3600,
    gold: [310, 680],
    loot: [
      ["aurora_crystal", 0.48, 1, 2],
      ["glacial_shard", 0.34, 1, 3],
      ["crystal_sword", 0.012, 1, 1],
      ["titan_plate", 0.006, 1, 1]
    ]
  },
  stormcaller: {
    name: "Stormcaller",
    icon: "/assets/creatures/stormcaller.svg",
    hp: 1540,
    attack: 138,
    armor: 34,
    speed: 1.5,
    xp: 3350,
    gold: [300, 720],
    loot: [
      ["storm_feather", 0.38, 1, 2],
      ["warlock_rune", 0.32, 1, 2],
      ["tempest_charm", 0.01, 1, 1],
      ["chaos_orb", 0.006, 1, 1]
    ]
  },
  tempest_knight: {
    name: "Tempest Knight",
    icon: "/assets/creatures/tempest_knight.svg",
    hp: 1960,
    attack: 156,
    armor: 46,
    speed: 1.85,
    xp: 4800,
    gold: [390, 860],
    loot: [
      ["tempest_charm", 0.026, 1, 1],
      ["dwarven_gear", 0.52, 2, 4],
      ["titan_plate", 0.012, 1, 1],
      ["obsidian_blade", 0.006, 1, 1]
    ]
  },
  sky_guardian: {
    name: "Sky Guardian",
    icon: "/assets/creatures/sky_guardian.svg",
    hp: 2600,
    attack: 182,
    armor: 56,
    speed: 2,
    xp: 7200,
    gold: [600, 1320],
    loot: [
      ["storm_feather", 0.58, 1, 3],
      ["aurora_crystal", 0.42, 1, 3],
      ["titan_plate", 0.02, 1, 1],
      ["celestial_sigil", 0.004, 1, 1]
    ]
  },
  astral_seer: {
    name: "Astral Seer",
    icon: "/assets/creatures/astral_seer.svg",
    hp: 3100,
    attack: 238,
    armor: 40,
    speed: 1.45,
    xp: 9600,
    gold: [760, 1650],
    loot: [
      ["celestial_sigil", 0.035, 1, 1],
      ["warlock_rune", 0.72, 2, 5],
      ["chaos_orb", 0.045, 1, 1],
      ["skyfire_lance", 0.004, 1, 1]
    ]
  },
  celestial_drake: {
    name: "Celestial Drake",
    icon: "/assets/creatures/celestial_drake.svg",
    hp: 3600,
    attack: 216,
    armor: 64,
    speed: 1.75,
    xp: 10800,
    gold: [920, 1900],
    loot: [
      ["celestial_sigil", 0.055, 1, 1],
      ["phoenix_feather", 0.28, 1, 2],
      ["skyfire_lance", 0.006, 1, 1],
      ["chaos_orb", 0.035, 1, 1]
    ]
  },
  pirate_cutthroat: {
    name: "Pirate Cutthroat",
    icon: "/assets/creatures/pirate_cutthroat.svg",
    hp: 720,
    attack: 66,
    armor: 20,
    speed: 1.7,
    xp: 960,
    gold: [90, 210],
    loot: [
      ["pirate_hook", 0.68, 1, 2],
      ["long_sword", 0.022, 1, 1],
      ["health_potion", 0.12, 1, 2]
    ]
  },
  corsair_marksman: {
    name: "Corsair Marksman",
    icon: "/assets/creatures/corsair_marksman.svg",
    hp: 900,
    attack: 84,
    armor: 22,
    speed: 1.55,
    xp: 1320,
    gold: [130, 280],
    loot: [
      ["pirate_hook", 0.5, 1, 2],
      ["black_pearl", 0.08, 1, 1],
      ["mana_potion", 0.16, 1, 2]
    ]
  },
  sea_witch: {
    name: "Sea Witch",
    icon: "/assets/creatures/sea_witch.svg",
    hp: 1320,
    attack: 126,
    armor: 28,
    speed: 1.45,
    xp: 2700,
    gold: [230, 520],
    loot: [
      ["black_pearl", 0.22, 1, 2],
      ["glacial_shard", 0.18, 1, 2],
      ["tidal_signet", 0.012, 1, 1],
      ["mana_potion", 0.25, 1, 3]
    ]
  },
  drowned_guardian: {
    name: "Drowned Guardian",
    icon: "/assets/creatures/drowned_guardian.svg",
    hp: 1880,
    attack: 148,
    armor: 56,
    speed: 2.4,
    xp: 4200,
    gold: [370, 820],
    loot: [
      ["black_pearl", 0.28, 1, 2],
      ["leviathan_scale", 0.14, 1, 1],
      ["hydra_eye", 0.1, 1, 1],
      ["tower_shield", 0.035, 1, 1]
    ]
  },
  leviathan_spawn: {
    name: "Leviathan Spawn",
    icon: "/assets/creatures/leviathan_spawn.svg",
    hp: 3300,
    attack: 230,
    armor: 70,
    speed: 2.3,
    xp: 9800,
    gold: [880, 1850],
    loot: [
      ["leviathan_scale", 0.52, 1, 3],
      ["tidal_signet", 0.025, 1, 1],
      ["corsair_blade", 0.008, 1, 1],
      ["celestial_sigil", 0.006, 1, 1]
    ]
  },
  bog_troll: {
    name: "Bog Troll",
    icon: "/assets/creatures/bog_troll.svg",
    hp: 2800,
    attack: 190,
    armor: 62,
    speed: 2.4,
    xp: 7800,
    gold: [620, 1380],
    loot: [
      ["bog_moss", 0.86, 2, 6],
      ["plague_gland", 0.18, 1, 1],
      ["tower_shield", 0.025, 1, 1]
    ]
  },
  mire_witch: {
    name: "Mire Witch",
    icon: "/assets/creatures/mire_witch.svg",
    hp: 2400,
    attack: 220,
    armor: 36,
    speed: 1.42,
    xp: 8200,
    gold: [680, 1460],
    loot: [
      ["swamp_amber", 0.42, 1, 2],
      ["plague_gland", 0.34, 1, 2],
      ["rotten_totem", 0.014, 1, 1],
      ["mana_potion", 0.24, 2, 5]
    ]
  },
  spore_hulk: {
    name: "Spore Hulk",
    icon: "/assets/creatures/spore_hulk.svg",
    hp: 4200,
    attack: 250,
    armor: 72,
    speed: 2.7,
    xp: 12600,
    gold: [940, 2050],
    loot: [
      ["bog_moss", 0.9, 4, 10],
      ["plague_gland", 0.46, 1, 3],
      ["swamp_amber", 0.18, 1, 2],
      ["plague_mail", 0.006, 1, 1]
    ]
  },
  plague_alchemist: {
    name: "Plague Alchemist",
    icon: "/assets/creatures/plague_alchemist.svg",
    hp: 3600,
    attack: 278,
    armor: 44,
    speed: 1.5,
    xp: 14400,
    gold: [1080, 2380],
    loot: [
      ["plague_gland", 0.64, 2, 4],
      ["swamp_amber", 0.32, 1, 3],
      ["miasma_staff", 0.006, 1, 1],
      ["chaos_orb", 0.03, 1, 1]
    ]
  },
  jade_serpent: {
    name: "Jade Serpent",
    icon: "/assets/creatures/jade_serpent.svg",
    hp: 3900,
    attack: 260,
    armor: 58,
    speed: 1.65,
    xp: 15200,
    gold: [1180, 2600],
    loot: [
      ["jade_fang", 0.55, 1, 2],
      ["cobra_scale", 0.7, 2, 5],
      ["rotten_totem", 0.018, 1, 1],
      ["serpentbane_knife", 0.003, 1, 1]
    ]
  },
  viridian_drake: {
    name: "Viridian Drake",
    icon: "/assets/creatures/viridian_drake.svg",
    hp: 5200,
    attack: 325,
    armor: 80,
    speed: 1.85,
    xp: 23000,
    gold: [1620, 3600],
    loot: [
      ["jade_fang", 0.7, 1, 3],
      ["dragon_scale", 0.8, 3, 7],
      ["viridian_aegis", 0.004, 1, 1],
      ["celestial_sigil", 0.028, 1, 1]
    ]
  },
  elder_root: {
    name: "Elder Root",
    icon: "/assets/creatures/elder_root.svg",
    hp: 6800,
    attack: 360,
    armor: 110,
    speed: 3.1,
    xp: 30000,
    gold: [2200, 4800],
    loot: [
      ["bog_moss", 1, 5, 12],
      ["swamp_amber", 0.6, 2, 5],
      ["plague_mail", 0.012, 1, 1],
      ["viridian_aegis", 0.006, 1, 1]
    ]
  },
  grave_cultist: {
    name: "Grave Cultist",
    icon: "/assets/creatures/grave_cultist.svg",
    hp: 5600,
    attack: 340,
    armor: 74,
    speed: 1.55,
    xp: 26000,
    gold: [1900, 4200],
    loot: [
      ["grave_silk", 0.72, 1, 3],
      ["moonlit_ash", 0.24, 1, 2],
      ["rotten_totem", 0.025, 1, 1],
      ["umbral_robe", 0.006, 1, 1]
    ]
  },
  bone_knight: {
    name: "Bone Knight",
    icon: "/assets/creatures/bone_knight.svg",
    hp: 7200,
    attack: 390,
    armor: 118,
    speed: 2.35,
    xp: 34000,
    gold: [2400, 5200],
    loot: [
      ["bone_splinter", 0.9, 3, 8],
      ["moonlit_ash", 0.34, 1, 2],
      ["plague_mail", 0.01, 1, 1],
      ["void_blade", 0.004, 1, 1]
    ]
  },
  banshee_weaver: {
    name: "Banshee Weaver",
    icon: "/assets/creatures/banshee_weaver.svg",
    hp: 6100,
    attack: 430,
    armor: 58,
    speed: 1.35,
    xp: 38000,
    gold: [2600, 5600],
    loot: [
      ["grave_silk", 0.8, 2, 5],
      ["shadow_gem", 0.12, 1, 1],
      ["umbral_robe", 0.012, 1, 1],
      ["soul_orb", 0.003, 1, 1]
    ]
  },
  shadow_assassin: {
    name: "Shadow Assassin",
    icon: "/assets/creatures/shadow_assassin.svg",
    hp: 6400,
    attack: 470,
    armor: 66,
    speed: 1.18,
    xp: 42000,
    gold: [3000, 6400],
    loot: [
      ["shadow_gem", 0.18, 1, 2],
      ["moonlit_ash", 0.52, 1, 3],
      ["void_blade", 0.012, 1, 1],
      ["serpentbane_knife", 0.01, 1, 1]
    ]
  },
  void_walker: {
    name: "Void Walker",
    icon: "/assets/creatures/void_walker.svg",
    hp: 9200,
    attack: 560,
    armor: 96,
    speed: 1.75,
    xp: 62000,
    gold: [4200, 8800],
    loot: [
      ["shadow_gem", 0.42, 1, 3],
      ["soul_orb", 0.008, 1, 1],
      ["void_blade", 0.018, 1, 1],
      ["chaos_orb", 0.05, 1, 2]
    ]
  }
};

export const areas = [
  {
    id: "rat_cellars",
    name: "Rat Cellars",
    minLevel: 1,
    risk: "Safe",
    monsters: ["rat", "cave_rat"]
  },
  {
    id: "worm_tunnels",
    name: "Worm Tunnels",
    minLevel: 3,
    risk: "Low",
    monsters: ["cave_rat", "rotworm"]
  },
  {
    id: "spider_grove",
    name: "Spider Grove",
    minLevel: 4,
    risk: "Low",
    monsters: ["spider", "rotworm"]
  },
  {
    id: "slime_marsh",
    name: "Slime Marsh",
    minLevel: 5,
    risk: "Medium",
    monsters: ["rotworm", "poison_slime"]
  },
  {
    id: "orc_wood",
    name: "Orc Wood",
    minLevel: 6,
    risk: "Medium",
    monsters: ["rotworm", "orc"]
  },
  {
    id: "minotaur_vault",
    name: "Minotaur Vault",
    minLevel: 9,
    risk: "Hard",
    monsters: ["orc", "minotaur"]
  },
  {
    id: "bandit_keep",
    name: "Bandit Keep",
    minLevel: 11,
    risk: "Hard",
    monsters: ["orc", "bandit"]
  },
  {
    id: "old_crypt",
    name: "Old Crypt",
    minLevel: 13,
    risk: "Deadly",
    monsters: ["minotaur", "ghoul"]
  },
  {
    id: "stone_giant_pass",
    name: "Stone Giant Pass",
    minLevel: 17,
    risk: "Brutal",
    monsters: ["ghoul", "cyclops"]
  },
  {
    id: "frost_hollow",
    name: "Frost Hollow",
    minLevel: 18,
    risk: "Frozen",
    monsters: ["frost_wolf", "ice_witch", "wyvern"]
  },
  {
    id: "vampire_catacombs",
    name: "Vampire Catacombs",
    minLevel: 20,
    risk: "Brutal",
    monsters: ["ghoul", "vampire"]
  },
  {
    id: "scarab_tomb",
    name: "Scarab Tomb",
    minLevel: 23,
    risk: "Buried",
    monsters: ["ancient_scarab", "cobra", "necromancer"]
  },
  {
    id: "cobra_bastion",
    name: "Cobra Bastion",
    minLevel: 25,
    risk: "Venomous",
    monsters: ["cobra", "sand_stalker", "ancient_scarab"]
  },
  {
    id: "dragon_lair",
    name: "Dragon Lair",
    minLevel: 26,
    risk: "Extreme",
    monsters: ["dragon_hatchling", "dragon"]
  },
  {
    id: "yeti_caves",
    name: "Yeti Caves",
    minLevel: 29,
    risk: "Brutal",
    monsters: ["yeti", "frost_wolf", "wyvern"]
  },
  {
    id: "royal_barracks",
    name: "Royal Barracks",
    minLevel: 31,
    risk: "Extreme",
    monsters: ["royal_guard", "cyclops", "dragon_hatchling"]
  },
  {
    id: "corsair_cove",
    name: "Corsair Cove",
    minLevel: 33,
    risk: "Outlaw",
    monsters: ["pirate_cutthroat", "corsair_marksman", "bandit"]
  },
  {
    id: "wyvern_peaks",
    name: "Wyvern Peaks",
    minLevel: 34,
    risk: "Frozen",
    monsters: ["wyvern", "dragon_hatchling"]
  },
  {
    id: "magus_tower",
    name: "Magus Tower",
    minLevel: 35,
    risk: "Arcane",
    monsters: ["warlock", "necromancer", "royal_guard"]
  },
  {
    id: "inferno_gate",
    name: "Inferno Gate",
    minLevel: 38,
    risk: "Infernal",
    monsters: ["dragon", "demon"]
  },
  {
    id: "deep_forge",
    name: "Deep Forge",
    minLevel: 40,
    risk: "Mechanized",
    monsters: ["dwarven_machinist", "crystal_golem", "royal_guard"]
  },
  {
    id: "serpent_garden",
    name: "Serpent Garden",
    minLevel: 42,
    risk: "Ancient",
    monsters: ["serpent", "hydra", "cobra"]
  },
  {
    id: "temple_marsh",
    name: "Temple Marsh",
    minLevel: 46,
    risk: "Ancient",
    monsters: ["hydra", "necromancer", "demon"]
  },
  {
    id: "drowned_temple",
    name: "Drowned Temple",
    minLevel: 50,
    risk: "Sunken",
    monsters: ["sea_witch", "drowned_guardian", "hydra"]
  },
  {
    id: "behemoth_den",
    name: "Behemoth Den",
    minLevel: 52,
    risk: "Crushing",
    monsters: ["behemoth", "warlock", "serpent"]
  },
  {
    id: "storm_cliffs",
    name: "Storm Cliffs",
    minLevel: 55,
    risk: "Storm",
    monsters: ["stormcaller", "tempest_knight", "wyvern"]
  },
  {
    id: "nightmare_rift",
    name: "Nightmare Rift",
    minLevel: 58,
    risk: "Nightmare",
    monsters: ["nightmare", "lich", "demon"]
  },
  {
    id: "astral_archive",
    name: "Astral Archive",
    minLevel: 62,
    risk: "Arcane",
    monsters: ["astral_seer", "lich", "warlock"]
  },
  {
    id: "ash_spire",
    name: "Ash Spire",
    minLevel: 64,
    risk: "Mythic",
    monsters: ["phoenix", "nightmare", "behemoth"]
  },
  {
    id: "abyssal_reef",
    name: "Abyssal Reef",
    minLevel: 68,
    risk: "Abyssal",
    monsters: ["leviathan_spawn", "sea_witch", "celestial_drake"]
  },
  {
    id: "celestial_peak",
    name: "Celestial Peak",
    minLevel: 72,
    risk: "Mythic",
    monsters: ["sky_guardian", "celestial_drake", "phoenix"]
  },
  {
    id: "mirefen_bog",
    name: "Mirefen Bog",
    minLevel: 74,
    risk: "Plagued",
    monsters: ["bog_troll", "mire_witch", "spore_hulk"]
  },
  {
    id: "plague_laboratory",
    name: "Plague Laboratory",
    minLevel: 80,
    risk: "Toxic",
    monsters: ["mire_witch", "plague_alchemist", "spore_hulk"]
  },
  {
    id: "jade_coil",
    name: "Jade Coil",
    minLevel: 84,
    risk: "Venomous",
    monsters: ["jade_serpent", "viridian_drake", "serpent"]
  },
  {
    id: "elderroot_grove",
    name: "Elderroot Grove",
    minLevel: 90,
    risk: "Primeval",
    monsters: ["elder_root", "viridian_drake", "plague_alchemist"]
  },
  {
    id: "shadow_monastery",
    name: "Shadow Monastery",
    minLevel: 94,
    risk: "Haunted",
    monsters: ["grave_cultist", "bone_knight", "banshee_weaver"]
  },
  {
    id: "void_catacombs",
    name: "Void Catacombs",
    minLevel: 98,
    risk: "Void",
    monsters: ["shadow_assassin", "void_walker", "banshee_weaver"]
  }
];

export const activities = {
  fishing: {
    name: "Fishing",
    skill: "fishing",
    seconds: 4,
    xp: 8,
    reward: ["raw_fish", 1, 2]
  },
  woodcutting: {
    name: "Woodcutting",
    skill: "woodcutting",
    seconds: 5,
    xp: 10,
    reward: ["oak_log", 1, 2]
  },
  mining: {
    name: "Mining",
    skill: "mining",
    seconds: 6,
    xp: 12,
    reward: ["iron_ore", 1, 2]
  },
  herbalism: {
    name: "Herbalism",
    skill: "alchemy",
    seconds: 6,
    xp: 10,
    reward: ["healing_herb", 1, 2]
  },
  alchemy: {
    name: "Alchemy",
    skill: "alchemy",
    seconds: 8,
    xp: 18,
    input: ["healing_herb", 2],
    reward: ["health_potion", 1, 1]
  }
};

export const taskTemplates = [
  {
    id: "rat_cleanup",
    name: "Cellar Cleanup",
    targetIds: ["rat", "cave_rat"],
    target: 25,
    minLevel: 1,
    rewards: { xp: 90, gold: 45, item: ["health_potion", 2] }
  },
  {
    id: "silk_order",
    name: "Silk Order",
    targetIds: ["spider"],
    target: 18,
    minLevel: 4,
    rewards: { xp: 170, gold: 80, item: ["mana_potion", 1] }
  },
  {
    id: "worm_culler",
    name: "Worm Culler",
    targetIds: ["rotworm", "poison_slime"],
    target: 24,
    minLevel: 5,
    rewards: { xp: 260, gold: 140, item: ["mace", 1] }
  },
  {
    id: "keep_contract",
    name: "Keep Contract",
    targetIds: ["orc", "bandit"],
    target: 30,
    minLevel: 11,
    rewards: { xp: 620, gold: 360, item: ["long_sword", 1] }
  },
  {
    id: "crypt_patrol",
    name: "Crypt Patrol",
    targetIds: ["ghoul", "vampire"],
    target: 26,
    minLevel: 18,
    rewards: { xp: 1200, gold: 720, item: ["tower_shield", 1] }
  },
  {
    id: "dragon_watch",
    name: "Dragon Watch",
    targetIds: ["dragon_hatchling", "dragon"],
    target: 16,
    minLevel: 26,
    rewards: { xp: 3000, gold: 1800, item: ["dragon_armor", 1] }
  },
  {
    id: "scarab_seal",
    name: "Scarab Seal",
    targetIds: ["ancient_scarab", "cobra", "necromancer"],
    target: 20,
    minLevel: 23,
    rewards: { xp: 3600, gold: 2100, item: ["royal_helmet", 1] }
  },
  {
    id: "wyvern_hunt",
    name: "Wyvern Hunt",
    targetIds: ["wyvern", "royal_guard"],
    target: 18,
    minLevel: 34,
    rewards: { xp: 5200, gold: 3200, item: ["crystal_shard", 8] }
  },
  {
    id: "inferno_oath",
    name: "Inferno Oath",
    targetIds: ["demon"],
    target: 6,
    minLevel: 38,
    rewards: { xp: 7000, gold: 4200, item: ["dragon_armor", 1] }
  },
  {
    id: "hydra_vigil",
    name: "Hydra Vigil",
    targetIds: ["hydra", "necromancer"],
    target: 14,
    minLevel: 46,
    rewards: { xp: 9800, gold: 6200, item: ["guardian_boots", 1] }
  },
  {
    id: "arcane_sweep",
    name: "Arcane Sweep",
    targetIds: ["warlock", "lich"],
    target: 16,
    minLevel: 36,
    rewards: { xp: 7600, gold: 5200, item: ["warlock_rune", 4] }
  },
  {
    id: "serpent_ward",
    name: "Serpent Ward",
    targetIds: ["serpent", "cobra", "hydra"],
    target: 18,
    minLevel: 42,
    rewards: { xp: 10800, gold: 7200, item: ["serpent_crest", 3] }
  },
  {
    id: "frost_tithe",
    name: "Frost Tithe",
    targetIds: ["frost_wolf", "ice_witch", "yeti"],
    target: 22,
    minLevel: 22,
    rewards: { xp: 5600, gold: 3400, item: ["frost_core", 3] }
  },
  {
    id: "forge_quota",
    name: "Forge Quota",
    targetIds: ["dwarven_machinist", "crystal_golem"],
    target: 16,
    minLevel: 40,
    rewards: { xp: 11200, gold: 7600, item: ["aurora_crystal", 4] }
  },
  {
    id: "storm_watch",
    name: "Storm Watch",
    targetIds: ["stormcaller", "tempest_knight"],
    target: 14,
    minLevel: 55,
    rewards: { xp: 17500, gold: 11600, item: ["storm_feather", 4] }
  },
  {
    id: "corsair_tithe",
    name: "Corsair Tithe",
    targetIds: ["pirate_cutthroat", "corsair_marksman"],
    target: 24,
    minLevel: 33,
    rewards: { xp: 6800, gold: 4600, item: ["black_pearl", 2] }
  },
  {
    id: "sunken_vigil",
    name: "Sunken Vigil",
    targetIds: ["sea_witch", "drowned_guardian"],
    target: 16,
    minLevel: 50,
    rewards: { xp: 14800, gold: 9800, item: ["leviathan_scale", 2] }
  },
  {
    id: "nightmare_watch",
    name: "Nightmare Watch",
    targetIds: ["nightmare", "behemoth", "phoenix"],
    target: 12,
    minLevel: 58,
    rewards: { xp: 18000, gold: 12500, item: ["chaos_orb", 1] }
  },
  {
    id: "celestial_oath",
    name: "Celestial Oath",
    targetIds: ["sky_guardian", "astral_seer", "celestial_drake"],
    target: 10,
    minLevel: 72,
    rewards: { xp: 32000, gold: 24000, item: ["celestial_sigil", 1] }
  },
  {
    id: "abyssal_chart",
    name: "Abyssal Chart",
    targetIds: ["leviathan_spawn", "sea_witch"],
    target: 10,
    minLevel: 68,
    rewards: { xp: 30000, gold: 22000, item: ["tidal_signet", 1] }
  },
  {
    id: "mirefen_cleanup",
    name: "Mirefen Cleanup",
    targetIds: ["bog_troll", "mire_witch", "spore_hulk"],
    target: 14,
    minLevel: 74,
    rewards: { xp: 38000, gold: 28000, item: ["plague_gland", 3] }
  },
  {
    id: "plague_audit",
    name: "Plague Audit",
    targetIds: ["plague_alchemist", "spore_hulk"],
    target: 12,
    minLevel: 80,
    rewards: { xp: 46000, gold: 34000, item: ["swamp_amber", 5] }
  },
  {
    id: "jade_bounty",
    name: "Jade Bounty",
    targetIds: ["jade_serpent", "viridian_drake"],
    target: 10,
    minLevel: 84,
    rewards: { xp: 56000, gold: 42000, item: ["jade_fang", 3] }
  },
  {
    id: "elderroot_oath",
    name: "Elderroot Oath",
    targetIds: ["elder_root", "viridian_drake", "plague_alchemist"],
    target: 8,
    minLevel: 90,
    rewards: { xp: 68000, gold: 52000, item: ["plague_mail", 1] }
  }
];

export const shopStock = [
  { id: "ham", price: 5, qty: 5 },
  { id: "health_potion", price: 28, qty: 1 },
  { id: "mana_potion", price: 32, qty: 1 },
  { id: "blank_rune", price: 18, qty: 5 },
  { id: "hmm_rune", price: 420, qty: 10 },
  { id: "fireball_rune", price: 470, qty: 6 },
  { id: "intense_healing_rune", price: 390, qty: 4 },
  { id: "mace", price: 95, qty: 1 },
  { id: "brass_shield", price: 115, qty: 1 },
  { id: "leather_legs", price: 58, qty: 1 },
  { id: "long_sword", price: 420, qty: 1 },
  { id: "plate_armor", price: 520, qty: 1 },
  { id: "tower_shield", price: 620, qty: 1 }
];

export const MARKET_ROTATION_SECONDS = 1800;

export const marketOrders = [
  {
    id: "rook_tanner",
    type: "buy",
    name: "Rookgaard Tanner",
    city: "Rookgaard",
    minLevel: 1,
    itemId: "rat_tail",
    qty: 30,
    price: 96,
    iconItem: "rat_tail",
    note: "Pays above junk value for clean training trophies."
  },
  {
    id: "kazordoon_smith",
    type: "buy",
    name: "Kazordoon Smith",
    city: "Kazordoon",
    minLevel: 8,
    itemId: "orc_tooth",
    qty: 24,
    price: 340,
    iconItem: "orc_tooth",
    note: "Weapon handles need rough old orc teeth."
  },
  {
    id: "venore_weaver",
    type: "buy",
    name: "Venore Weaver",
    city: "Venore",
    minLevel: 10,
    itemId: "spider_silk",
    qty: 36,
    price: 315,
    iconItem: "spider_silk",
    note: "Silk shipments go straight into the swamp trade."
  },
  {
    id: "darashia_broker",
    type: "buy",
    name: "Darashia Broker",
    city: "Darashia",
    minLevel: 24,
    itemId: "scarab_shell",
    qty: 18,
    price: 1580,
    iconItem: "scarab_shell",
    note: "A desert broker wants polished shells for charm cases."
  },
  {
    id: "edron_occultist",
    type: "buy",
    name: "Edron Occultist",
    city: "Edron",
    minLevel: 28,
    itemId: "vampire_fang",
    qty: 12,
    price: 760,
    iconItem: "vampire_fang",
    note: "Fangs are moving fast through the old mage houses."
  },
  {
    id: "thais_armorer",
    type: "buy",
    name: "Thais Armorer",
    city: "Thais",
    minLevel: 38,
    itemId: "dragon_scale",
    qty: 10,
    price: 1240,
    iconItem: "dragon_scale",
    note: "Fresh scales fetch a better price than the depot clerk pays."
  },
  {
    id: "liberty_smuggler",
    type: "buy",
    name: "Liberty Smuggler",
    city: "Liberty Bay",
    minLevel: 46,
    itemId: "black_pearl",
    qty: 3,
    price: 1720,
    iconItem: "black_pearl",
    note: "Pearls disappear quietly into offshore rune work."
  },
  {
    id: "ankrahmun_scribe",
    type: "sell",
    name: "Ankrahmun Scribe",
    city: "Ankrahmun",
    minLevel: 1,
    itemId: "blank_rune",
    qty: 25,
    price: 310,
    iconItem: "blank_rune",
    note: "A stack of blank runes delivered directly to your depot."
  },
  {
    id: "carlin_fisher",
    type: "sell",
    name: "Carlin Fisher",
    city: "Carlin",
    minLevel: 1,
    itemId: "raw_fish",
    qty: 35,
    price: 92,
    iconItem: "raw_fish",
    note: "Cheap food stock for long idle hunts."
  },
  {
    id: "edron_runemage",
    type: "sell",
    name: "Edron Runemage",
    city: "Edron",
    minLevel: 8,
    itemId: "hmm_rune",
    qty: 15,
    price: 620,
    iconItem: "hmm_rune",
    note: "A practical pile of HMMs for early cave work."
  },
  {
    id: "venore_apothecary",
    type: "sell",
    name: "Venore Apothecary",
    city: "Venore",
    minLevel: 12,
    itemId: "health_potion",
    qty: 18,
    price: 430,
    iconItem: "health_potion",
    note: "Bulk potions at a better rate than the town counter."
  },
  {
    id: "fibula_enchanter",
    type: "sell",
    name: "Fibula Enchanter",
    city: "Fibula",
    minLevel: 20,
    itemId: "intense_healing_rune",
    qty: 8,
    price: 660,
    iconItem: "intense_healing_rune",
    note: "Healing runes packed for safer boss idling."
  },
  {
    id: "port_hope_relics",
    type: "sell",
    name: "Port Hope Relics",
    city: "Port Hope",
    minLevel: 36,
    itemId: "crystal_shard",
    qty: 8,
    price: 1160,
    iconItem: "crystal_shard",
    note: "A pricey crate for forge and rune-table bottlenecks."
  },
  {
    id: "yalahar_sorcerer",
    type: "sell",
    name: "Yalahar Sorcerer",
    city: "Yalahar",
    minLevel: 52,
    itemId: "sudden_death_rune",
    qty: 6,
    price: 2450,
    iconItem: "sudden_death_rune",
    note: "Expensive, dangerous, and exactly what late hunts ask for."
  }
];

export const PREY_ROTATION_SECONDS = 1200;

export const PREY_SLOT_COUNT = 3;

export const preyCards = [
  {
    id: "cellar_rats",
    name: "Cellar Rats",
    minLevel: 1,
    monsterIds: ["rat", "cave_rat"],
    iconMonster: "cave_rat",
    bonus: "xp",
    value: 0.12,
    duration: 900,
    cost: 120,
    note: "A simple rookie prey route for fast early levels."
  },
  {
    id: "silk_hunt",
    name: "Silk Hunt",
    minLevel: 4,
    monsterIds: ["spider"],
    iconMonster: "spider",
    bonus: "loot",
    value: 0.16,
    duration: 900,
    cost: 180,
    note: "Better silk drops from spider hunts and cave cleanups."
  },
  {
    id: "rotworm_tunnels",
    name: "Rotworm Tunnels",
    minLevel: 6,
    monsterIds: ["rotworm", "poison_slime"],
    iconMonster: "rotworm",
    bonus: "defense",
    value: 0.1,
    duration: 900,
    cost: 220,
    note: "A safer route through low underground spawns."
  },
  {
    id: "orc_raiders",
    name: "Orc Raiders",
    minLevel: 8,
    monsterIds: ["orc", "bandit"],
    iconMonster: "orc",
    bonus: "damage",
    value: 0.1,
    duration: 960,
    cost: 360,
    note: "Sharper weapon rhythm against early humanoid hunts."
  },
  {
    id: "mino_watch",
    name: "Minotaur Watch",
    minLevel: 12,
    monsterIds: ["minotaur", "cyclops"],
    iconMonster: "minotaur",
    bonus: "xp",
    value: 0.14,
    duration: 960,
    cost: 520,
    note: "A guard route that rewards longer idle sessions."
  },
  {
    id: "crypt_contract",
    name: "Crypt Contract",
    minLevel: 18,
    monsterIds: ["ghoul", "vampire"],
    iconMonster: "vampire",
    bonus: "loot",
    value: 0.18,
    duration: 1020,
    cost: 760,
    note: "Crypt trophies and fang drops become more reliable."
  },
  {
    id: "scarab_tracks",
    name: "Scarab Tracks",
    minLevel: 24,
    monsterIds: ["ancient_scarab"],
    iconMonster: "ancient_scarab",
    bonus: "defense",
    value: 0.12,
    duration: 1020,
    cost: 920,
    note: "A defensive desert prey for rough armor checks."
  },
  {
    id: "dragon_mark",
    name: "Dragon Mark",
    minLevel: 32,
    monsterIds: ["dragon_hatchling", "dragon"],
    iconMonster: "dragon",
    bonus: "damage",
    value: 0.13,
    duration: 1080,
    cost: 1400,
    note: "A hot mark for scaling damage into dragon hunts."
  },
  {
    id: "necromancer_file",
    name: "Necromancer File",
    minLevel: 38,
    monsterIds: ["necromancer", "royal_guard"],
    iconMonster: "necromancer",
    bonus: "xp",
    value: 0.16,
    duration: 1080,
    cost: 1700,
    note: "Better experience from dangerous mid-game routes."
  },
  {
    id: "wyvern_cliffs",
    name: "Wyvern Cliffs",
    minLevel: 52,
    monsterIds: ["wyvern"],
    iconMonster: "wyvern",
    bonus: "loot",
    value: 0.2,
    duration: 1140,
    cost: 2300,
    note: "Cliff routes favor rare talons and heavy creature products."
  },
  {
    id: "demon_pact",
    name: "Demon Pact",
    minLevel: 64,
    monsterIds: ["demon"],
    iconMonster: "demon",
    bonus: "damage",
    value: 0.16,
    duration: 1140,
    cost: 3200,
    note: "Expensive, risky, and very useful for demon idling."
  },
  {
    id: "phoenix_trace",
    name: "Phoenix Trace",
    minLevel: 78,
    monsterIds: ["phoenix"],
    iconMonster: "phoenix",
    bonus: "xp",
    value: 0.2,
    duration: 1200,
    cost: 4600,
    note: "Late prey for high-value elemental routes."
  }
];

export const expeditionRoutes = [
  {
    id: "thais_caravan",
    name: "Thais Supply Caravan",
    city: "Thais",
    minLevel: 1,
    duration: 180,
    cost: 45,
    xp: 45,
    gold: [35, 70],
    items: [["ham", 2]],
    bonus: "capacity",
    value: 3,
    max: 12,
    note: "A short parcel run through the south gate. Good for supplies and early capacity."
  },
  {
    id: "venore_swamp_post",
    name: "Venore Swamp Post",
    city: "Venore",
    minLevel: 6,
    duration: 300,
    cost: 120,
    xp: 105,
    gold: [90, 170],
    items: [["healing_herb", 2], ["raw_fish", 2]],
    bonus: "gold",
    value: 0.002,
    max: 10,
    note: "Trade ledgers, damp boots, and steady coin from marsh deliveries."
  },
  {
    id: "kazordoon_mine_lift",
    name: "Kazordoon Mine Lift",
    city: "Kazordoon",
    minLevel: 12,
    duration: 420,
    cost: 260,
    xp: 210,
    gold: [180, 320],
    items: [["iron_ore", 3]],
    bonus: "craftSpeed",
    value: 0.003,
    max: 10,
    note: "Ore contracts that make workshops and profession cycles more efficient."
  },
  {
    id: "ab_dendriel_courier",
    name: "Ab'Dendriel Courier",
    city: "Ab'Dendriel",
    minLevel: 18,
    duration: 540,
    cost: 420,
    xp: 330,
    gold: [280, 460],
    items: [["elven_bark", 2], ["healing_herb", 2]],
    bonus: "loot",
    value: 0.003,
    max: 10,
    note: "Quiet forest errands with better creature-product scouting."
  },
  {
    id: "edron_rune_shipment",
    name: "Edron Rune Shipment",
    city: "Edron",
    minLevel: 28,
    duration: 720,
    cost: 720,
    xp: 540,
    gold: [420, 760],
    items: [["blank_rune", 3], ["mana_potion", 1]],
    bonus: "spellPower",
    value: 0.003,
    max: 10,
    note: "A rune-table delivery route for mages and spell-focused idle builds."
  },
  {
    id: "darashia_desert_escort",
    name: "Darashia Desert Escort",
    city: "Darashia",
    minLevel: 38,
    duration: 900,
    cost: 1100,
    xp: 780,
    gold: [680, 1120],
    items: [["scarab_shell", 2]],
    bonus: "armor",
    value: 0.003,
    max: 10,
    note: "Sand roads and escort shields that harden long idle hunts."
  },
  {
    id: "ankrahmun_tomb_chart",
    name: "Ankrahmun Tomb Chart",
    city: "Ankrahmun",
    minLevel: 52,
    duration: 1080,
    cost: 1700,
    xp: 1150,
    gold: [980, 1660],
    items: [["ancient_charm", 1], ["blessed_cloth", 1]],
    bonus: "xp",
    value: 0.003,
    max: 10,
    note: "Tomb sketches and old charts that improve experience routes."
  },
  {
    id: "edron_dragon_boat",
    name: "Edron Dragon Boat",
    city: "Edron",
    minLevel: 68,
    duration: 1320,
    cost: 2600,
    xp: 1600,
    gold: [1450, 2450],
    items: [["dragon_scale", 2], ["fire_mushroom", 2]],
    bonus: "damage",
    value: 0.003,
    max: 10,
    note: "A dangerous supply boat for dragon spawns and higher damage routes."
  },
  {
    id: "poi_supply_cache",
    name: "Pits Supply Cache",
    city: "Venore",
    minLevel: 82,
    duration: 1560,
    cost: 4200,
    xp: 2300,
    gold: [2200, 3800],
    items: [["demon_horn", 1], ["phoenix_feather", 1]],
    bonus: "attackSpeed",
    value: 0.0015,
    max: 10,
    note: "Late-game cache work with strong tempo gains for tough hunt rotations."
  }
];

export const craftingRecipes = [
  {
    id: "field_rations",
    name: "Field Rations",
    skill: "alchemy",
    level: 1,
    seconds: 4,
    cost: 5,
    inputs: [
      ["raw_fish", 2],
      ["healing_herb", 1]
    ],
    output: ["ham", 3],
    xp: 12
  },
  {
    id: "hmm_rune_batch",
    name: "HMM Rune Batch",
    skill: "magic",
    level: 3,
    seconds: 8,
    cost: 35,
    inputs: [
      ["blank_rune", 5],
      ["spider_silk", 3]
    ],
    output: ["hmm_rune", 5],
    xp: 42
  },
  {
    id: "fireball_rune_batch",
    name: "Fireball Rune Batch",
    skill: "magic",
    level: 6,
    seconds: 10,
    cost: 70,
    inputs: [
      ["blank_rune", 5],
      ["slime_glob", 6]
    ],
    output: ["fireball_rune", 5],
    xp: 72
  },
  {
    id: "intense_healing_rune_batch",
    name: "Intense Healing Rune Batch",
    skill: "magic",
    level: 8,
    seconds: 12,
    cost: 110,
    inputs: [
      ["blank_rune", 4],
      ["healing_herb", 6],
      ["blessed_cloth", 1]
    ],
    output: ["intense_healing_rune", 4],
    xp: 96
  },
  {
    id: "paralyze_rune_batch",
    name: "Paralyze Rune Batch",
    skill: "magic",
    level: 12,
    seconds: 16,
    cost: 260,
    inputs: [
      ["blank_rune", 3],
      ["cobra_scale", 4],
      ["swamp_amber", 2]
    ],
    output: ["paralyze_rune", 3],
    xp: 180
  },
  {
    id: "explosion_rune_batch",
    name: "Explosion Rune Batch",
    skill: "magic",
    level: 14,
    seconds: 18,
    cost: 360,
    inputs: [
      ["blank_rune", 4],
      ["demon_essence", 2],
      ["warlock_rune", 1]
    ],
    output: ["explosion_rune", 4],
    xp: 260
  },
  {
    id: "sudden_death_rune_batch",
    name: "Sudden Death Rune Batch",
    skill: "magic",
    level: 18,
    seconds: 24,
    cost: 920,
    inputs: [
      ["blank_rune", 3],
      ["nightmare_ash", 2],
      ["chaos_orb", 1]
    ],
    output: ["sudden_death_rune", 3],
    xp: 520
  },
  {
    id: "iron_long_sword",
    name: "Iron Long Sword",
    skill: "mining",
    level: 3,
    seconds: 7,
    cost: 75,
    inputs: [
      ["iron_ore", 10],
      ["oak_log", 4]
    ],
    output: ["long_sword", 1],
    xp: 44
  },
  {
    id: "plate_armor",
    name: "Plate Armor",
    skill: "mining",
    level: 5,
    seconds: 9,
    cost: 130,
    inputs: [["iron_ore", 18]],
    output: ["plate_armor", 1],
    xp: 72
  },
  {
    id: "tower_shield",
    name: "Tower Shield",
    skill: "woodcutting",
    level: 5,
    seconds: 8,
    cost: 120,
    inputs: [
      ["iron_ore", 12],
      ["oak_log", 10]
    ],
    output: ["tower_shield", 1],
    xp: 66
  },
  {
    id: "dragon_armor",
    name: "Dragon Armor",
    skill: "alchemy",
    level: 8,
    seconds: 14,
    cost: 900,
    inputs: [
      ["dragon_scale", 18],
      ["demon_essence", 3],
      ["plate_armor", 1]
    ],
    output: ["dragon_armor", 1],
    xp: 220
  },
  {
    id: "royal_helmet",
    name: "Royal Helmet",
    skill: "mining",
    level: 8,
    seconds: 12,
    cost: 540,
    inputs: [
      ["iron_ore", 24],
      ["scarab_shell", 12],
      ["soldier_helmet", 1]
    ],
    output: ["royal_helmet", 1],
    xp: 180
  },
  {
    id: "crystal_sword",
    name: "Crystal Sword",
    skill: "mining",
    level: 10,
    seconds: 16,
    cost: 1250,
    inputs: [
      ["crystal_shard", 18],
      ["dragon_scale", 12],
      ["long_sword", 1]
    ],
    output: ["crystal_sword", 1],
    xp: 320
  },
  {
    id: "guardian_boots",
    name: "Guardian Boots",
    skill: "alchemy",
    level: 11,
    seconds: 18,
    cost: 1600,
    inputs: [
      ["hydra_eye", 5],
      ["blessed_cloth", 10],
      ["old_boots", 1]
    ],
    output: ["guardian_boots", 1],
    xp: 360
  },
  {
    id: "titan_plate",
    name: "Titan Plate",
    skill: "mining",
    level: 12,
    seconds: 22,
    cost: 2800,
    inputs: [
      ["behemoth_claw", 5],
      ["glacial_shard", 14],
      ["plate_armor", 1]
    ],
    output: ["titan_plate", 1],
    xp: 520
  },
  {
    id: "skyfire_lance",
    name: "Skyfire Lance",
    skill: "alchemy",
    level: 14,
    seconds: 28,
    cost: 4600,
    inputs: [
      ["celestial_sigil", 1],
      ["phoenix_feather", 3],
      ["storm_feather", 8],
      ["obsidian_blade", 1]
    ],
    output: ["skyfire_lance", 1],
    xp: 760
  },
  {
    id: "corsair_blade",
    name: "Corsair Blade",
    skill: "mining",
    level: 13,
    seconds: 24,
    cost: 3600,
    inputs: [
      ["pirate_hook", 8],
      ["black_pearl", 5],
      ["long_sword", 1]
    ],
    output: ["corsair_blade", 1],
    xp: 640
  },
  {
    id: "abyssal_crown",
    name: "Abyssal Crown",
    skill: "alchemy",
    level: 15,
    seconds: 32,
    cost: 6200,
    inputs: [
      ["leviathan_scale", 8],
      ["black_pearl", 6],
      ["celestial_sigil", 1],
      ["royal_helmet", 1]
    ],
    output: ["abyssal_crown", 1],
    xp: 920
  },
  {
    id: "witchdoctor_mask",
    name: "Witchdoctor Mask",
    skill: "alchemy",
    level: 14,
    seconds: 24,
    cost: 3000,
    inputs: [
      ["plague_gland", 8],
      ["blessed_cloth", 12],
      ["royal_helmet", 1]
    ],
    output: ["witchdoctor_mask", 1],
    xp: 620
  },
  {
    id: "miasma_staff",
    name: "Miasma Staff",
    skill: "alchemy",
    level: 16,
    seconds: 34,
    cost: 7600,
    inputs: [
      ["plague_gland", 12],
      ["swamp_amber", 8],
      ["warlock_rune", 10],
      ["crystal_sword", 1]
    ],
    output: ["miasma_staff", 1],
    xp: 1080
  },
  {
    id: "plague_mail",
    name: "Plague Mail",
    skill: "mining",
    level: 16,
    seconds: 36,
    cost: 8400,
    inputs: [
      ["bog_moss", 24],
      ["plague_gland", 10],
      ["demon_essence", 8],
      ["titan_plate", 1]
    ],
    output: ["plague_mail", 1],
    xp: 1180
  },
  {
    id: "viridian_aegis",
    name: "Viridian Aegis",
    skill: "alchemy",
    level: 17,
    seconds: 42,
    cost: 10500,
    inputs: [
      ["jade_fang", 10],
      ["swamp_amber", 10],
      ["leviathan_scale", 4],
      ["tower_shield", 1]
    ],
    output: ["viridian_aegis", 1],
    xp: 1420
  },
  {
    id: "serpentbane_knife",
    name: "Serpentbane Knife",
    skill: "mining",
    level: 17,
    seconds: 40,
    cost: 11200,
    inputs: [
      ["jade_fang", 12],
      ["black_pearl", 6],
      ["celestial_sigil", 1],
      ["corsair_blade", 1]
    ],
    output: ["serpentbane_knife", 1],
    xp: 1480
  },
  {
    id: "umbral_robe",
    name: "Umbral Robe",
    skill: "alchemy",
    level: 18,
    seconds: 44,
    cost: 12800,
    inputs: [
      ["grave_silk", 18],
      ["moonlit_ash", 8],
      ["shadow_gem", 4],
      ["miasma_staff", 1]
    ],
    output: ["umbral_robe", 1],
    xp: 1680
  },
  {
    id: "void_blade",
    name: "Void Blade",
    skill: "mining",
    level: 18,
    seconds: 46,
    cost: 13600,
    inputs: [
      ["bone_splinter", 24],
      ["shadow_gem", 8],
      ["chaos_orb", 2],
      ["serpentbane_knife", 1]
    ],
    output: ["void_blade", 1],
    xp: 1760
  },
  {
    id: "soul_orb",
    name: "Soul Orb",
    skill: "alchemy",
    level: 19,
    seconds: 52,
    cost: 18000,
    inputs: [
      ["shadow_gem", 12],
      ["moonlit_ash", 12],
      ["celestial_sigil", 2],
      ["chaos_orb", 3]
    ],
    output: ["soul_orb", 1],
    xp: 2200
  }
];

export const spells = [
  {
    id: "flame_strike",
    name: "Flame Strike",
    type: "damage",
    mana: 28,
    cooldown: 6,
    minLevel: 2,
    power: 26
  },
  {
    id: "great_heal",
    name: "Great Heal",
    type: "heal",
    mana: 48,
    cooldown: 14,
    minLevel: 5,
    power: 92
  },
  {
    id: "haste",
    name: "Haste",
    type: "buff",
    buff: "haste",
    mana: 34,
    cooldown: 24,
    minLevel: 7,
    duration: 30
  },
  {
    id: "stone_skin",
    name: "Stone Skin",
    type: "buff",
    buff: "stoneSkin",
    mana: 42,
    cooldown: 32,
    minLevel: 10,
    duration: 36
  },
  {
    id: "blood_rage",
    name: "Blood Rage",
    type: "buff",
    buff: "bloodRage",
    mana: 38,
    cooldown: 34,
    minLevel: 14,
    duration: 28
  },
  {
    id: "energy_beam",
    name: "Energy Beam",
    type: "damage",
    mana: 78,
    cooldown: 10,
    minLevel: 22,
    power: 155
  },
  {
    id: "ultimate_heal",
    name: "Ultimate Heal",
    type: "heal",
    mana: 96,
    cooldown: 20,
    minLevel: 30,
    power: 260
  },
  {
    id: "void_burst",
    name: "Void Burst",
    type: "damage",
    mana: 136,
    cooldown: 12,
    minLevel: 54,
    power: 410
  },
  {
    id: "soul_mend",
    name: "Soul Mend",
    type: "heal",
    mana: 164,
    cooldown: 24,
    minLevel: 72,
    power: 560
  }
];

export const runes = [
  {
    id: "heavy_magic_missile",
    name: "Heavy Magic Missile",
    itemId: "hmm_rune",
    type: "damage",
    mana: 16,
    cooldown: 5,
    minLevel: 8,
    power: 92,
    effect: "Fast single-target rune damage."
  },
  {
    id: "fireball",
    name: "Fireball",
    itemId: "fireball_rune",
    type: "damage",
    mana: 24,
    cooldown: 8,
    minLevel: 14,
    power: 165,
    effect: "Reliable fire rune damage."
  },
  {
    id: "intense_healing",
    name: "Intense Healing",
    itemId: "intense_healing_rune",
    type: "heal",
    mana: 28,
    cooldown: 8,
    minLevel: 18,
    power: 190,
    effect: "Consumes a rune to restore HP."
  },
  {
    id: "paralyze",
    name: "Paralyze",
    itemId: "paralyze_rune",
    type: "snare",
    mana: 36,
    cooldown: 13,
    minLevel: 30,
    power: 2.8,
    effect: "Delays the enemy attack timer."
  },
  {
    id: "explosion",
    name: "Explosion",
    itemId: "explosion_rune",
    type: "damage",
    mana: 44,
    cooldown: 14,
    minLevel: 38,
    power: 360,
    effect: "Heavy burst rune damage."
  },
  {
    id: "sudden_death",
    name: "Sudden Death",
    itemId: "sudden_death_rune",
    type: "damage",
    mana: 78,
    cooldown: 18,
    minLevel: 56,
    power: 760,
    effect: "Massive single-target rune damage."
  }
];

export const townUpgrades = [
  {
    id: "training_yard",
    name: "Training Yard",
    max: 5,
    baseCost: 180,
    costScale: 1.85,
    effect: "Sword and shielding XP +8% per tier."
  },
  {
    id: "trainer_contracts",
    name: "Trainer Contracts",
    max: 5,
    baseCost: 760,
    costScale: 2.05,
    effect: "Training speed +6% and rested stamina cap +30 minutes per tier."
  },
  {
    id: "reinforced_pack",
    name: "Reinforced Pack",
    max: 5,
    baseCost: 140,
    costScale: 1.75,
    effect: "Capacity +35 per tier."
  },
  {
    id: "healing_shrine",
    name: "Healing Shrine",
    max: 5,
    baseCost: 220,
    costScale: 1.9,
    effect: "Max HP +18 and idle regen +1 per tier."
  },
  {
    id: "arcane_library",
    name: "Arcane Library",
    max: 5,
    baseCost: 260,
    costScale: 1.95,
    effect: "Max mana +18 and spell power +6% per tier."
  },
  {
    id: "rune_table",
    name: "Rune Table",
    max: 5,
    baseCost: 680,
    costScale: 2.04,
    effect: "Rune power +5%, rune mana -4%, and rune cooldown -3% per tier."
  },
  {
    id: "scout_maps",
    name: "Scout Maps",
    max: 4,
    baseCost: 320,
    costScale: 2.05,
    effect: "Boss cooldowns -8% per tier."
  },
  {
    id: "merchant_stall",
    name: "Merchant Stall",
    max: 5,
    baseCost: 200,
    costScale: 1.8,
    effect: "Junk and resource sell value +10% per tier."
  },
  {
    id: "temple_donations",
    name: "Temple Donations",
    max: 5,
    baseCost: 520,
    costScale: 2.05,
    effect: "Prayer cost -5% and duration +12% per tier."
  },
  {
    id: "bestiary_lodge",
    name: "Bestiary Lodge",
    max: 5,
    baseCost: 950,
    costScale: 2.08,
    effect: "Bestiary bonuses +1% and elite chance +0.4% per tier."
  },
  {
    id: "supply_depot",
    name: "Supply Depot",
    max: 5,
    baseCost: 820,
    costScale: 2,
    effect: "Potion and food cooldowns are shorter per tier."
  },
  {
    id: "war_room",
    name: "War Room",
    max: 4,
    baseCost: 1800,
    costScale: 2.35,
    effect: "Dungeon XP and gold +10% per tier."
  },
  {
    id: "workshop_clocks",
    name: "Workshop Clocks",
    max: 5,
    baseCost: 1250,
    costScale: 2.12,
    effect: "Professions and crafting +5% faster per tier."
  },
  {
    id: "vault_ledger",
    name: "Vault Ledger",
    max: 5,
    baseCost: 1450,
    costScale: 2.16,
    effect: "Capacity +50 and sell value +4% per tier."
  },
  {
    id: "depot_chests",
    name: "Depot Chests",
    max: 6,
    baseCost: 760,
    costScale: 1.92,
    effect: "Depot storage +18 stacks per tier."
  }
];

export const bosses = {
  rat_king: {
    name: "Rat King",
    icon: "/assets/creatures/cave_rat.svg",
    minLevel: 3,
    cooldown: 180,
    hp: 180,
    attack: 16,
    armor: 5,
    speed: 1.7,
    xp: 260,
    gold: [65, 140],
    loot: [
      ["health_potion", 0.65, 1, 3],
      ["rat_tail", 1, 8, 16],
      ["soldier_helmet", 0.08, 1, 1]
    ]
  },
  brood_mother: {
    name: "Brood Mother",
    icon: "/assets/creatures/spider.svg",
    minLevel: 8,
    cooldown: 420,
    hp: 420,
    attack: 32,
    armor: 10,
    speed: 1.6,
    xp: 820,
    gold: [150, 320],
    loot: [
      ["spider_silk", 1, 12, 24],
      ["mana_potion", 0.55, 1, 3],
      ["tower_shield", 0.05, 1, 1]
    ]
  },
  minotaur_warlord: {
    name: "Minotaur Warlord",
    icon: "/assets/creatures/minotaur.svg",
    minLevel: 16,
    cooldown: 720,
    hp: 880,
    attack: 58,
    armor: 18,
    speed: 2.1,
    xp: 2100,
    gold: [360, 780],
    loot: [
      ["minotaur_horn", 1, 8, 18],
      ["plate_armor", 0.07, 1, 1],
      ["long_sword", 0.1, 1, 1]
    ]
  },
  ancient_dragon: {
    name: "Ancient Dragon",
    icon: "/assets/creatures/dragon.svg",
    minLevel: 30,
    cooldown: 1440,
    hp: 2300,
    attack: 118,
    armor: 36,
    speed: 2.4,
    xp: 7800,
    gold: [1500, 3200],
    loot: [
      ["dragon_scale", 1, 12, 28],
      ["dragon_armor", 0.08, 1, 1],
      ["demon_essence", 0.18, 1, 2]
    ]
  },
  infernal_overseer: {
    name: "Infernal Overseer",
    icon: "/assets/creatures/demon.svg",
    minLevel: 44,
    cooldown: 2400,
    hp: 5200,
    attack: 190,
    armor: 52,
    speed: 2,
    xp: 22000,
    gold: [3600, 7600],
    loot: [
      ["demon_essence", 1, 8, 18],
      ["dragon_armor", 0.12, 1, 1],
      ["mana_potion", 0.8, 4, 8]
    ]
  },
  cobra_vizier: {
    name: "Cobra Vizier",
    icon: "/assets/creatures/cobra.svg",
    minLevel: 28,
    cooldown: 1260,
    hp: 1900,
    attack: 96,
    armor: 30,
    speed: 1.55,
    xp: 6200,
    gold: [1200, 2600],
    loot: [
      ["cobra_scale", 1, 10, 22],
      ["crystal_shard", 0.3, 2, 5],
      ["royal_helmet", 0.06, 1, 1],
      ["serpent_crest", 0.025, 1, 1]
    ]
  },
  arch_warlock: {
    name: "Arch Warlock",
    icon: "/assets/creatures/warlock.svg",
    minLevel: 38,
    cooldown: 1800,
    hp: 3300,
    attack: 156,
    armor: 34,
    speed: 1.45,
    xp: 13800,
    gold: [2600, 5600],
    loot: [
      ["warlock_rune", 1, 6, 14],
      ["crystal_sword", 0.07, 1, 1],
      ["chaos_orb", 0.035, 1, 1],
      ["mana_potion", 0.75, 4, 9]
    ]
  },
  serpent_queen: {
    name: "Serpent Queen",
    icon: "/assets/creatures/serpent.svg",
    minLevel: 48,
    cooldown: 2700,
    hp: 6100,
    attack: 205,
    armor: 56,
    speed: 1.8,
    xp: 28000,
    gold: [4800, 9800],
    loot: [
      ["serpent_crest", 1, 8, 18],
      ["hydra_eye", 0.5, 2, 5],
      ["guardian_boots", 0.08, 1, 1],
      ["phoenix_feather", 0.018, 1, 1]
    ]
  },
  behemoth_titan: {
    name: "Behemoth Titan",
    icon: "/assets/creatures/behemoth.svg",
    minLevel: 58,
    cooldown: 3600,
    hp: 9200,
    attack: 265,
    armor: 72,
    speed: 2.3,
    xp: 46000,
    gold: [7800, 15000],
    loot: [
      ["behemoth_claw", 1, 8, 18],
      ["obsidian_blade", 0.06, 1, 1],
      ["chaos_orb", 0.05, 1, 1],
      ["demon_essence", 0.7, 4, 10]
    ]
  },
  nightmare_lord: {
    name: "Nightmare Lord",
    icon: "/assets/creatures/nightmare.svg",
    minLevel: 64,
    cooldown: 4200,
    hp: 11600,
    attack: 310,
    armor: 66,
    speed: 1.75,
    xp: 62000,
    gold: [10400, 21000],
    loot: [
      ["nightmare_ash", 1, 10, 22],
      ["obsidian_blade", 0.075, 1, 1],
      ["phoenix_feather", 0.024, 1, 1],
      ["chaos_orb", 0.07, 1, 2]
    ]
  },
  phoenix_regent: {
    name: "Phoenix Regent",
    icon: "/assets/creatures/phoenix.svg",
    minLevel: 72,
    cooldown: 5400,
    hp: 14800,
    attack: 345,
    armor: 70,
    speed: 1.6,
    xp: 88000,
    gold: [15000, 32000],
    loot: [
      ["phoenix_feather", 1, 4, 9],
      ["chaos_orb", 0.12, 1, 2],
      ["obsidian_blade", 0.045, 1, 1],
      ["crystal_shard", 1, 12, 28]
    ]
  },
  glacial_matriarch: {
    name: "Glacial Matriarch",
    icon: "/assets/creatures/yeti.svg",
    minLevel: 34,
    cooldown: 1500,
    hp: 2800,
    attack: 132,
    armor: 42,
    speed: 2.2,
    xp: 9400,
    gold: [1800, 3900],
    loot: [
      ["yeti_fur", 1, 8, 18],
      ["frost_core", 0.65, 2, 5],
      ["glacial_shard", 0.4, 1, 4],
      ["guardian_boots", 0.045, 1, 1]
    ]
  },
  forge_colossus: {
    name: "Forge Colossus",
    icon: "/assets/creatures/crystal_golem.svg",
    minLevel: 50,
    cooldown: 3000,
    hp: 7600,
    attack: 240,
    armor: 82,
    speed: 2.6,
    xp: 36000,
    gold: [6200, 12800],
    loot: [
      ["dwarven_gear", 1, 10, 20],
      ["aurora_crystal", 0.7, 2, 6],
      ["titan_plate", 0.065, 1, 1],
      ["chaos_orb", 0.035, 1, 1]
    ]
  },
  storm_archon: {
    name: "Storm Archon",
    icon: "/assets/creatures/stormcaller.svg",
    minLevel: 62,
    cooldown: 4200,
    hp: 11800,
    attack: 320,
    armor: 58,
    speed: 1.45,
    xp: 70000,
    gold: [12000, 24500],
    loot: [
      ["storm_feather", 1, 6, 14],
      ["tempest_charm", 0.08, 1, 1],
      ["chaos_orb", 0.08, 1, 2],
      ["celestial_sigil", 0.028, 1, 1]
    ]
  },
  celestial_warden: {
    name: "Celestial Warden",
    icon: "/assets/creatures/celestial_drake.svg",
    minLevel: 78,
    cooldown: 6600,
    hp: 18600,
    attack: 405,
    armor: 86,
    speed: 1.7,
    xp: 125000,
    gold: [24000, 52000],
    loot: [
      ["celestial_sigil", 0.28, 1, 2],
      ["skyfire_lance", 0.05, 1, 1],
      ["phoenix_feather", 1, 5, 12],
      ["chaos_orb", 0.16, 1, 3]
    ]
  },
  pirate_admiral: {
    name: "Pirate Admiral",
    icon: "/assets/creatures/pirate_cutthroat.svg",
    minLevel: 42,
    cooldown: 2100,
    hp: 4200,
    attack: 170,
    armor: 44,
    speed: 1.55,
    xp: 16800,
    gold: [3200, 6800],
    loot: [
      ["pirate_hook", 1, 12, 26],
      ["black_pearl", 0.45, 2, 5],
      ["corsair_blade", 0.045, 1, 1],
      ["tidal_signet", 0.035, 1, 1]
    ]
  },
  abyssal_leviathan: {
    name: "Abyssal Leviathan",
    icon: "/assets/creatures/leviathan_spawn.svg",
    minLevel: 80,
    cooldown: 7200,
    hp: 21000,
    attack: 430,
    armor: 96,
    speed: 2.1,
    xp: 150000,
    gold: [30000, 64000],
    loot: [
      ["leviathan_scale", 1, 8, 18],
      ["celestial_sigil", 0.18, 1, 2],
      ["corsair_blade", 0.07, 1, 1],
      ["abyssal_crown", 0.055, 1, 1]
    ]
  },
  bog_crone: {
    name: "Bog Crone",
    icon: "/assets/creatures/mire_witch.svg",
    minLevel: 78,
    cooldown: 6600,
    hp: 19000,
    attack: 410,
    armor: 70,
    speed: 1.45,
    xp: 140000,
    gold: [27000, 58000],
    loot: [
      ["bog_moss", 1, 18, 36],
      ["plague_gland", 0.8, 4, 10],
      ["rotten_totem", 0.06, 1, 1],
      ["miasma_staff", 0.04, 1, 1]
    ]
  },
  viridian_matriarch: {
    name: "Viridian Matriarch",
    icon: "/assets/creatures/jade_serpent.svg",
    minLevel: 86,
    cooldown: 7200,
    hp: 23000,
    attack: 460,
    armor: 90,
    speed: 1.7,
    xp: 180000,
    gold: [35000, 70000],
    loot: [
      ["jade_fang", 1, 6, 14],
      ["plague_mail", 0.08, 1, 1],
      ["serpentbane_knife", 0.045, 1, 1],
      ["celestial_sigil", 0.14, 1, 2]
    ]
  },
  elderroot_titan: {
    name: "Elderroot Titan",
    icon: "/assets/creatures/elder_root.svg",
    minLevel: 94,
    cooldown: 8400,
    hp: 32000,
    attack: 520,
    armor: 140,
    speed: 2.9,
    xp: 260000,
    gold: [48000, 90000],
    loot: [
      ["swamp_amber", 1, 8, 18],
      ["viridian_aegis", 0.065, 1, 1],
      ["serpentbane_knife", 0.05, 1, 1],
      ["chaos_orb", 0.2, 1, 3]
    ]
  },
  shadow_prior: {
    name: "Shadow Prior",
    icon: "/assets/creatures/grave_cultist.svg",
    minLevel: 96,
    cooldown: 8400,
    hp: 36000,
    attack: 560,
    armor: 104,
    speed: 1.42,
    xp: 300000,
    gold: [56000, 104000],
    loot: [
      ["grave_silk", 1, 10, 22],
      ["shadow_gem", 0.5, 2, 5],
      ["umbral_robe", 0.08, 1, 1],
      ["soul_orb", 0.035, 1, 1]
    ]
  },
  void_herald: {
    name: "Void Herald",
    icon: "/assets/creatures/void_walker.svg",
    minLevel: 102,
    cooldown: 9600,
    hp: 46000,
    attack: 650,
    armor: 126,
    speed: 1.65,
    xp: 420000,
    gold: [72000, 130000],
    loot: [
      ["shadow_gem", 1, 6, 14],
      ["void_blade", 0.09, 1, 1],
      ["soul_orb", 0.07, 1, 1],
      ["chaos_orb", 0.24, 2, 4]
    ]
  }
};

export const relics = [
  {
    id: "cellar_charm",
    name: "Cellar Charm",
    source: "Cellar Cleanup",
    effect: "Experience from kills +4%.",
    bonus: "xp",
    value: 0.04
  },
  {
    id: "merchant_coin",
    name: "Merchant Coin",
    source: "Merchant's Favor",
    effect: "Gold from monsters and quests +7%.",
    bonus: "gold",
    value: 0.07
  },
  {
    id: "hunter_talisman",
    name: "Hunter Talisman",
    source: "Keep Contract",
    effect: "Weapon damage +5%.",
    bonus: "damage",
    value: 0.05
  },
  {
    id: "crafting_glyph",
    name: "Crafting Glyph",
    source: "Artisan Trial",
    effect: "Professions and crafting are 10% faster.",
    bonus: "craftSpeed",
    value: 0.1
  },
  {
    id: "wyrm_heart",
    name: "Wyrm Heart",
    source: "Dragon Watch",
    effect: "Max HP +40.",
    bonus: "hp",
    value: 40
  },
  {
    id: "demon_spark",
    name: "Demon Spark",
    source: "Inferno Oath",
    effect: "Spell power +10%.",
    bonus: "spellPower",
    value: 0.1
  },
  {
    id: "void_compass",
    name: "Void Compass",
    source: "Shadow Reformation",
    effect: "Experience from kills +8%.",
    bonus: "xp",
    value: 0.08
  },
  {
    id: "astral_seal",
    name: "Astral Seal",
    source: "Void Compact",
    effect: "Gold from monsters and quests +10%.",
    bonus: "gold",
    value: 0.1
  }
];

export const masteryNodes = [
  {
    id: "precise_strikes",
    name: "Precise Strikes",
    max: 5,
    effect: "Weapon damage +4% per rank."
  },
  {
    id: "iron_skin",
    name: "Iron Skin",
    max: 5,
    effect: "Armor value +5% per rank."
  },
  {
    id: "quick_hands",
    name: "Quick Hands",
    max: 5,
    effect: "Attack cooldown -3% per rank."
  },
  {
    id: "treasure_sense",
    name: "Treasure Sense",
    max: 5,
    effect: "Loot chance +4% per rank."
  },
  {
    id: "arcane_focus",
    name: "Arcane Focus",
    max: 5,
    effect: "Spell power +5% and mana cost -3% per rank."
  },
  {
    id: "rune_lore",
    name: "Rune Lore",
    max: 5,
    effect: "Rune power +5% and rune cooldown -2% per rank."
  },
  {
    id: "rugged_training",
    name: "Rugged Training",
    max: 5,
    effect: "Max HP +12 per rank."
  },
  {
    id: "contract_broker",
    name: "Contract Broker",
    max: 5,
    effect: "Hunter contract gold and XP +5% per rank."
  },
  {
    id: "divine_favor",
    name: "Divine Favor",
    max: 5,
    effect: "Prayer duration +8% per rank."
  },
  {
    id: "dungeon_cartography",
    name: "Dungeon Cartography",
    max: 5,
    effect: "Dungeon XP and gold +5% per rank."
  },
  {
    id: "elite_tracker",
    name: "Elite Tracker",
    max: 5,
    effect: "Elite monster chance +0.5% per rank."
  },
  {
    id: "supply_efficiency",
    name: "Supply Efficiency",
    max: 5,
    effect: "Potion and food cooldowns are shorter per rank."
  },
  {
    id: "resource_foreman",
    name: "Resource Foreman",
    max: 5,
    effect: "Professions and crafting +4% faster per rank."
  }
];

export const charmNodes = [
  {
    id: "wound_rune",
    name: "Wound Rune",
    max: 5,
    baseCost: 2,
    costStep: 1,
    bonus: "damage",
    value: 0.025,
    effect: "Weapon damage +2.5% per rank."
  },
  {
    id: "scavenge_mark",
    name: "Scavenge Mark",
    max: 5,
    baseCost: 2,
    costStep: 1,
    bonus: "loot",
    value: 0.02,
    effect: "Loot chance +2% per rank."
  },
  {
    id: "thick_hide",
    name: "Thick Hide",
    max: 5,
    baseCost: 2,
    costStep: 1,
    bonus: "armor",
    value: 0.025,
    effect: "Armor value +2.5% per rank."
  },
  {
    id: "quick_pulse",
    name: "Quick Pulse",
    max: 5,
    baseCost: 3,
    costStep: 1,
    bonus: "attackSpeed",
    value: 0.018,
    effect: "Attack cooldown -1.8% per rank."
  },
  {
    id: "gold_scent",
    name: "Gold Scent",
    max: 5,
    baseCost: 3,
    costStep: 1,
    bonus: "gold",
    value: 0.02,
    effect: "Gold from monsters, quests, and dungeons +2% per rank."
  },
  {
    id: "hunt_lore",
    name: "Hunt Lore",
    max: 5,
    baseCost: 3,
    costStep: 1,
    bonus: "xp",
    value: 0.018,
    effect: "Kill XP +1.8% per rank."
  },
  {
    id: "rune_etching",
    name: "Rune Etching",
    max: 5,
    baseCost: 4,
    costStep: 2,
    bonus: "runePower",
    value: 0.03,
    effect: "Rune power +3% per rank."
  },
  {
    id: "spirit_binding",
    name: "Spirit Binding",
    max: 5,
    baseCost: 4,
    costStep: 2,
    bonus: "healingPower",
    value: 0.025,
    effect: "Healing spells, runes, and potions +2.5% per rank."
  }
];

export const TRAINING_STAMINA_MAX = 14400;

export const trainingDrills = [
  {
    id: "sword_dummy",
    name: "Training Dummy",
    skill: "sword",
    minLevel: 1,
    seconds: 5,
    xp: 9,
    focus: "Steady weapon swings for sword skill."
  },
  {
    id: "shield_wall",
    name: "Shield Wall",
    skill: "shielding",
    minLevel: 1,
    seconds: 5,
    xp: 9,
    focus: "Block drills for shielding skill."
  },
  {
    id: "spark_scribing",
    name: "Spark Scribing",
    skill: "magic",
    minLevel: 4,
    seconds: 7,
    xp: 11,
    focus: "Slow rune circles for magic skill."
  },
  {
    id: "stamina_track",
    name: "Stamina Track",
    skill: "vitality",
    minLevel: 3,
    seconds: 6,
    xp: 8,
    focus: "Depot laps for vitality skill."
  },
  {
    id: "net_casting",
    name: "Net Casting",
    skill: "fishing",
    minLevel: 1,
    seconds: 6,
    xp: 8,
    focus: "Dry casts for fishing skill."
  },
  {
    id: "axe_forms",
    name: "Axe Forms",
    skill: "woodcutting",
    minLevel: 1,
    seconds: 6,
    xp: 8,
    focus: "Chopping patterns for woodcut skill."
  },
  {
    id: "ore_sorting",
    name: "Ore Sorting",
    skill: "mining",
    minLevel: 1,
    seconds: 7,
    xp: 9,
    focus: "Weight and vein reads for mining skill."
  },
  {
    id: "vial_memory",
    name: "Vial Memory",
    skill: "alchemy",
    minLevel: 6,
    seconds: 8,
    xp: 12,
    focus: "Recipe repetition for alchemy skill."
  }
];

export const questLines = [
  {
    id: "rook_guard",
    name: "Rook Guard's Errand",
    requirement: {
      level: 2,
      kills: { rat: 15, cave_rat: 8 }
    },
    rewards: {
      xp: 180,
      gold: 80,
      item: ["health_potion", 3],
      relic: "cellar_charm",
      masteryPoints: 1
    }
  },
  {
    id: "merchant_favor",
    name: "Merchant's Favor",
    requirement: {
      items: { rat_tail: 20, worm_scale: 10 },
      tasksClaimed: 1
    },
    rewards: {
      xp: 320,
      gold: 180,
      item: ["mana_potion", 2],
      relic: "merchant_coin",
      masteryPoints: 1
    }
  },
  {
    id: "artisan_trial",
    name: "Artisan Trial",
    requirement: {
      skills: { fishing: 3, mining: 2 },
      items: { raw_fish: 8, iron_ore: 8, oak_log: 6 }
    },
    rewards: {
      xp: 420,
      gold: 220,
      item: ["healing_herb", 5],
      relic: "crafting_glyph",
      masteryPoints: 1
    }
  },
  {
    id: "bandit_breaker",
    name: "Bandit Breaker",
    requirement: {
      level: 12,
      kills: { orc: 25, bandit: 18 },
      tasksClaimed: 3
    },
    rewards: {
      xp: 1050,
      gold: 620,
      item: ["long_sword", 1],
      relic: "hunter_talisman",
      masteryPoints: 2
    }
  },
  {
    id: "crypt_oath",
    name: "Crypt Oath",
    requirement: {
      level: 20,
      kills: { ghoul: 25, vampire: 12 },
      bosses: { brood_mother: 1 }
    },
    rewards: {
      xp: 2200,
      gold: 1200,
      item: ["tower_shield", 1],
      masteryPoints: 2
    }
  },
  {
    id: "dragon_pact",
    name: "Dragon Pact",
    requirement: {
      level: 30,
      kills: { dragon_hatchling: 12, dragon: 5 },
      crafted: { dragon_armor: 1 }
    },
    rewards: {
      xp: 5800,
      gold: 3400,
      item: ["dragon_scale", 12],
      relic: "wyrm_heart",
      masteryPoints: 3
    }
  },
  {
    id: "scarab_sigil",
    name: "Scarab Sigil",
    requirement: {
      level: 24,
      kills: { ancient_scarab: 18, necromancer: 6 },
      contracts: { scarab_writ: 1 }
    },
    rewards: {
      xp: 7200,
      gold: 4200,
      item: ["crystal_shard", 10],
      masteryPoints: 2
    }
  },
  {
    id: "wyvern_crown",
    name: "Wyvern Crown",
    requirement: {
      level: 36,
      kills: { wyvern: 12, royal_guard: 10 },
      crafted: { royal_helmet: 1 },
      elites: 2
    },
    rewards: {
      xp: 9800,
      gold: 6200,
      item: ["wyvern_talon", 8],
      masteryPoints: 3
    }
  },
  {
    id: "inferno_rite",
    name: "Inferno Rite",
    requirement: {
      level: 44,
      kills: { demon: 8 },
      bosses: { infernal_overseer: 1 },
      upgrades: { arcane_library: 3 }
    },
    rewards: {
      xp: 14000,
      gold: 9000,
      item: ["demon_essence", 8],
      relic: "demon_spark",
      masteryPoints: 4
    }
  },
  {
    id: "hydra_covenant",
    name: "Hydra Covenant",
    requirement: {
      level: 48,
      kills: { hydra: 6, necromancer: 18 },
      contracts: { temple_exorcism: 1 },
      crafted: { crystal_sword: 1 }
    },
    rewards: {
      xp: 22000,
      gold: 14000,
      item: ["guardian_boots", 1],
      relic: "demon_spark",
      masteryPoints: 5
    }
  },
  {
    id: "shadow_reformation",
    name: "Shadow Reformation",
    requirement: {
      level: 96,
      kills: { grave_cultist: 30, banshee_weaver: 14, shadow_assassin: 12 },
      bosses: { shadow_prior: 1 },
      dungeons: { shadow_monastery: 1 },
      upgrades: { bestiary_lodge: 3 }
    },
    rewards: {
      xp: 180000,
      gold: 92000,
      item: ["soul_orb", 1],
      relic: "void_compass",
      masteryPoints: 6
    }
  },
  {
    id: "void_compact",
    name: "Void Compact",
    requirement: {
      level: 102,
      kills: { void_walker: 18, shadow_assassin: 20 },
      bosses: { void_herald: 1 },
      dungeons: { void_catacombs: 1 },
      crafted: { soul_orb: 1 },
      upgrades: { war_room: 3 }
    },
    rewards: {
      xp: 260000,
      gold: 140000,
      item: ["void_blade", 1],
      relic: "astral_seal",
      masteryPoints: 8
    }
  }
];

export const hunterContracts = [
  {
    id: "rook_bounty",
    name: "Rook Bounty",
    minLevel: 1,
    targetIds: ["rat", "cave_rat"],
    target: 45,
    rewards: { xp: 260, gold: 150, item: ["health_potion", 2] }
  },
  {
    id: "venom_samples",
    name: "Venom Samples",
    minLevel: 5,
    targetIds: ["spider", "poison_slime"],
    target: 34,
    rewards: { xp: 520, gold: 320, item: ["mana_potion", 2] }
  },
  {
    id: "red_steel",
    name: "Red Steel",
    minLevel: 12,
    targetIds: ["orc", "bandit", "minotaur"],
    target: 42,
    rewards: { xp: 1400, gold: 860, item: ["long_sword", 1], masteryPoints: 1 }
  },
  {
    id: "scarab_writ",
    name: "Scarab Writ",
    minLevel: 23,
    targetIds: ["ancient_scarab", "cobra", "necromancer"],
    target: 28,
    rewards: { xp: 3600, gold: 2300, item: ["crystal_shard", 4], masteryPoints: 1 }
  },
  {
    id: "cobra_ledger",
    name: "Cobra Ledger",
    minLevel: 26,
    targetIds: ["cobra", "sand_stalker"],
    target: 30,
    rewards: { xp: 4600, gold: 3100, item: ["cobra_scale", 8], masteryPoints: 1 }
  },
  {
    id: "warlock_censure",
    name: "Warlock Censure",
    minLevel: 35,
    targetIds: ["warlock", "lich", "necromancer"],
    target: 24,
    rewards: { xp: 8200, gold: 5600, item: ["warlock_rune", 5], masteryPoints: 1 }
  },
  {
    id: "scale_commission",
    name: "Scale Commission",
    minLevel: 32,
    targetIds: ["dragon_hatchling", "dragon", "wyvern"],
    target: 24,
    rewards: { xp: 6400, gold: 4100, item: ["dragon_scale", 10], masteryPoints: 1 }
  },
  {
    id: "serpent_charter",
    name: "Serpent Charter",
    minLevel: 44,
    targetIds: ["serpent", "hydra", "cobra"],
    target: 22,
    rewards: { xp: 11200, gold: 7600, item: ["serpent_crest", 4], masteryPoints: 2 }
  },
  {
    id: "temple_exorcism",
    name: "Temple Exorcism",
    minLevel: 46,
    targetIds: ["hydra", "necromancer", "demon"],
    target: 20,
    rewards: { xp: 12800, gold: 8200, item: ["demon_essence", 5], masteryPoints: 2 }
  },
  {
    id: "frost_charter",
    name: "Frost Charter",
    minLevel: 30,
    targetIds: ["frost_wolf", "ice_witch", "yeti"],
    target: 30,
    rewards: { xp: 6200, gold: 4200, item: ["glacial_shard", 5], masteryPoints: 1 }
  },
  {
    id: "forge_charter",
    name: "Forge Charter",
    minLevel: 42,
    targetIds: ["dwarven_machinist", "crystal_golem"],
    target: 24,
    rewards: { xp: 14200, gold: 9400, item: ["aurora_crystal", 5], masteryPoints: 2 }
  },
  {
    id: "storm_charter",
    name: "Storm Charter",
    minLevel: 56,
    targetIds: ["stormcaller", "tempest_knight", "sky_guardian"],
    target: 20,
    rewards: { xp: 24000, gold: 15800, item: ["storm_feather", 6], masteryPoints: 3 }
  },
  {
    id: "corsair_charter",
    name: "Corsair Charter",
    minLevel: 33,
    targetIds: ["pirate_cutthroat", "corsair_marksman"],
    target: 28,
    rewards: { xp: 7600, gold: 5200, item: ["black_pearl", 4], masteryPoints: 2 }
  },
  {
    id: "abyssal_charter",
    name: "Abyssal Charter",
    minLevel: 68,
    targetIds: ["leviathan_spawn", "drowned_guardian", "sea_witch"],
    target: 14,
    rewards: { xp: 52000, gold: 36000, item: ["leviathan_scale", 4], masteryPoints: 4 }
  },
  {
    id: "nightmare_edict",
    name: "Nightmare Edict",
    minLevel: 58,
    targetIds: ["nightmare", "lich", "behemoth", "phoenix"],
    target: 18,
    rewards: { xp: 26000, gold: 17000, item: ["nightmare_ash", 6], masteryPoints: 3 }
  },
  {
    id: "celestial_charter",
    name: "Celestial Charter",
    minLevel: 72,
    targetIds: ["sky_guardian", "astral_seer", "celestial_drake"],
    target: 16,
    rewards: { xp: 46000, gold: 32000, item: ["celestial_sigil", 1], masteryPoints: 4 }
  }
];

export const prayers = [
  {
    id: "protector",
    name: "Protector",
    minLevel: 3,
    cost: 160,
    duration: 600,
    effect: "Monster damage -10%.",
    bonuses: { monsterDamage: -0.1 }
  },
  {
    id: "hunter_focus",
    name: "Hunter Focus",
    minLevel: 8,
    cost: 360,
    duration: 600,
    effect: "XP +8% and loot chance +4%.",
    bonuses: { xp: 0.08, loot: 0.04 }
  },
  {
    id: "merchant_blessing",
    name: "Merchant Blessing",
    minLevel: 12,
    cost: 520,
    duration: 600,
    effect: "Gold +12% and shop prices -4%.",
    bonuses: { gold: 0.12, shopDiscount: 0.04 }
  },
  {
    id: "arcane_blessing",
    name: "Arcane Blessing",
    minLevel: 18,
    cost: 760,
    duration: 600,
    effect: "Spell power +10% and mana regen +1.",
    bonuses: { spellPower: 0.1, manaRegen: 1 }
  },
  {
    id: "war_chant",
    name: "War Chant",
    minLevel: 28,
    cost: 1200,
    duration: 600,
    effect: "Weapon damage +8% and attack cooldown -4%.",
    bonuses: { damage: 0.08, attackSpeed: 0.04 }
  },
  {
    id: "dungeon_oath",
    name: "Dungeon Oath",
    minLevel: 62,
    cost: 2400,
    duration: 720,
    effect: "XP +10%, gold +10%, and loot chance +6%.",
    bonuses: { xp: 0.1, gold: 0.1, loot: 0.06 }
  },
  {
    id: "void_watch",
    name: "Void Watch",
    minLevel: 90,
    cost: 4200,
    duration: 720,
    effect: "Monster damage -16%, spell power +12%, and loot chance +8%.",
    bonuses: { monsterDamage: -0.16, spellPower: 0.12, loot: 0.08 }
  }
];

export const templeBlessings = [
  {
    id: "spark_of_phoenix",
    name: "Spark of Phoenix",
    minLevel: 8,
    baseCost: 340,
    bonus: "deathRecovery",
    value: 0.16,
    deathLoss: 0.12,
    effect: "Wake-up HP and mana are higher. Death gold loss -12%."
  },
  {
    id: "pilgrim_guard",
    name: "Pilgrim Guard",
    minLevel: 14,
    baseCost: 520,
    bonus: "monsterDamage",
    value: -0.035,
    deathLoss: 0.1,
    effect: "Monster damage -3.5%. Death gold loss -10%."
  },
  {
    id: "silver_tithe",
    name: "Silver Tithe",
    minLevel: 20,
    baseCost: 760,
    bonus: "gold",
    value: 0.025,
    deathLoss: 0.08,
    effect: "Gold +2.5%. Death gold loss -8%."
  },
  {
    id: "candle_of_wisdom",
    name: "Candle of Wisdom",
    minLevel: 26,
    baseCost: 980,
    bonus: "xp",
    value: 0.025,
    deathLoss: 0.08,
    effect: "Kill XP +2.5%. Death gold loss -8%."
  },
  {
    id: "ward_of_sanctuary",
    name: "Ward of Sanctuary",
    minLevel: 34,
    baseCost: 1420,
    bonus: "loot",
    value: 0.018,
    deathLoss: 0.1,
    effect: "Loot chance +1.8%. Death gold loss -10%."
  },
  {
    id: "vow_of_serenity",
    name: "Vow of Serenity",
    minLevel: 48,
    baseCost: 2200,
    bonus: "healingPower",
    value: 0.035,
    deathLoss: 0.12,
    effect: "Healing +3.5%. Death gold loss -12%."
  }
];

export const eliteAffixes = [
  {
    id: "ferocious",
    name: "Ferocious",
    effect: "More attack and XP.",
    hp: 1.25,
    attack: 1.45,
    armor: 1,
    xp: 1.35,
    gold: 1.15,
    loot: 1.1
  },
  {
    id: "armored",
    name: "Armored",
    effect: "More armor and gold.",
    hp: 1.45,
    attack: 1.15,
    armor: 1.45,
    xp: 1.22,
    gold: 1.35,
    loot: 1.08
  },
  {
    id: "treasure_laden",
    name: "Treasure-Laden",
    effect: "More gold and loot chance.",
    hp: 1.2,
    attack: 1.1,
    armor: 1,
    xp: 1.18,
    gold: 1.75,
    loot: 1.45
  },
  {
    id: "ancient",
    name: "Ancient",
    effect: "Harder but gives more of everything.",
    hp: 1.6,
    attack: 1.3,
    armor: 1.25,
    xp: 1.55,
    gold: 1.45,
    loot: 1.25
  }
];

export const companions = [
  {
    id: "hound",
    name: "Depot Hound",
    icon: "/assets/creatures/rat.svg",
    cost: 220,
    bonus: "loot",
    effect: "Loot chance +5% per level."
  },
  {
    id: "squire",
    name: "Lantern Squire",
    icon: "/assets/creatures/bandit.svg",
    cost: 520,
    bonus: "damage",
    effect: "Weapon damage +3% per level."
  },
  {
    id: "sprite",
    name: "Mana Sprite",
    icon: "/assets/creatures/slime.svg",
    cost: 760,
    bonus: "mana",
    effect: "Max mana +10 per level and spell power +2% per level."
  },
  {
    id: "imp",
    name: "Cinder Imp",
    icon: "/assets/creatures/demon.svg",
    cost: 1800,
    bonus: "craft",
    effect: "Crafting and professions +4% faster per level."
  }
];

export const hirelingContracts = [
  {
    id: "rook_parcel_runner",
    name: "Rook Parcel Runner",
    city: "Rookgaard",
    iconItem: "ham",
    minLevel: 1,
    max: 6,
    duration: 210,
    cost: { gold: 80, items: { ham: 2 } },
    growth: { gold: 1.62, items: { ham: 1 } },
    rewards: [
      { itemId: "ham", min: 1, max: 2, weight: 5 },
      { itemId: "health_potion", min: 1, max: 1, weight: 2 },
      { gold: [18, 34], weight: 2 }
    ],
    note: "Cheap food and small potion errands for early hunting rhythm."
  },
  {
    id: "carlin_fishwife",
    name: "Carlin Fishwife",
    city: "Carlin",
    iconItem: "raw_fish",
    minLevel: 3,
    max: 6,
    duration: 260,
    cost: { gold: 180, items: { raw_fish: 4, oak_log: 2 } },
    growth: { gold: 1.65, items: { raw_fish: 2, oak_log: 1 } },
    rewards: [
      { itemId: "raw_fish", min: 2, max: 4, weight: 5 },
      { itemId: "ham", min: 1, max: 2, weight: 2 },
      { gold: [32, 62], weight: 2 }
    ],
    note: "Food parcels that keep the supply belt fed while hunts tick."
  },
  {
    id: "venore_herbalist",
    name: "Venore Herbalist",
    city: "Venore",
    iconItem: "healing_herb",
    minLevel: 5,
    max: 6,
    duration: 330,
    cost: { gold: 320, items: { healing_herb: 6, raw_fish: 2 } },
    growth: { gold: 1.68, items: { healing_herb: 3 } },
    rewards: [
      { itemId: "healing_herb", min: 2, max: 5, weight: 5 },
      { itemId: "health_potion", min: 1, max: 2, weight: 2 },
      { itemId: "blank_rune", min: 1, max: 2, weight: 1 }
    ],
    note: "Swamp herbs and potion stock for long town-rest loops."
  },
  {
    id: "kazordoon_miner",
    name: "Kazordoon Miner",
    city: "Kazordoon",
    iconItem: "iron_ore",
    minLevel: 8,
    max: 6,
    duration: 420,
    cost: { gold: 520, items: { iron_ore: 8, oak_log: 4 } },
    growth: { gold: 1.72, items: { iron_ore: 4, oak_log: 2 } },
    rewards: [
      { itemId: "iron_ore", min: 2, max: 5, weight: 5 },
      { itemId: "dwarven_gear", min: 1, max: 1, weight: 1 },
      { gold: [80, 145], weight: 2 }
    ],
    note: "Ore and machine parts for forge, house, and crafting upgrades."
  },
  {
    id: "edron_rune_scribe",
    name: "Edron Rune Scribe",
    city: "Edron",
    iconItem: "blank_rune",
    minLevel: 12,
    max: 6,
    duration: 520,
    cost: { gold: 820, items: { blank_rune: 8, healing_herb: 4 } },
    growth: { gold: 1.76, items: { blank_rune: 4, healing_herb: 2 } },
    rewards: [
      { itemId: "blank_rune", min: 2, max: 5, weight: 4 },
      { itemId: "hmm_rune", min: 1, max: 2, weight: 2 },
      { itemId: "mana_potion", min: 1, max: 2, weight: 2 }
    ],
    note: "Rune table deliveries for magic-heavy idle hunting."
  }
];

export const NOTICE_ROTATION_SECONDS = 14400;

export const noticeOrders = [
  {
    id: "rook_cleanup_notice",
    name: "Rook Cleanup Notice",
    city: "Rookgaard",
    minLevel: 1,
    stat: "kills",
    target: 30,
    iconItem: "short_sword",
    reward: { xp: 160, gold: 120, writs: 1 },
    note: "The guard wants a simple kill tally before the next shift."
  },
  {
    id: "coin_purse_notice",
    name: "Coin Purse Route",
    city: "Thais",
    minLevel: 1,
    stat: "goldLooted",
    target: 450,
    iconItem: "gold",
    reward: { xp: 120, gold: 180, writs: 1 },
    note: "Bring enough hunt coin through the depot ledger."
  },
  {
    id: "stamina_patrol_notice",
    name: "Stamina Patrol",
    city: "Carlin",
    minLevel: 1,
    stat: "staminaSpent",
    target: 900,
    iconItem: "ham",
    reward: { xp: 180, gold: 90, item: ["ham", 3], writs: 1 },
    note: "Stay in the field long enough for the patrol clerk to stamp the slip."
  },
  {
    id: "trainer_chalk_notice",
    name: "Trainer Chalk List",
    city: "Rookgaard",
    minLevel: 1,
    stat: "trainingSeconds",
    target: 600,
    iconItem: "wooden_shield",
    reward: { xp: 140, gold: 80, item: ["health_potion", 1], writs: 1 },
    note: "Spend quiet time on drills and the trainers send a small parcel."
  },
  {
    id: "parcel_watch_notice",
    name: "Parcel Watch",
    city: "Venore",
    minLevel: 1,
    stat: "hirelingParcels",
    target: 3,
    iconItem: "raw_fish",
    reward: { xp: 220, gold: 180, item: ["raw_fish", 3], writs: 2 },
    note: "Let town hirelings finish enough parcel routes."
  },
  {
    id: "market_stamp_notice",
    name: "Market Stamp Sheet",
    city: "Thais",
    minLevel: 3,
    stat: "marketDeals",
    target: 1,
    iconItem: "signet_ring",
    reward: { xp: 260, gold: 260, writs: 2 },
    note: "Complete a bazaar order and file the trade stamp."
  },
  {
    id: "depot_sort_notice",
    name: "Depot Sort Ledger",
    city: "Kazordoon",
    minLevel: 3,
    stat: "depotItems",
    target: 25,
    iconItem: "oak_log",
    reward: { xp: 210, gold: 160, item: ["oak_log", 4], writs: 2 },
    note: "Store enough stackable loot that the depot clerk notices."
  },
  {
    id: "rune_table_notice",
    name: "Rune Table Errand",
    city: "Edron",
    minLevel: 5,
    stat: "runesCast",
    target: 8,
    iconItem: "blank_rune",
    reward: { xp: 320, gold: 220, item: ["blank_rune", 3], writs: 2 },
    note: "Cast enough runes to justify a fresh stack of blanks."
  },
  {
    id: "route_seal_notice",
    name: "Route Seal Delivery",
    city: "Ab'Dendriel",
    minLevel: 5,
    stat: "routeRuns",
    target: 1,
    iconItem: "iron_ore",
    reward: { xp: 300, gold: 300, item: ["iron_ore", 4], writs: 2 },
    note: "Finish a caravan route and return with its seal."
  },
  {
    id: "bestiary_note_notice",
    name: "Bestiary Note Packet",
    city: "Venore",
    minLevel: 6,
    stat: "bestiaryTiers",
    target: 1,
    iconItem: "healing_herb",
    reward: { xp: 360, gold: 260, item: ["healing_herb", 4], writs: 2 },
    note: "Claim a new creature lore tier for the archivists."
  }
];

export const BOUNTY_ROTATION_SECONDS = 10800;

export const bountyMissions = [
  {
    id: "cellar_sweep",
    name: "Cellar Sweep",
    title: "Fast kill bounty",
    theme: "crimson",
    icon: "sword",
    minLevel: 1,
    stat: "kills",
    target: 45,
    reward: { xp: 260, gold: 180, medals: 2 },
    caption: "Clear enough creatures for the board clerk to paint your name in red."
  },
  {
    id: "coin_glitter",
    name: "Coin Glitter",
    title: "Loot coin bounty",
    theme: "gold",
    icon: "coin",
    minLevel: 1,
    stat: "goldLooted",
    target: 800,
    reward: { xp: 220, gold: 360, medals: 2 },
    caption: "Drag enough coin through the hunt loop and the board pays extra."
  },
  {
    id: "green_stamina_run",
    name: "Green Stamina Run",
    title: "Fresh hunt bounty",
    theme: "verdant",
    icon: "bolt",
    minLevel: 1,
    stat: "greenKills",
    target: 20,
    reward: { xp: 300, gold: 140, item: ["ham", 4], medals: 2 },
    caption: "Fresh stamina kills earn a cleaner, brighter stamp."
  },
  {
    id: "prism_scatter",
    name: "Prism Scatter",
    title: "Shard bounty",
    theme: "rainbow",
    icon: "star",
    minLevel: 3,
    stat: "prismShards",
    target: 80,
    reward: { xp: 420, gold: 260, medals: 3, shards: 20 },
    caption: "Turn the new prism machine into a bounty-paying color storm."
  },
  {
    id: "spark_drill",
    name: "Spark Drill",
    title: "Rhythm bounty",
    theme: "aqua",
    icon: "bolt",
    minLevel: 6,
    stat: "rhythmSparks",
    target: 90,
    reward: { xp: 520, gold: 320, medals: 3, sparks: 24 },
    caption: "Collect enough rhythm sparks to tune the board's metronome."
  },
  {
    id: "ember_watch",
    name: "Ember Watch",
    title: "Rest bounty",
    theme: "ember",
    icon: "sun",
    minLevel: 8,
    stat: "campfireEmbers",
    target: 70,
    reward: { xp: 460, gold: 300, medals: 3, embers: 20 },
    caption: "Let the campfire glow long enough to earn a warm town bounty."
  },
  {
    id: "boss_pressure",
    name: "Boss Pressure",
    title: "Heavy target bounty",
    theme: "arcane",
    icon: "skull",
    minLevel: 12,
    stat: "bossKills",
    target: 1,
    reward: { xp: 900, gold: 760, medals: 5, masteryPoints: 1 },
    caption: "Down a heavy target and cash in a proper heroic bounty."
  },
  {
    id: "route_rush",
    name: "Route Rush",
    title: "World loop bounty",
    theme: "sunrise",
    icon: "map",
    minLevel: 10,
    stat: "routeRuns",
    target: 2,
    reward: { xp: 680, gold: 620, medals: 4, writs: 2 },
    caption: "Finish caravan routes while the bounty board keeps ticking."
  }
];

export const bountyPerks = [
  {
    id: "red_stamp",
    name: "Red Stamp",
    title: "Bounty damage",
    theme: "crimson",
    icon: "sword",
    minLevel: 1,
    max: 7,
    baseCost: 3,
    costScale: 1.7,
    bonus: "damage",
    value: 0.012,
    caption: "A louder bounty seal that makes every weapon swing feel paid for."
  },
  {
    id: "gold_stamp",
    name: "Gold Stamp",
    title: "Bounty payout",
    theme: "gold",
    icon: "coin",
    minLevel: 4,
    max: 7,
    baseCost: 4,
    costScale: 1.72,
    bonus: "gold",
    value: 0.014,
    caption: "A bright account stamp for richer bounty-funded hunts."
  },
  {
    id: "blue_stamp",
    name: "Blue Stamp",
    title: "Bounty XP",
    theme: "aqua",
    icon: "spark",
    minLevel: 8,
    max: 7,
    baseCost: 5,
    costScale: 1.74,
    bonus: "xp",
    value: 0.014,
    caption: "A blue-ink boost that turns completed targets into better levels."
  },
  {
    id: "green_stamp",
    name: "Green Stamp",
    title: "Bounty loot",
    theme: "verdant",
    icon: "chest",
    minLevel: 12,
    max: 6,
    baseCost: 7,
    costScale: 1.78,
    bonus: "loot",
    value: 0.012,
    caption: "A lucky stamp that makes loot tables feel more generous."
  },
  {
    id: "violet_stamp",
    name: "Violet Stamp",
    title: "Medal gain",
    theme: "arcane",
    icon: "star",
    minLevel: 18,
    max: 5,
    baseCost: 10,
    costScale: 1.82,
    bonus: "medals",
    value: 0.1,
    caption: "A self-feeding stamp for players who love completing the board."
  }
];

export const seasonTrack = [
  {
    id: "campfire_start",
    points: 40,
    name: "Campfire Start",
    title: "Wake the account track",
    iconItem: "ham",
    reward: { xp: 180, gold: 120, item: ["ham", 3] }
  },
  {
    id: "rook_runner",
    points: 110,
    name: "Rook Runner",
    title: "First real idle loop",
    iconItem: "short_sword",
    reward: { xp: 320, gold: 260, masteryPoints: 1 }
  },
  {
    id: "notice_clerk",
    points: 220,
    name: "Notice Clerk",
    title: "Stamp a town rhythm",
    iconItem: "signet_ring",
    reward: { xp: 520, gold: 420, writs: 2 }
  },
  {
    id: "bazaar_spark",
    points: 380,
    name: "Bazaar Spark",
    title: "Turn loot into movement",
    iconItem: "gold",
    reward: { xp: 780, gold: 760, item: ["health_potion", 2] }
  },
  {
    id: "route_scout",
    points: 620,
    name: "Route Scout",
    title: "Let the world tick",
    iconItem: "oak_log",
    reward: { xp: 1120, gold: 1100, item: ["mana_potion", 2] }
  },
  {
    id: "charm_reader",
    points: 920,
    name: "Charm Reader",
    title: "Study the creatures",
    iconItem: "blank_rune",
    reward: { xp: 1600, gold: 1500, charmPoints: 3 }
  },
  {
    id: "vault_climber",
    points: 1280,
    name: "Vault Climber",
    title: "Build a proper account",
    iconItem: "crystal_shard",
    reward: { xp: 2200, gold: 2400, masteryPoints: 1, writs: 3 }
  },
  {
    id: "season_champion",
    points: 1780,
    name: "Season Champion",
    title: "A bright idle legend",
    iconItem: "royal_helmet",
    reward: { xp: 3600, gold: 4200, item: ["crystal_shard", 4], charmPoints: 5 }
  }
];

export const milestoneMissions = [
  {
    id: "first_bloodline",
    name: "First Bloodline",
    title: "Start the combat ledger",
    theme: "crimson",
    icon: "sword",
    stat: "kills",
    target: 25,
    reward: { xp: 240, gold: 160, momentum: 35 }
  },
  {
    id: "steady_hunter",
    name: "Steady Hunter",
    title: "Keep the hunt running",
    theme: "ember",
    icon: "bolt",
    stat: "kills",
    target: 150,
    reward: { xp: 900, gold: 620, momentum: 90, sparks: 35 }
  },
  {
    id: "warm_streak",
    name: "Warm Streak",
    title: "Hold a clean kill chain",
    theme: "sunrise",
    icon: "sun",
    stat: "bestStreak",
    target: 20,
    reward: { xp: 720, gold: 480, momentum: 120 }
  },
  {
    id: "hot_streak",
    name: "Hot Streak",
    title: "Push into the hot tier",
    theme: "gold",
    icon: "spark",
    stat: "bestStreak",
    target: 50,
    reward: { xp: 1800, gold: 1400, momentum: 240, sparks: 80 }
  },
  {
    id: "rook_leveler",
    name: "Rook Leveler",
    title: "Build a sturdier character",
    theme: "verdant",
    icon: "crown",
    stat: "level",
    target: 10,
    reward: { xp: 640, gold: 520, masteryPoints: 1 }
  },
  {
    id: "guild_regular",
    name: "Guild Regular",
    title: "Reach a proper account pace",
    theme: "aqua",
    icon: "shield",
    stat: "level",
    target: 25,
    reward: { xp: 2200, gold: 2400, masteryPoints: 2, charmPoints: 3 }
  },
  {
    id: "gold_packer",
    name: "Gold Packer",
    title: "Loot enough coins to matter",
    theme: "gold",
    icon: "coin",
    stat: "goldLooted",
    target: 5000,
    reward: { xp: 1100, gold: 1800, writs: 3 }
  },
  {
    id: "bag_glitter",
    name: "Bag Glitter",
    title: "Make loot drops part of the loop",
    theme: "candy",
    icon: "chest",
    stat: "lootStacks",
    target: 30,
    reward: { xp: 1300, gold: 900, item: ["crystal_shard", 2], sparks: 45 }
  },
  {
    id: "town_builder",
    name: "Town Builder",
    title: "Buy permanent town power",
    theme: "midnight",
    icon: "hammer",
    stat: "upgradeRanks",
    target: 5,
    reward: { xp: 1500, gold: 1500, masteryPoints: 1 }
  },
  {
    id: "rhythm_tuner",
    name: "Rhythm Tuner",
    title: "Tune combat technique ranks",
    theme: "crimson",
    icon: "bolt",
    stat: "rhythmRanks",
    target: 3,
    reward: { xp: 1250, gold: 900, sparks: 120 }
  },
  {
    id: "momentum_engineer",
    name: "Momentum Engineer",
    title: "Buy momentum perks",
    theme: "ember",
    icon: "spark",
    stat: "momentumRanks",
    target: 3,
    reward: { xp: 1550, gold: 1200, momentum: 220 }
  },
  {
    id: "systems_curator",
    name: "Systems Curator",
    title: "Wake up the account-wide labs",
    theme: "arcane",
    icon: "gem",
    stat: "systemsRanks",
    target: 12,
    reward: { xp: 3200, gold: 3600, masteryPoints: 2, charmPoints: 5, momentum: 300, sparks: 150 }
  }
];

export const dailyRewardTrack = [
  {
    id: "day_1",
    label: "Day 1",
    title: "Warm Start",
    iconItem: "ham",
    reward: { xp: 120, gold: 100, item: ["ham", 3] }
  },
  {
    id: "day_2",
    label: "Day 2",
    title: "Potion Drop",
    iconItem: "health_potion",
    reward: { xp: 180, gold: 160, item: ["health_potion", 2] }
  },
  {
    id: "day_3",
    label: "Day 3",
    title: "Mana Cache",
    iconItem: "mana_potion",
    reward: { xp: 260, gold: 220, item: ["mana_potion", 2] }
  },
  {
    id: "day_4",
    label: "Day 4",
    title: "Board Writ",
    iconItem: "signet_ring",
    reward: { xp: 360, gold: 320, writs: 2 }
  },
  {
    id: "day_5",
    label: "Day 5",
    title: "Rune Parcel",
    iconItem: "blank_rune",
    reward: { xp: 520, gold: 480, item: ["blank_rune", 4] }
  },
  {
    id: "day_6",
    label: "Day 6",
    title: "Guild Lesson",
    iconItem: "wooden_shield",
    reward: { xp: 760, gold: 700, masteryPoints: 1 }
  },
  {
    id: "day_7",
    label: "Day 7",
    title: "Champion Chest",
    iconItem: "crystal_shard",
    reward: { xp: 1200, gold: 1400, item: ["crystal_shard", 3], charmPoints: 3, writs: 3 }
  }
];

export const boostLab = [
  {
    id: "battle_frenzy",
    name: "Battle Frenzy",
    theme: "crimson",
    iconItem: "short_sword",
    duration: 1800,
    cost: { gold: 420, writs: 1 },
    bonus: "damage",
    value: 0.08,
    effect: "Damage +8% for 30 minutes."
  },
  {
    id: "gold_surge",
    name: "Gold Surge",
    theme: "gold",
    iconItem: "gold",
    duration: 2400,
    cost: { gold: 560, writs: 1 },
    bonus: "gold",
    value: 0.10,
    effect: "Gold gains +10% for 40 minutes."
  },
  {
    id: "wisdom_lantern",
    name: "Wisdom Lantern",
    theme: "arcane",
    iconItem: "blank_rune",
    duration: 2400,
    cost: { gold: 620, writs: 2 },
    bonus: "xp",
    value: 0.08,
    effect: "XP gains +8% for 40 minutes."
  },
  {
    id: "lucky_compass",
    name: "Lucky Compass",
    theme: "aqua",
    iconItem: "crystal_shard",
    duration: 1800,
    cost: { gold: 720, writs: 2 },
    bonus: "loot",
    value: 0.09,
    effect: "Loot chance +9% for 30 minutes."
  },
  {
    id: "route_beacon",
    name: "Route Beacon",
    theme: "verdant",
    iconItem: "oak_log",
    duration: 2700,
    cost: { gold: 680, writs: 2 },
    bonus: "routeSpeed",
    value: 0.12,
    effect: "Expedition route speed +12% for 45 minutes."
  },
  {
    id: "crafting_spark",
    name: "Crafting Spark",
    theme: "ember",
    iconItem: "iron_ore",
    duration: 2700,
    cost: { gold: 640, writs: 2 },
    bonus: "craftSpeed",
    value: 0.10,
    effect: "Crafting and activity speed +10% for 45 minutes."
  }
];

export const catalystNodes = [
  {
    id: "ember_core",
    name: "Ember Core",
    theme: "crimson",
    iconItem: "demon_essence",
    max: 8,
    minLevel: 5,
    bonus: "damage",
    value: 0.018,
    baseCost: 650,
    costScale: 1.72,
    items: { demon_essence: 1 },
    effect: "Damage +1.8% per rank."
  },
  {
    id: "coin_prism",
    name: "Coin Prism",
    theme: "gold",
    iconItem: "gold",
    max: 8,
    minLevel: 4,
    bonus: "gold",
    value: 0.018,
    baseCost: 520,
    costScale: 1.68,
    items: { blank_rune: 1 },
    effect: "Gold gains +1.8% per rank."
  },
  {
    id: "tide_lens",
    name: "Tide Lens",
    theme: "aqua",
    iconItem: "crystal_shard",
    max: 7,
    minLevel: 7,
    bonus: "loot",
    value: 0.015,
    baseCost: 860,
    costScale: 1.78,
    items: { crystal_shard: 1 },
    effect: "Loot chance +1.5% per rank."
  },
  {
    id: "rune_capacitor",
    name: "Rune Capacitor",
    theme: "arcane",
    iconItem: "blank_rune",
    max: 7,
    minLevel: 10,
    bonus: "spellPower",
    value: 0.016,
    baseCost: 980,
    costScale: 1.8,
    items: { blank_rune: 2, crystal_shard: 1 },
    effect: "Spell and rune power +1.6% per rank."
  },
  {
    id: "labor_bloom",
    name: "Labor Bloom",
    theme: "verdant",
    iconItem: "oak_log",
    max: 8,
    minLevel: 6,
    bonus: "craftSpeed",
    value: 0.02,
    baseCost: 720,
    costScale: 1.7,
    items: { oak_log: 4, iron_ore: 3 },
    effect: "Activities and crafting +2% faster per rank."
  },
  {
    id: "route_compass",
    name: "Route Compass",
    theme: "sunrise",
    iconItem: "oak_log",
    max: 6,
    minLevel: 8,
    bonus: "routeSpeed",
    value: 0.025,
    baseCost: 900,
    costScale: 1.76,
    items: { oak_log: 5, crystal_shard: 1 },
    effect: "Expedition route speed +2.5% per rank."
  },
  {
    id: "guardian_matrix",
    name: "Guardian Matrix",
    theme: "steel",
    iconItem: "iron_ore",
    max: 8,
    minLevel: 9,
    bonus: "armor",
    value: 0.016,
    baseCost: 820,
    costScale: 1.72,
    items: { iron_ore: 6 },
    effect: "Armor mitigation +1.6% per rank."
  },
  {
    id: "phoenix_lattice",
    name: "Phoenix Lattice",
    theme: "ember",
    iconItem: "phoenix_feather",
    max: 5,
    minLevel: 22,
    bonus: "hp",
    value: 14,
    baseCost: 2600,
    costScale: 1.9,
    items: { phoenix_feather: 1, demon_essence: 2 },
    effect: "Max HP +14 per rank."
  }
];

export const fortuneWheelCooldown = 900;

export const fortuneWheelSegments = [
  {
    id: "gold_rush",
    name: "Gold Rush",
    theme: "gold",
    iconItem: "gold",
    weight: 22,
    reward: { gold: 420 },
    caption: "A bright pile of gold."
  },
  {
    id: "xp_spark",
    name: "XP Spark",
    theme: "arcane",
    iconItem: "blank_rune",
    weight: 20,
    reward: { xp: 650 },
    caption: "A quick lesson from the wheel."
  },
  {
    id: "supply_bundle",
    name: "Supply Bundle",
    theme: "verdant",
    iconItem: "health_potion",
    weight: 16,
    reward: { item: ["health_potion", 3] },
    caption: "Potions packed for the next hunt."
  },
  {
    id: "rune_bundle",
    name: "Rune Bundle",
    theme: "aqua",
    iconItem: "blank_rune",
    weight: 14,
    reward: { item: ["blank_rune", 4] },
    caption: "Blank runes for crafting and magic."
  },
  {
    id: "board_writs",
    name: "Board Writs",
    theme: "sunrise",
    iconItem: "signet_ring",
    weight: 10,
    reward: { writs: 2 },
    caption: "Fresh writs for the Boost Lab."
  },
  {
    id: "crystal_cache",
    name: "Crystal Cache",
    theme: "aqua",
    iconItem: "crystal_shard",
    weight: 8,
    reward: { item: ["crystal_shard", 2] },
    caption: "Rare catalyst fuel."
  },
  {
    id: "mastery_flash",
    name: "Mastery Flash",
    theme: "crimson",
    iconItem: "short_sword",
    weight: 6,
    reward: { masteryPoints: 1 },
    caption: "One permanent mastery point."
  },
  {
    id: "jackpot_orb",
    name: "Jackpot Orb",
    theme: "ember",
    iconItem: "chaos_orb",
    weight: 4,
    reward: { gold: 1600, xp: 1800, item: ["chaos_orb", 1], writs: 3 },
    caption: "Gold, XP, writs, and a chaos orb."
  }
];

export const alchemyBrews = [
  {
    id: "red_brew",
    name: "Red Brew",
    theme: "crimson",
    iconItem: "healing_herb",
    minLevel: 1,
    skillLevel: 1,
    duration: 90,
    xp: 45,
    cost: { gold: 35, items: { healing_herb: 2 } },
    reward: { item: ["health_potion", 2] },
    effect: "Brews health potions from herbs."
  },
  {
    id: "blue_distillate",
    name: "Blue Distillate",
    theme: "aqua",
    iconItem: "mana_potion",
    minLevel: 4,
    skillLevel: 3,
    duration: 150,
    xp: 80,
    cost: { gold: 75, items: { healing_herb: 2, blank_rune: 1 } },
    reward: { item: ["mana_potion", 2] },
    effect: "Distills mana potions for longer hunts."
  },
  {
    id: "haste_tonic",
    name: "Haste Tonic",
    theme: "verdant",
    iconItem: "oak_log",
    minLevel: 8,
    skillLevel: 5,
    duration: 240,
    xp: 130,
    cost: { gold: 160, items: { healing_herb: 4, oak_log: 2 } },
    reward: { buff: "haste", buffSeconds: 420 },
    effect: "Applies Haste for 7 minutes."
  },
  {
    id: "stoneskin_phial",
    name: "Stoneskin Phial",
    theme: "steel",
    iconItem: "iron_ore",
    minLevel: 12,
    skillLevel: 8,
    duration: 360,
    xp: 210,
    cost: { gold: 260, items: { healing_herb: 5, iron_ore: 4 } },
    reward: { buff: "stoneSkin", buffSeconds: 480 },
    effect: "Applies Stone Skin for 8 minutes."
  },
  {
    id: "rage_elixir",
    name: "Rage Elixir",
    theme: "ember",
    iconItem: "demon_essence",
    minLevel: 18,
    skillLevel: 12,
    duration: 520,
    xp: 360,
    cost: { gold: 520, items: { healing_herb: 8, demon_essence: 1 } },
    reward: { buff: "bloodRage", buffSeconds: 360 },
    effect: "Applies Blood Rage for 6 minutes."
  },
  {
    id: "writ_ink",
    name: "Writ Ink",
    theme: "sunrise",
    iconItem: "signet_ring",
    minLevel: 16,
    skillLevel: 10,
    duration: 420,
    xp: 290,
    cost: { gold: 440, items: { healing_herb: 6, blank_rune: 3 } },
    reward: { writs: 2 },
    effect: "Produces writs for Boost Lab fuel."
  },
  {
    id: "crystal_serum",
    name: "Crystal Serum",
    theme: "arcane",
    iconItem: "crystal_shard",
    minLevel: 24,
    skillLevel: 16,
    duration: 720,
    xp: 620,
    cost: { gold: 900, items: { healing_herb: 10, crystal_shard: 2 } },
    reward: { xp: 1800, charmPoints: 2 },
    effect: "Rewards XP and charm points."
  },
  {
    id: "chaos_infuser",
    name: "Chaos Infuser",
    theme: "crimson",
    iconItem: "chaos_orb",
    minLevel: 36,
    skillLevel: 24,
    duration: 1200,
    xp: 1200,
    cost: { gold: 2100, items: { healing_herb: 18, chaos_orb: 1 } },
    reward: { masteryPoints: 1, gold: 2600, writs: 3 },
    effect: "High-end brew with mastery, gold, and writs."
  }
];

export const arenaTrials = [
  {
    id: "rook_rush",
    name: "Rook Rush",
    theme: "verdant",
    iconItem: "short_sword",
    minLevel: 3,
    duration: 180,
    max: 8,
    baseCost: 120,
    costScale: 1.48,
    costItems: { rat_tail: 3 },
    reward: { xp: 360, gold: 180, item: ["health_potion", 1] },
    bonus: "damage",
    value: 0.006,
    effect: "Damage +0.6% per rank."
  },
  {
    id: "coin_melee",
    name: "Coin Melee",
    theme: "gold",
    iconItem: "gold",
    minLevel: 6,
    duration: 300,
    max: 8,
    baseCost: 260,
    costScale: 1.54,
    costItems: { orc_tooth: 2 },
    reward: { xp: 520, gold: 520 },
    bonus: "gold",
    value: 0.007,
    effect: "Gold gains +0.7% per rank."
  },
  {
    id: "arcane_duel",
    name: "Arcane Duel",
    theme: "arcane",
    iconItem: "blank_rune",
    minLevel: 10,
    duration: 420,
    max: 7,
    baseCost: 520,
    costScale: 1.62,
    costItems: { blank_rune: 2 },
    reward: { xp: 900, item: ["blank_rune", 2] },
    bonus: "spellPower",
    value: 0.008,
    effect: "Spell and rune power +0.8% per rank."
  },
  {
    id: "treasure_clash",
    name: "Treasure Clash",
    theme: "aqua",
    iconItem: "crystal_shard",
    minLevel: 15,
    duration: 600,
    max: 7,
    baseCost: 880,
    costScale: 1.68,
    costItems: { minotaur_horn: 3 },
    reward: { xp: 1350, gold: 950, writs: 1 },
    bonus: "loot",
    value: 0.006,
    effect: "Loot chance +0.6% per rank."
  },
  {
    id: "guardian_round",
    name: "Guardian Round",
    theme: "steel",
    iconItem: "iron_ore",
    minLevel: 22,
    duration: 780,
    max: 7,
    baseCost: 1350,
    costScale: 1.7,
    costItems: { iron_ore: 8, ghoul_dust: 2 },
    reward: { xp: 2200, gold: 1300 },
    bonus: "armor",
    value: 0.007,
    effect: "Armor mitigation +0.7% per rank."
  },
  {
    id: "champion_gauntlet",
    name: "Champion Gauntlet",
    theme: "crimson",
    iconItem: "chaos_orb",
    minLevel: 34,
    duration: 1200,
    max: 5,
    baseCost: 2600,
    costScale: 1.82,
    costItems: { demon_essence: 2, crystal_shard: 2 },
    reward: { xp: 5200, gold: 3600, masteryPoints: 1 },
    bonus: "xp",
    value: 0.008,
    effect: "XP gains +0.8% per rank."
  }
];

export const cardAlbumPack = {
  cost: { gold: 360, items: { blank_rune: 1 } },
  size: 3,
  dustPerDuplicate: 2
};

export const cardAlbumCards = [
  {
    id: "rat_hustle",
    name: "Rat Hustle",
    theme: "verdant",
    rarity: "common",
    monsterId: "rat",
    max: 5,
    copiesPerRank: 2,
    dustPerRank: 1,
    bonus: "gold",
    value: 0.003,
    caption: "Small paws, quick pockets."
  },
  {
    id: "spider_silk",
    name: "Silk Ambush",
    theme: "aqua",
    rarity: "common",
    monsterId: "spider",
    max: 5,
    copiesPerRank: 2,
    dustPerRank: 1,
    bonus: "loot",
    value: 0.003,
    caption: "A sticky little loot charm."
  },
  {
    id: "orc_charge",
    name: "Orc Charge",
    theme: "crimson",
    rarity: "uncommon",
    monsterId: "orc",
    max: 5,
    copiesPerRank: 3,
    dustPerRank: 2,
    bonus: "damage",
    value: 0.004,
    caption: "A rough card with sharper edges."
  },
  {
    id: "minotaur_guard",
    name: "Minotaur Guard",
    theme: "steel",
    rarity: "uncommon",
    monsterId: "minotaur",
    max: 5,
    copiesPerRank: 3,
    dustPerRank: 2,
    bonus: "armor",
    value: 0.004,
    caption: "Heavy horns, heavier stance."
  },
  {
    id: "vampire_lore",
    name: "Vampire Lore",
    theme: "arcane",
    rarity: "rare",
    monsterId: "vampire",
    max: 4,
    copiesPerRank: 4,
    dustPerRank: 4,
    bonus: "xp",
    value: 0.005,
    caption: "A silver-edged lesson in survival."
  },
  {
    id: "dragon_heat",
    name: "Dragon Heat",
    theme: "ember",
    rarity: "rare",
    monsterId: "dragon",
    max: 4,
    copiesPerRank: 4,
    dustPerRank: 4,
    bonus: "spellPower",
    value: 0.005,
    caption: "The ink is warm to the touch."
  },
  {
    id: "hydra_bloom",
    name: "Hydra Bloom",
    theme: "verdant",
    rarity: "epic",
    monsterId: "hydra",
    max: 3,
    copiesPerRank: 5,
    dustPerRank: 8,
    bonus: "craftSpeed",
    value: 0.008,
    caption: "Three heads arguing over faster work."
  },
  {
    id: "warlock_script",
    name: "Warlock Script",
    theme: "arcane",
    rarity: "epic",
    monsterId: "warlock",
    max: 3,
    copiesPerRank: 5,
    dustPerRank: 8,
    bonus: "mana",
    value: 12,
    caption: "A spell note that hums in your pack."
  },
  {
    id: "behemoth_plate",
    name: "Behemoth Plate",
    theme: "steel",
    rarity: "legendary",
    monsterId: "behemoth",
    max: 2,
    copiesPerRank: 6,
    dustPerRank: 14,
    bonus: "hp",
    value: 18,
    caption: "Almost too heavy for an album page."
  },
  {
    id: "phoenix_glow",
    name: "Phoenix Glow",
    theme: "sunrise",
    rarity: "legendary",
    monsterId: "phoenix",
    max: 2,
    copiesPerRank: 6,
    dustPerRank: 14,
    bonus: "loot",
    value: 0.012,
    caption: "The page briefly catches fire."
  }
];

export const researchProjects = [
  {
    id: "rune_calculus",
    name: "Rune Calculus",
    theme: "arcane",
    iconItem: "blank_rune",
    minLevel: 4,
    duration: 240,
    max: 6,
    baseCost: 260,
    costScale: 1.55,
    costItems: { blank_rune: 2 },
    reward: { xp: 420 },
    bonus: "spellPower",
    value: 0.006,
    effect: "Spell and rune power +0.6% per rank."
  },
  {
    id: "loot_magnetism",
    name: "Loot Magnetism",
    theme: "aqua",
    iconItem: "crystal_shard",
    minLevel: 8,
    duration: 420,
    max: 6,
    baseCost: 520,
    costScale: 1.62,
    costItems: { crystal_shard: 1 },
    reward: { gold: 500, writs: 1 },
    bonus: "loot",
    value: 0.005,
    effect: "Loot chance +0.5% per rank."
  },
  {
    id: "combat_geometry",
    name: "Combat Geometry",
    theme: "crimson",
    iconItem: "short_sword",
    minLevel: 10,
    duration: 480,
    max: 6,
    baseCost: 650,
    costScale: 1.65,
    costItems: { iron_ore: 4 },
    reward: { xp: 900 },
    bonus: "damage",
    value: 0.006,
    effect: "Weapon damage +0.6% per rank."
  },
  {
    id: "efficient_routes",
    name: "Efficient Routes",
    theme: "sunrise",
    iconItem: "oak_log",
    minLevel: 12,
    duration: 540,
    max: 5,
    baseCost: 780,
    costScale: 1.68,
    costItems: { oak_log: 6, blank_rune: 1 },
    reward: { gold: 900 },
    bonus: "routeSpeed",
    value: 0.012,
    effect: "Expedition speed +1.2% per rank."
  },
  {
    id: "workshop_theory",
    name: "Workshop Theory",
    theme: "verdant",
    iconItem: "healing_herb",
    minLevel: 16,
    duration: 720,
    max: 5,
    baseCost: 1100,
    costScale: 1.72,
    costItems: { healing_herb: 8, iron_ore: 4 },
    reward: { item: ["crystal_shard", 1] },
    bonus: "craftSpeed",
    value: 0.01,
    effect: "Crafting and gathering speed +1% per rank."
  },
  {
    id: "vital_matrices",
    name: "Vital Matrices",
    theme: "steel",
    iconItem: "phoenix_feather",
    minLevel: 26,
    duration: 1200,
    max: 4,
    baseCost: 2200,
    costScale: 1.85,
    costItems: { crystal_shard: 2, demon_essence: 1 },
    reward: { masteryPoints: 1 },
    bonus: "hp",
    value: 12,
    effect: "Maximum HP +12 per rank."
  }
];

export const GARDEN_PLOT_COUNT = 4;

export const gardenSeeds = [
  {
    id: "sunleaf",
    name: "Sunleaf Patch",
    theme: "sunrise",
    iconItem: "healing_herb",
    minLevel: 3,
    duration: 180,
    max: 10,
    cost: { gold: 120, items: { healing_herb: 2 } },
    reward: { xp: 160, gold: 90 },
    bonus: "hp",
    value: 4,
    caption: "Warm leaves that harden your morning routine."
  },
  {
    id: "runevine",
    name: "Runevine",
    theme: "arcane",
    iconItem: "blank_rune",
    minLevel: 6,
    duration: 300,
    max: 8,
    cost: { gold: 240, items: { blank_rune: 2, oak_log: 2 } },
    reward: { xp: 300 },
    bonus: "spellPower",
    value: 0.004,
    caption: "A crawling vine that writes tiny spell notes."
  },
  {
    id: "coinblossom",
    name: "Coinblossom",
    theme: "gold",
    iconItem: "crystal_shard",
    minLevel: 10,
    duration: 420,
    max: 8,
    cost: { gold: 420, items: { crystal_shard: 1 } },
    reward: { gold: 760, writs: 1 },
    bonus: "gold",
    value: 0.004,
    caption: "Petals ring softly when the market is kind."
  },
  {
    id: "ironroot",
    name: "Ironroot",
    theme: "steel",
    iconItem: "iron_ore",
    minLevel: 14,
    duration: 540,
    max: 7,
    cost: { gold: 640, items: { iron_ore: 6, oak_log: 4 } },
    reward: { xp: 720, item: ["iron_ore", 2] },
    bonus: "armor",
    value: 0.005,
    caption: "Roots grip the earth like a shield wall."
  },
  {
    id: "embercap",
    name: "Embercap",
    theme: "ember",
    iconItem: "demon_essence",
    minLevel: 20,
    duration: 780,
    max: 6,
    cost: { gold: 980, items: { demon_essence: 1, healing_herb: 6 } },
    reward: { xp: 1300, gold: 900 },
    bonus: "damage",
    value: 0.006,
    caption: "A smoky cap that makes every strike feel hotter."
  },
  {
    id: "phoenix_orchid",
    name: "Phoenix Orchid",
    theme: "candy",
    iconItem: "phoenix_feather",
    minLevel: 32,
    duration: 1260,
    max: 5,
    cost: { gold: 1800, items: { phoenix_feather: 1, crystal_shard: 2 } },
    reward: { masteryPoints: 1 },
    bonus: "loot",
    value: 0.008,
    caption: "The flower burns down and blooms richer."
  }
];

export const soulNodes = [
  {
    id: "ember_heart",
    name: "Ember Heart",
    theme: "ember",
    iconItem: "health_potion",
    minLevel: 3,
    max: 10,
    baseCost: 14,
    costScale: 1.42,
    bonus: "hp",
    value: 5,
    caption: "A warmer pulse after every fight."
  },
  {
    id: "gilded_echo",
    name: "Gilded Echo",
    theme: "gold",
    iconItem: "crystal_shard",
    minLevel: 5,
    max: 10,
    baseCost: 22,
    costScale: 1.46,
    bonus: "gold",
    value: 0.004,
    caption: "Gold hears your name a little louder."
  },
  {
    id: "predator_focus",
    name: "Predator Focus",
    theme: "crimson",
    iconItem: "short_sword",
    minLevel: 8,
    max: 9,
    baseCost: 34,
    costScale: 1.52,
    bonus: "damage",
    value: 0.005,
    caption: "The next swing starts before doubt does."
  },
  {
    id: "deep_pockets",
    name: "Deep Pockets",
    theme: "aqua",
    iconItem: "crystal_shard",
    minLevel: 10,
    max: 8,
    baseCost: 48,
    costScale: 1.56,
    bonus: "loot",
    value: 0.005,
    caption: "A quiet pull toward better drops."
  },
  {
    id: "warding_ash",
    name: "Warding Ash",
    theme: "steel",
    iconItem: "iron_ore",
    minLevel: 14,
    max: 8,
    baseCost: 62,
    costScale: 1.58,
    bonus: "armor",
    value: 0.005,
    caption: "Old fights settle into a second skin."
  },
  {
    id: "arcane_afterglow",
    name: "Arcane Afterglow",
    theme: "arcane",
    iconItem: "blank_rune",
    minLevel: 18,
    max: 7,
    baseCost: 84,
    costScale: 1.62,
    bonus: "spellPower",
    value: 0.006,
    caption: "Spent souls leave bright spell residue."
  },
  {
    id: "restless_hands",
    name: "Restless Hands",
    theme: "verdant",
    iconItem: "oak_log",
    minLevel: 22,
    max: 7,
    baseCost: 105,
    costScale: 1.65,
    bonus: "craftSpeed",
    value: 0.006,
    caption: "Work keeps moving even when you look away."
  },
  {
    id: "starved_orbit",
    name: "Starved Orbit",
    theme: "candy",
    iconItem: "chaos_orb",
    minLevel: 30,
    max: 6,
    baseCost: 150,
    costScale: 1.72,
    bonus: "xp",
    value: 0.006,
    caption: "Every victory bends into more experience."
  }
];

export const treasureChests = [
  {
    id: "rook_cache",
    name: "Rook Cache",
    theme: "verdant",
    iconItem: "health_potion",
    minLevel: 1,
    cost: 12,
    max: 12,
    bonus: "hp",
    value: 3,
    caption: "A starter cache packed with practical scraps.",
    rewards: [
      { type: "gold", min: 80, max: 170, weight: 36 },
      { type: "xp", min: 120, max: 260, weight: 30 },
      { type: "item", itemId: "health_potion", min: 1, max: 3, weight: 18 },
      { type: "item", itemId: "blank_rune", min: 1, max: 3, weight: 14 },
      { type: "essence", min: 6, max: 12, weight: 8 }
    ]
  },
  {
    id: "gilded_strongbox",
    name: "Gilded Strongbox",
    theme: "gold",
    iconItem: "crystal_shard",
    minLevel: 8,
    cost: 28,
    max: 10,
    bonus: "gold",
    value: 0.004,
    caption: "Heavy hinges, louder coins, better luck.",
    rewards: [
      { type: "gold", min: 420, max: 920, weight: 34 },
      { type: "xp", min: 520, max: 980, weight: 20 },
      { type: "writs", min: 1, max: 2, weight: 14 },
      { type: "item", itemId: "crystal_shard", min: 1, max: 2, weight: 12 },
      { type: "essence", min: 18, max: 34, weight: 10 }
    ]
  },
  {
    id: "arcane_coffer",
    name: "Arcane Coffer",
    theme: "arcane",
    iconItem: "blank_rune",
    minLevel: 14,
    cost: 46,
    max: 9,
    bonus: "spellPower",
    value: 0.005,
    caption: "The lock clicks in syllables you almost know.",
    rewards: [
      { type: "xp", min: 900, max: 1700, weight: 28 },
      { type: "item", itemId: "fireball_rune", min: 1, max: 3, weight: 18 },
      { type: "item", itemId: "intense_healing_rune", min: 1, max: 2, weight: 14 },
      { type: "item", itemId: "warlock_rune", min: 1, max: 1, weight: 8 },
      { type: "masteryPoints", min: 1, max: 1, weight: 3 }
    ]
  },
  {
    id: "warrior_reliquary",
    name: "Warrior Reliquary",
    theme: "crimson",
    iconItem: "short_sword",
    minLevel: 20,
    cost: 70,
    max: 8,
    bonus: "damage",
    value: 0.006,
    caption: "A red-lit reliquary humming with old duels.",
    rewards: [
      { type: "gold", min: 1100, max: 2300, weight: 24 },
      { type: "xp", min: 1500, max: 2800, weight: 24 },
      { type: "item", itemId: "crystal_sword", min: 1, max: 1, weight: 5 },
      { type: "item", itemId: "dragon_scale", min: 1, max: 3, weight: 14 },
      { type: "essence", min: 34, max: 64, weight: 14 }
    ]
  },
  {
    id: "deep_vault",
    name: "Deep Vault",
    theme: "aqua",
    iconItem: "frost_core",
    minLevel: 28,
    cost: 105,
    max: 7,
    bonus: "loot",
    value: 0.007,
    caption: "Cold treasure, rare shine, expensive silence.",
    rewards: [
      { type: "gold", min: 2200, max: 4700, weight: 22 },
      { type: "xp", min: 2800, max: 5200, weight: 20 },
      { type: "item", itemId: "frost_core", min: 1, max: 2, weight: 12 },
      { type: "item", itemId: "chaos_orb", min: 1, max: 1, weight: 5 },
      { type: "masteryPoints", min: 1, max: 1, weight: 4 }
    ]
  },
  {
    id: "phoenix_casket",
    name: "Phoenix Casket",
    theme: "candy",
    iconItem: "phoenix_feather",
    minLevel: 38,
    cost: 150,
    max: 6,
    bonus: "xp",
    value: 0.007,
    caption: "It opens like sunrise and closes like thunder.",
    rewards: [
      { type: "gold", min: 4200, max: 8200, weight: 20 },
      { type: "xp", min: 5600, max: 9800, weight: 22 },
      { type: "item", itemId: "phoenix_feather", min: 1, max: 1, weight: 8 },
      { type: "item", itemId: "sudden_death_rune", min: 1, max: 2, weight: 10 },
      { type: "masteryPoints", min: 1, max: 2, weight: 4 }
    ]
  }
];

export const chronicleEntries = [
  {
    id: "first_blood",
    title: "First Blood",
    theme: "crimson",
    icon: "sword",
    requirements: [{ stat: "kills", target: 10, label: "Defeat monsters" }],
    reward: { pages: 2, xp: 180, gold: 90 },
    caption: "The first page smells like iron and torch smoke."
  },
  {
    id: "coin_trail",
    title: "Coin Trail",
    theme: "gold",
    icon: "coin",
    requirements: [{ stat: "goldLooted", target: 1200, label: "Loot gold" }],
    reward: { pages: 2, gold: 420 },
    caption: "Every purse leaves a line in the ledger."
  },
  {
    id: "vault_cracker",
    title: "Vault Cracker",
    theme: "aqua",
    icon: "chest",
    requirements: [{ stat: "vaultOpened", target: 1, label: "Open treasure chests" }],
    reward: { pages: 3, fragments: 18 },
    caption: "A cracked lock makes excellent punctuation."
  },
  {
    id: "soul_script",
    title: "Soul Script",
    theme: "crimson",
    icon: "skull",
    requirements: [{ stat: "soulRanks", target: 1, label: "Awaken soul ranks" }],
    reward: { pages: 3, essence: 18 },
    caption: "The ink moves when you stop looking at it."
  },
  {
    id: "garden_notes",
    title: "Garden Notes",
    theme: "verdant",
    icon: "leaf",
    requirements: [{ stat: "gardenHarvests", target: 2, label: "Harvest garden plots" }],
    reward: { pages: 3, item: ["healing_herb", 6] },
    caption: "Pressed leaves, bright margins, patient power."
  },
  {
    id: "research_margin",
    title: "Research Margin",
    theme: "arcane",
    icon: "spark",
    requirements: [{ stat: "researchCompleted", target: 2, label: "Complete studies" }],
    reward: { pages: 4, xp: 900 },
    caption: "The best notes are written between breakthroughs."
  },
  {
    id: "arena_oath",
    title: "Arena Oath",
    theme: "steel",
    icon: "shield",
    requirements: [{ stat: "arenaVictories", target: 2, label: "Clear arena trials" }],
    reward: { pages: 4, masteryPoints: 1 },
    caption: "A vow made with bruised knuckles."
  },
  {
    id: "collector_leaf",
    title: "Collector Leaf",
    theme: "candy",
    icon: "book",
    requirements: [{ stat: "cardPacks", target: 2, label: "Open card packs" }],
    reward: { pages: 4, writs: 2 },
    caption: "Rare cards leave square shadows in the book."
  },
  {
    id: "rune_margin",
    title: "Rune Margin",
    theme: "arcane",
    icon: "spark",
    requirements: [{ stat: "runesCast", target: 20, label: "Cast runes" }],
    reward: { pages: 5, item: ["blank_rune", 8] },
    caption: "Spellwork annotated in flashes."
  },
  {
    id: "deep_index",
    title: "Deep Index",
    theme: "sunrise",
    icon: "map",
    requirements: [
      { stat: "kills", target: 250, label: "Defeat monsters" },
      { stat: "bestiaryKills", target: 250, label: "Record bestiary kills" }
    ],
    reward: { pages: 6, gold: 3200, masteryPoints: 1 },
    caption: "A thicker chapter for a larger world."
  }
];

export const chronicleNodes = [
  {
    id: "sharp_margins",
    name: "Sharp Margins",
    theme: "crimson",
    icon: "sword",
    max: 8,
    baseCost: 2,
    costScale: 1.45,
    bonus: "damage",
    value: 0.004,
    caption: "Combat notes with dangerous edges."
  },
  {
    id: "gold_leaf",
    name: "Gold Leaf",
    theme: "gold",
    icon: "coin",
    max: 8,
    baseCost: 2,
    costScale: 1.45,
    bonus: "gold",
    value: 0.004,
    caption: "A brighter line under every payout."
  },
  {
    id: "lucky_footnotes",
    name: "Lucky Footnotes",
    theme: "aqua",
    icon: "chest",
    max: 8,
    baseCost: 3,
    costScale: 1.5,
    bonus: "loot",
    value: 0.004,
    caption: "Tiny notes that point toward better drops."
  },
  {
    id: "study_lanterns",
    name: "Study Lanterns",
    theme: "arcane",
    icon: "spark",
    max: 7,
    baseCost: 3,
    costScale: 1.55,
    bonus: "spellPower",
    value: 0.005,
    caption: "Lamp oil mixed with old spell dust."
  },
  {
    id: "work_index",
    name: "Work Index",
    theme: "verdant",
    icon: "leaf",
    max: 7,
    baseCost: 3,
    costScale: 1.55,
    bonus: "craftSpeed",
    value: 0.005,
    caption: "Every recipe finds its page faster."
  },
  {
    id: "living_appendix",
    name: "Living Appendix",
    theme: "sunrise",
    icon: "heart",
    max: 6,
    baseCost: 4,
    costScale: 1.6,
    bonus: "hp",
    value: 8,
    caption: "The appendix beats faintly when opened."
  }
];

export const riftGates = [
  {
    id: "ember_rift",
    name: "Ember Rift",
    theme: "ember",
    iconItem: "fireball_rune",
    minLevel: 5,
    cost: 40,
    duration: 420,
    max: 10,
    bonus: "damage",
    value: 0.08,
    rankBonus: "damage",
    rankValue: 0.003,
    reward: { xp: 420, gold: 220, essence: 10 },
    caption: "A hot tear that makes every strike arrive angry."
  },
  {
    id: "gilded_rift",
    name: "Gilded Rift",
    theme: "gold",
    iconItem: "crystal_shard",
    minLevel: 10,
    cost: 70,
    duration: 600,
    max: 9,
    bonus: "gold",
    value: 0.12,
    rankBonus: "gold",
    rankValue: 0.004,
    reward: { gold: 900, fragments: 24, writs: 1 },
    caption: "Coins drift upward before falling into your hands."
  },
  {
    id: "verdant_rift",
    name: "Verdant Rift",
    theme: "verdant",
    iconItem: "healing_herb",
    minLevel: 14,
    cost: 95,
    duration: 720,
    max: 8,
    bonus: "craftSpeed",
    value: 0.1,
    rankBonus: "craftSpeed",
    rankValue: 0.004,
    reward: { xp: 900, item: ["healing_herb", 8] },
    caption: "The grass grows faster than the clock can argue."
  },
  {
    id: "arcane_rift",
    name: "Arcane Rift",
    theme: "arcane",
    iconItem: "blank_rune",
    minLevel: 20,
    cost: 130,
    duration: 900,
    max: 8,
    bonus: "spellPower",
    value: 0.1,
    rankBonus: "spellPower",
    rankValue: 0.005,
    reward: { xp: 1500, item: ["blank_rune", 10], essence: 22 },
    caption: "A purple split full of spell echoes."
  },
  {
    id: "abyssal_rift",
    name: "Abyssal Rift",
    theme: "crimson",
    iconItem: "chaos_orb",
    minLevel: 32,
    cost: 210,
    duration: 1200,
    max: 6,
    bonus: "loot",
    value: 0.12,
    rankBonus: "loot",
    rankValue: 0.006,
    reward: { xp: 3200, gold: 2400, masteryPoints: 1 },
    caption: "The dark inside it keeps offering better things."
  }
];

export const constellationNodes = [
  {
    id: "blade_star",
    name: "Blade Star",
    theme: "crimson",
    icon: "sword",
    minLevel: 3,
    max: 12,
    baseCost: 28,
    costScale: 1.42,
    bonus: "damage",
    value: 0.004,
    caption: "A red point that sharpens every hit."
  },
  {
    id: "coin_comet",
    name: "Coin Comet",
    theme: "gold",
    icon: "coin",
    minLevel: 5,
    max: 12,
    baseCost: 34,
    costScale: 1.44,
    bonus: "gold",
    value: 0.005,
    caption: "Its tail flickers like falling gold."
  },
  {
    id: "foxfire_luck",
    name: "Foxfire Luck",
    theme: "aqua",
    icon: "chest",
    minLevel: 8,
    max: 10,
    baseCost: 48,
    costScale: 1.48,
    bonus: "loot",
    value: 0.0045,
    caption: "Tiny blue flames point at better drops."
  },
  {
    id: "scholar_moon",
    name: "Scholar Moon",
    theme: "sunrise",
    icon: "book",
    minLevel: 10,
    max: 10,
    baseCost: 56,
    costScale: 1.5,
    bonus: "xp",
    value: 0.0045,
    caption: "A pale moon that makes every lesson stick."
  },
  {
    id: "mana_nebula",
    name: "Mana Nebula",
    theme: "arcane",
    icon: "drop",
    minLevel: 12,
    max: 9,
    baseCost: 72,
    costScale: 1.52,
    bonus: "mana",
    value: 7,
    caption: "Soft violet fog gathers around your spellbook."
  },
  {
    id: "heart_nova",
    name: "Heart Nova",
    theme: "candy",
    icon: "heart",
    minLevel: 14,
    max: 9,
    baseCost: 78,
    costScale: 1.52,
    bonus: "hp",
    value: 9,
    caption: "A warm pulse above the horizon."
  },
  {
    id: "witchlight_orbit",
    name: "Witchlight Orbit",
    theme: "arcane",
    icon: "spark",
    minLevel: 18,
    max: 8,
    baseCost: 115,
    costScale: 1.55,
    bonus: "spellPower",
    value: 0.006,
    caption: "An orbit that makes runes hum brighter."
  },
  {
    id: "harvest_moon",
    name: "Harvest Moon",
    theme: "verdant",
    icon: "leaf",
    minLevel: 20,
    max: 8,
    baseCost: 128,
    costScale: 1.55,
    bonus: "craftSpeed",
    value: 0.006,
    caption: "Every bench, garden, and recipe gets lighter."
  },
  {
    id: "wayfinder_cross",
    name: "Wayfinder Cross",
    theme: "aqua",
    icon: "map",
    minLevel: 24,
    max: 8,
    baseCost: 150,
    costScale: 1.58,
    bonus: "routeSpeed",
    value: 0.006,
    caption: "Caravans steer by it before sunrise."
  },
  {
    id: "bulwark_polaris",
    name: "Bulwark Polaris",
    theme: "midnight",
    icon: "shield",
    minLevel: 28,
    max: 7,
    baseCost: 190,
    costScale: 1.6,
    bonus: "armor",
    value: 0.005,
    caption: "A fixed star with a stubborn shield."
  }
];

export const dreamWeaves = [
  {
    id: "ember_dream",
    name: "Ember Dream",
    theme: "ember",
    icon: "sword",
    minLevel: 6,
    cost: 36,
    duration: 360,
    max: 10,
    bonus: "damage",
    value: 0.07,
    rankBonus: "damage",
    rankValue: 0.0025,
    reward: { xp: 380, gold: 180 },
    caption: "A short red dream where every blade remembers fire."
  },
  {
    id: "gilded_dream",
    name: "Gilded Dream",
    theme: "gold",
    icon: "coin",
    minLevel: 9,
    cost: 58,
    duration: 520,
    max: 9,
    bonus: "gold",
    value: 0.1,
    rankBonus: "gold",
    rankValue: 0.0035,
    reward: { gold: 760, writs: 1 },
    caption: "A bright sleep where coins ring like tiny bells."
  },
  {
    id: "scholar_dream",
    name: "Scholar Dream",
    theme: "sunrise",
    icon: "book",
    minLevel: 12,
    cost: 74,
    duration: 620,
    max: 9,
    bonus: "xp",
    value: 0.08,
    rankBonus: "xp",
    rankValue: 0.003,
    reward: { xp: 1100, fragments: 12 },
    caption: "A golden library where monsters turn into lessons."
  },
  {
    id: "witchlight_dream",
    name: "Witchlight Dream",
    theme: "arcane",
    icon: "spark",
    minLevel: 18,
    cost: 105,
    duration: 760,
    max: 8,
    bonus: "spellPower",
    value: 0.09,
    rankBonus: "spellPower",
    rankValue: 0.004,
    reward: { xp: 1500, item: ["blank_rune", 8], essence: 14 },
    caption: "Violet sparks drift through half-remembered spellwork."
  },
  {
    id: "greenhouse_dream",
    name: "Greenhouse Dream",
    theme: "verdant",
    icon: "leaf",
    minLevel: 22,
    cost: 124,
    duration: 860,
    max: 8,
    bonus: "craftSpeed",
    value: 0.09,
    rankBonus: "craftSpeed",
    rankValue: 0.0035,
    reward: { xp: 1800, item: ["healing_herb", 10] },
    caption: "Tools move by themselves under a soft green moon."
  },
  {
    id: "night_sky_dream",
    name: "Night Sky Dream",
    theme: "midnight",
    icon: "star",
    minLevel: 30,
    cost: 180,
    duration: 1080,
    max: 7,
    bonus: "loot",
    value: 0.1,
    rankBonus: "loot",
    rankValue: 0.0045,
    reward: { xp: 2800, gold: 1800, masteryPoints: 1 },
    caption: "A deep blue dream where better treasures fall upward."
  }
];

export const glyphPatterns = [
  {
    id: "scarlet_edge",
    name: "Scarlet Edge",
    theme: "crimson",
    icon: "sword",
    minLevel: 4,
    max: 12,
    baseCost: 30,
    costScale: 1.42,
    bonus: "damage",
    value: 0.004,
    caption: "A hard red cut pressed into the workshop slate."
  },
  {
    id: "sunlit_script",
    name: "Sunlit Script",
    theme: "sunrise",
    icon: "book",
    minLevel: 6,
    max: 12,
    baseCost: 36,
    costScale: 1.44,
    bonus: "xp",
    value: 0.004,
    caption: "Letters that turn hard fights into better lessons."
  },
  {
    id: "merchant_mark",
    name: "Merchant Mark",
    theme: "gold",
    icon: "coin",
    minLevel: 8,
    max: 11,
    baseCost: 46,
    costScale: 1.46,
    bonus: "gold",
    value: 0.0045,
    caption: "A small golden seal stamped under every payout."
  },
  {
    id: "tidal_luck",
    name: "Tidal Luck",
    theme: "aqua",
    icon: "chest",
    minLevel: 10,
    max: 10,
    baseCost: 58,
    costScale: 1.48,
    bonus: "loot",
    value: 0.0045,
    caption: "Blue ink that pools around better drops."
  },
  {
    id: "violet_focus",
    name: "Violet Focus",
    theme: "arcane",
    icon: "spark",
    minLevel: 14,
    max: 9,
    baseCost: 78,
    costScale: 1.52,
    bonus: "spellPower",
    value: 0.0055,
    caption: "A precise rune that makes spellwork snap awake."
  },
  {
    id: "living_band",
    name: "Living Band",
    theme: "candy",
    icon: "heart",
    minLevel: 16,
    max: 9,
    baseCost: 88,
    costScale: 1.52,
    bonus: "hp",
    value: 8,
    caption: "A warm sigil that beats like a second pulse."
  },
  {
    id: "azure_well",
    name: "Azure Well",
    theme: "arcane",
    icon: "drop",
    minLevel: 18,
    max: 9,
    baseCost: 96,
    costScale: 1.54,
    bonus: "mana",
    value: 7,
    caption: "A quiet blue well under the spellbook margin."
  },
  {
    id: "crafting_loop",
    name: "Crafting Loop",
    theme: "verdant",
    icon: "leaf",
    minLevel: 21,
    max: 8,
    baseCost: 124,
    costScale: 1.56,
    bonus: "craftSpeed",
    value: 0.0055,
    caption: "An efficient loop that guides tired hands."
  },
  {
    id: "caravan_line",
    name: "Caravan Line",
    theme: "aqua",
    icon: "map",
    minLevel: 25,
    max: 8,
    baseCost: 148,
    costScale: 1.58,
    bonus: "routeSpeed",
    value: 0.0055,
    caption: "A thin route mark that bends distance politely."
  },
  {
    id: "obsidian_guard",
    name: "Obsidian Guard",
    theme: "midnight",
    icon: "shield",
    minLevel: 30,
    max: 7,
    baseCost: 190,
    costScale: 1.6,
    bonus: "armor",
    value: 0.0045,
    caption: "A black guard rune that refuses to move."
  }
];

export const museumExhibits = [
  {
    id: "crimson_weapon_case",
    name: "Crimson Weapon Case",
    theme: "crimson",
    icon: "sword",
    minLevel: 5,
    max: 12,
    baseCost: 32,
    costScale: 1.42,
    bonus: "damage",
    value: 0.004,
    caption: "A polished case full of blades with heroic dents."
  },
  {
    id: "golden_taxidermy",
    name: "Golden Taxidermy",
    theme: "gold",
    icon: "coin",
    minLevel: 7,
    max: 12,
    baseCost: 38,
    costScale: 1.44,
    bonus: "gold",
    value: 0.0045,
    caption: "A ridiculous golden exhibit that somehow attracts coins."
  },
  {
    id: "monster_field_notes",
    name: "Monster Field Notes",
    theme: "sunrise",
    icon: "book",
    minLevel: 9,
    max: 11,
    baseCost: 48,
    costScale: 1.46,
    bonus: "xp",
    value: 0.0045,
    caption: "Old notes that make every creature easier to understand."
  },
  {
    id: "lucky_drop_cabinet",
    name: "Lucky Drop Cabinet",
    theme: "aqua",
    icon: "chest",
    minLevel: 12,
    max: 10,
    baseCost: 62,
    costScale: 1.48,
    bonus: "loot",
    value: 0.0045,
    caption: "A cabinet that seems to rattle before rare drops appear."
  },
  {
    id: "arcane_glassware",
    name: "Arcane Glassware",
    theme: "arcane",
    icon: "spark",
    minLevel: 15,
    max: 9,
    baseCost: 82,
    costScale: 1.52,
    bonus: "spellPower",
    value: 0.0055,
    caption: "Glass cases that turn spell echoes into brighter light."
  },
  {
    id: "restoration_wing",
    name: "Restoration Wing",
    theme: "candy",
    icon: "heart",
    minLevel: 17,
    max: 9,
    baseCost: 92,
    costScale: 1.52,
    bonus: "hp",
    value: 8,
    caption: "A gentle exhibit full of warm charms and soft benches."
  },
  {
    id: "mana_fountain",
    name: "Mana Fountain",
    theme: "arcane",
    icon: "drop",
    minLevel: 19,
    max: 9,
    baseCost: 104,
    costScale: 1.54,
    bonus: "mana",
    value: 7,
    caption: "A tiny fountain that spills blue light instead of water."
  },
  {
    id: "artisan_gallery",
    name: "Artisan Gallery",
    theme: "verdant",
    icon: "leaf",
    minLevel: 23,
    max: 8,
    baseCost: 132,
    costScale: 1.56,
    bonus: "craftSpeed",
    value: 0.0055,
    caption: "A gallery of clever tools arranged by clever hands."
  },
  {
    id: "caravan_map_wall",
    name: "Caravan Map Wall",
    theme: "aqua",
    icon: "map",
    minLevel: 26,
    max: 8,
    baseCost: 156,
    costScale: 1.58,
    bonus: "routeSpeed",
    value: 0.0055,
    caption: "Pinned routes, colored string, and a strong sense of direction."
  },
  {
    id: "obsidian_armor_stand",
    name: "Obsidian Armor Stand",
    theme: "midnight",
    icon: "shield",
    minLevel: 31,
    max: 7,
    baseCost: 198,
    costScale: 1.6,
    bonus: "armor",
    value: 0.0045,
    caption: "A dark suit of armor that makes the whole hall feel sturdier."
  }
];

export const festivalEvents = [
  {
    id: "sunlit_melee",
    name: "Sunlit Melee",
    theme: "sunrise",
    icon: "sword",
    minLevel: 4,
    cost: 18,
    duration: 180,
    max: 10,
    bonus: "damage",
    value: 0.08,
    rankBonus: "damage",
    rankValue: 0.0035,
    reward: { xp: 120, gold: [24, 46], tickets: 4 },
    caption: "A bright sparring contest that turns every swing into a small celebration."
  },
  {
    id: "coin_parade",
    name: "Coin Parade",
    theme: "gold",
    icon: "coin",
    minLevel: 6,
    cost: 22,
    duration: 210,
    max: 10,
    bonus: "gold",
    value: 0.1,
    rankBonus: "gold",
    rankValue: 0.0038,
    reward: { xp: 90, gold: [52, 92], tickets: 5 },
    caption: "Lanterns, music, and a suspicious number of dropped coins."
  },
  {
    id: "lucky_lanterns",
    name: "Lucky Lanterns",
    theme: "aqua",
    icon: "chest",
    minLevel: 8,
    cost: 26,
    duration: 240,
    max: 9,
    bonus: "loot",
    value: 0.09,
    rankBonus: "loot",
    rankValue: 0.0035,
    reward: { xp: 130, gold: [34, 70], item: ["crystal_shard", 1], tickets: 5 },
    caption: "A glowing street full of tiny promises and better drops."
  },
  {
    id: "arcane_fireworks",
    name: "Arcane Fireworks",
    theme: "arcane",
    icon: "spark",
    minLevel: 10,
    cost: 30,
    duration: 270,
    max: 9,
    bonus: "spellPower",
    value: 0.11,
    rankBonus: "mana",
    rankValue: 5,
    reward: { xp: 160, gold: [42, 82], item: ["blank_rune", 2], tickets: 6 },
    caption: "Fireworks that make every spell feel louder for a while."
  },
  {
    id: "garden_feast",
    name: "Garden Feast",
    theme: "verdant",
    icon: "leaf",
    minLevel: 13,
    cost: 36,
    duration: 300,
    max: 8,
    bonus: "craftSpeed",
    value: 0.1,
    rankBonus: "craftSpeed",
    rankValue: 0.004,
    reward: { xp: 180, gold: [48, 88], item: ["healing_herb", 3], tickets: 7 },
    caption: "Warm food, loud tables, and faster hands back at the workshop."
  },
  {
    id: "moon_route",
    name: "Moon Route Rally",
    theme: "midnight",
    icon: "map",
    minLevel: 16,
    cost: 44,
    duration: 330,
    max: 8,
    bonus: "routeSpeed",
    value: 0.1,
    rankBonus: "routeSpeed",
    rankValue: 0.004,
    reward: { xp: 210, gold: [60, 104], item: ["dwarven_gear", 1], tickets: 8 },
    caption: "Caravans race under blue banners, and every later route remembers."
  },
  {
    id: "heart_carnival",
    name: "Heart Carnival",
    theme: "candy",
    icon: "heart",
    minLevel: 20,
    cost: 54,
    duration: 360,
    max: 7,
    bonus: "hp",
    value: 32,
    rankBonus: "hp",
    rankValue: 7,
    reward: { xp: 250, gold: [72, 120], item: ["health_potion", 2], tickets: 9 },
    caption: "A loud pink carnival with enough cushions to survive bad decisions."
  },
  {
    id: "shield_masquerade",
    name: "Shield Masquerade",
    theme: "crimson",
    icon: "shield",
    minLevel: 24,
    cost: 66,
    duration: 420,
    max: 7,
    bonus: "armor",
    value: 0.09,
    rankBonus: "armor",
    rankValue: 0.0038,
    reward: { xp: 310, gold: [88, 144], item: ["brass_shield", 1], tickets: 10 },
    caption: "A masked defense drill with brighter costumes than bruises."
  }
];

export const auraStyles = [
  {
    id: "ember_crown",
    name: "Ember Crown",
    theme: "ember",
    icon: "crown",
    minLevel: 5,
    max: 10,
    baseCost: 24,
    costScale: 1.42,
    bonus: "damage",
    value: 0.0035,
    activeBonus: "damage",
    activeValue: 0.05,
    caption: "A warm combat aura that flickers around every brave hit."
  },
  {
    id: "aurora_pulse",
    name: "Aurora Pulse",
    theme: "aqua",
    icon: "spark",
    minLevel: 7,
    max: 10,
    baseCost: 30,
    costScale: 1.44,
    bonus: "xp",
    value: 0.0038,
    activeBonus: "xp",
    activeValue: 0.055,
    caption: "A shifting glow that turns effort into cleaner progress."
  },
  {
    id: "gilded_wake",
    name: "Gilded Wake",
    theme: "gold",
    icon: "coin",
    minLevel: 9,
    max: 10,
    baseCost: 38,
    costScale: 1.46,
    bonus: "gold",
    value: 0.004,
    activeBonus: "gold",
    activeValue: 0.06,
    caption: "A golden trail that makes every payout feel louder."
  },
  {
    id: "tidal_glimmer",
    name: "Tidal Glimmer",
    theme: "aqua",
    icon: "chest",
    minLevel: 12,
    max: 9,
    baseCost: 52,
    costScale: 1.5,
    bonus: "loot",
    value: 0.004,
    activeBonus: "loot",
    activeValue: 0.055,
    caption: "A blue shimmer that gathers around better loot rolls."
  },
  {
    id: "violet_orbit",
    name: "Violet Orbit",
    theme: "arcane",
    icon: "spark",
    minLevel: 15,
    max: 9,
    baseCost: 70,
    costScale: 1.52,
    bonus: "spellPower",
    value: 0.0045,
    activeBonus: "spellPower",
    activeValue: 0.07,
    caption: "A focused violet ring that makes spellwork sparkle harder."
  },
  {
    id: "verdant_breeze",
    name: "Verdant Breeze",
    theme: "verdant",
    icon: "leaf",
    minLevel: 19,
    max: 8,
    baseCost: 92,
    costScale: 1.55,
    bonus: "craftSpeed",
    value: 0.0045,
    activeBonus: "craftSpeed",
    activeValue: 0.065,
    caption: "A practical green wind that nudges tools into rhythm."
  },
  {
    id: "moonlit_trail",
    name: "Moonlit Trail",
    theme: "midnight",
    icon: "moon",
    minLevel: 23,
    max: 8,
    baseCost: 118,
    costScale: 1.58,
    bonus: "routeSpeed",
    value: 0.0045,
    activeBonus: "routeSpeed",
    activeValue: 0.065,
    caption: "A blue road-light that makes distant routes feel closer."
  },
  {
    id: "rose_guard",
    name: "Rose Guard",
    theme: "candy",
    icon: "heart",
    minLevel: 27,
    max: 8,
    baseCost: 146,
    costScale: 1.6,
    bonus: "hp",
    value: 7,
    activeBonus: "hp",
    activeValue: 36,
    caption: "A bright protective aura with a stubborn little heartbeat."
  },
  {
    id: "obsidian_halo",
    name: "Obsidian Halo",
    theme: "midnight",
    icon: "shield",
    minLevel: 32,
    max: 7,
    baseCost: 184,
    costScale: 1.62,
    bonus: "armor",
    value: 0.004,
    activeBonus: "armor",
    activeValue: 0.055,
    caption: "A dark halo that makes incoming blows feel less certain."
  }
];

export const battleRhythms = [
  {
    id: "rapid_lunge",
    name: "Rapid Lunge",
    theme: "crimson",
    icon: "sword",
    minLevel: 4,
    max: 10,
    baseCost: 22,
    costScale: 1.42,
    bonus: "attackSpeed",
    value: 0.003,
    activeBonus: "attackSpeed",
    activeValue: 0.06,
    caption: "A fast opening beat that keeps weapon cooldowns snappy."
  },
  {
    id: "bright_finish",
    name: "Bright Finish",
    theme: "sunrise",
    icon: "spark",
    minLevel: 6,
    max: 10,
    baseCost: 28,
    costScale: 1.44,
    bonus: "xp",
    value: 0.0035,
    activeBonus: "xp",
    activeValue: 0.055,
    caption: "A clean finishing rhythm that turns every fight into sharper lessons."
  },
  {
    id: "coin_clap",
    name: "Coin Clap",
    theme: "gold",
    icon: "coin",
    minLevel: 8,
    max: 10,
    baseCost: 36,
    costScale: 1.46,
    bonus: "gold",
    value: 0.0038,
    activeBonus: "gold",
    activeValue: 0.06,
    caption: "A greedy little beat that makes payouts land with a shine."
  },
  {
    id: "drop_snap",
    name: "Drop Snap",
    theme: "aqua",
    icon: "chest",
    minLevel: 11,
    max: 9,
    baseCost: 48,
    costScale: 1.5,
    bonus: "loot",
    value: 0.0038,
    activeBonus: "loot",
    activeValue: 0.055,
    caption: "A precise snap just before the loot roll."
  },
  {
    id: "spell_meter",
    name: "Spell Meter",
    theme: "arcane",
    icon: "spark",
    minLevel: 14,
    max: 9,
    baseCost: 64,
    costScale: 1.52,
    bonus: "spellPower",
    value: 0.0042,
    activeBonus: "spellPower",
    activeValue: 0.07,
    caption: "A steady casting meter for brighter spell bursts."
  },
  {
    id: "guard_break",
    name: "Guard Break",
    theme: "ember",
    icon: "hammer",
    minLevel: 18,
    max: 8,
    baseCost: 84,
    costScale: 1.55,
    bonus: "damage",
    value: 0.004,
    activeBonus: "damage",
    activeValue: 0.06,
    caption: "A heavy offbeat that pushes through armor and doubt."
  },
  {
    id: "shield_step",
    name: "Shield Step",
    theme: "midnight",
    icon: "shield",
    minLevel: 22,
    max: 8,
    baseCost: 108,
    costScale: 1.58,
    bonus: "armor",
    value: 0.0038,
    activeBonus: "armor",
    activeValue: 0.055,
    caption: "A quiet defensive step that makes bad hits less dramatic."
  },
  {
    id: "workshop_tap",
    name: "Workshop Tap",
    theme: "verdant",
    icon: "leaf",
    minLevel: 26,
    max: 7,
    baseCost: 138,
    costScale: 1.6,
    bonus: "craftSpeed",
    value: 0.004,
    activeBonus: "craftSpeed",
    activeValue: 0.06,
    caption: "A table-tap rhythm that follows you back to crafting benches."
  },
  {
    id: "road_cadence",
    name: "Road Cadence",
    theme: "candy",
    icon: "map",
    minLevel: 30,
    max: 7,
    baseCost: 172,
    costScale: 1.62,
    bonus: "routeSpeed",
    value: 0.004,
    activeBonus: "routeSpeed",
    activeValue: 0.06,
    caption: "A marching cadence that makes routes feel lighter."
  }
];

export const momentumPerks = [
  {
    id: "quick_opener",
    name: "Quick Opener",
    theme: "crimson",
    icon: "sword",
    minLevel: 4,
    max: 10,
    baseCost: 20,
    costScale: 1.42,
    bonus: "damage",
    value: 0.0035,
    caption: "Every streak starts with a sharper first hit."
  },
  {
    id: "lesson_chain",
    name: "Lesson Chain",
    theme: "sunrise",
    icon: "book",
    minLevel: 6,
    max: 10,
    baseCost: 26,
    costScale: 1.44,
    bonus: "xp",
    value: 0.0038,
    caption: "Longer hunts turn into cleaner progress."
  },
  {
    id: "gold_rattle",
    name: "Gold Rattle",
    theme: "gold",
    icon: "coin",
    minLevel: 8,
    max: 10,
    baseCost: 34,
    costScale: 1.46,
    bonus: "gold",
    value: 0.004,
    caption: "Momentum makes coins sound impatient."
  },
  {
    id: "lucky_surge",
    name: "Lucky Surge",
    theme: "aqua",
    icon: "chest",
    minLevel: 11,
    max: 9,
    baseCost: 46,
    costScale: 1.5,
    bonus: "loot",
    value: 0.004,
    caption: "The streak meter leans toward better drops."
  },
  {
    id: "spell_tempo",
    name: "Spell Tempo",
    theme: "arcane",
    icon: "spark",
    minLevel: 14,
    max: 9,
    baseCost: 62,
    costScale: 1.52,
    bonus: "spellPower",
    value: 0.0042,
    caption: "Casting follows the beat of combat."
  },
  {
    id: "guarded_pulse",
    name: "Guarded Pulse",
    theme: "midnight",
    icon: "shield",
    minLevel: 18,
    max: 8,
    baseCost: 82,
    costScale: 1.55,
    bonus: "armor",
    value: 0.0038,
    caption: "A steady pulse keeps panic out of defense."
  },
  {
    id: "streak_engine",
    name: "Streak Engine",
    theme: "ember",
    icon: "bolt",
    minLevel: 22,
    max: 8,
    baseCost: 108,
    costScale: 1.58,
    bonus: "momentum",
    value: 0.004,
    caption: "More charge from every kill while the hunt is hot."
  },
  {
    id: "cool_hands",
    name: "Cool Hands",
    theme: "verdant",
    icon: "leaf",
    minLevel: 26,
    max: 7,
    baseCost: 138,
    costScale: 1.6,
    bonus: "attackSpeed",
    value: 0.0028,
    caption: "The hand remembers the next move sooner."
  }
];

export const dungeons = [
  {
    id: "rook_gauntlet",
    name: "Rook Gauntlet",
    minLevel: 4,
    waves: ["rat", "cave_rat", "spider", "rotworm"],
    gold: 160,
    xp: 420,
    reward: ["health_potion", 3],
    loot: [
      ["rat_tail", 0.85, 4, 10],
      ["spider_silk", 0.35, 1, 4],
      ["mace", 0.06, 1, 1]
    ]
  },
  {
    id: "orc_fortress",
    name: "Orc Fortress",
    minLevel: 12,
    waves: ["orc", "bandit", "minotaur", "cyclops"],
    gold: 620,
    xp: 1600,
    reward: ["long_sword", 1],
    loot: [
      ["orc_tooth", 0.82, 6, 14],
      ["minotaur_horn", 0.48, 2, 5],
      ["steel_axe", 0.08, 1, 1]
    ]
  },
  {
    id: "crypt_depths",
    name: "Crypt Depths",
    minLevel: 21,
    waves: ["ghoul", "vampire", "vampire", "dragon_hatchling"],
    gold: 1450,
    xp: 4200,
    reward: ["tower_shield", 1],
    loot: [
      ["ghoul_dust", 0.72, 4, 10],
      ["vampire_fang", 0.5, 2, 6],
      ["signet_ring", 0.08, 1, 1]
    ]
  },
  {
    id: "cobra_bastion",
    name: "Cobra Bastion",
    minLevel: 26,
    waves: ["ancient_scarab", "cobra", "sand_stalker", "necromancer"],
    gold: 1950,
    xp: 5600,
    reward: ["cobra_scale", 8],
    loot: [
      ["scarab_shell", 0.72, 5, 12],
      ["crystal_shard", 0.3, 2, 5],
      ["royal_helmet", 0.035, 1, 1]
    ]
  },
  {
    id: "frost_hollow",
    name: "Frost Hollow",
    minLevel: 30,
    waves: ["frost_wolf", "ice_witch", "yeti", "wyvern"],
    gold: 3100,
    xp: 8600,
    reward: ["frost_core", 4],
    loot: [
      ["yeti_fur", 0.74, 3, 8],
      ["glacial_shard", 0.32, 1, 4],
      ["guardian_boots", 0.025, 1, 1]
    ]
  },
  {
    id: "arcane_vault",
    name: "Arcane Vault",
    minLevel: 35,
    waves: ["royal_guard", "necromancer", "warlock", "wyvern"],
    gold: 3600,
    xp: 9800,
    reward: ["warlock_rune", 4],
    loot: [
      ["crystal_shard", 0.42, 2, 6],
      ["blessed_cloth", 0.36, 2, 6],
      ["crystal_sword", 0.035, 1, 1]
    ]
  },
  {
    id: "corsair_cove",
    name: "Corsair Cove",
    minLevel: 36,
    waves: ["pirate_cutthroat", "corsair_marksman", "sea_witch", "corsair_marksman"],
    gold: 3900,
    xp: 11200,
    reward: ["black_pearl", 4],
    loot: [
      ["pirate_hook", 0.8, 5, 12],
      ["tidal_signet", 0.035, 1, 1],
      ["corsair_blade", 0.02, 1, 1]
    ]
  },
  {
    id: "inferno_descent",
    name: "Inferno Descent",
    minLevel: 36,
    waves: ["dragon_hatchling", "dragon", "dragon", "demon"],
    gold: 4200,
    xp: 13000,
    reward: ["demon_essence", 6],
    loot: [
      ["dragon_scale", 0.88, 8, 18],
      ["dragon_armor", 0.055, 1, 1],
      ["chaos_orb", 0.012, 1, 1]
    ]
  },
  {
    id: "deep_forge",
    name: "Deep Forge",
    minLevel: 44,
    waves: ["dwarven_machinist", "crystal_golem", "warlock", "crystal_golem"],
    gold: 5600,
    xp: 17000,
    reward: ["aurora_crystal", 5],
    loot: [
      ["dwarven_gear", 0.7, 5, 12],
      ["glacial_shard", 0.4, 3, 8],
      ["titan_plate", 0.03, 1, 1]
    ]
  },
  {
    id: "temple_depths",
    name: "Temple Depths",
    minLevel: 48,
    waves: ["ancient_scarab", "necromancer", "wyvern", "hydra"],
    gold: 7600,
    xp: 24000,
    reward: ["hydra_eye", 4],
    loot: [
      ["blessed_cloth", 0.52, 3, 8],
      ["dragon_scale", 0.5, 4, 10],
      ["guardian_boots", 0.035, 1, 1]
    ]
  },
  {
    id: "drowned_temple",
    name: "Drowned Temple",
    minLevel: 52,
    waves: ["sea_witch", "drowned_guardian", "hydra", "drowned_guardian"],
    gold: 8600,
    xp: 28000,
    reward: ["leviathan_scale", 3],
    loot: [
      ["black_pearl", 0.5, 2, 5],
      ["tidal_signet", 0.04, 1, 1],
      ["hydra_eye", 0.28, 1, 3]
    ]
  },
  {
    id: "serpent_sanctum",
    name: "Serpent Sanctum",
    minLevel: 54,
    waves: ["cobra", "serpent", "hydra", "behemoth"],
    gold: 10400,
    xp: 34000,
    reward: ["serpent_crest", 6],
    loot: [
      ["cobra_scale", 0.72, 6, 14],
      ["hydra_eye", 0.34, 2, 5],
      ["phoenix_feather", 0.012, 1, 1]
    ]
  },
  {
    id: "storm_cliffs",
    name: "Storm Cliffs",
    minLevel: 58,
    waves: ["stormcaller", "tempest_knight", "sky_guardian", "serpent"],
    gold: 12800,
    xp: 43000,
    reward: ["storm_feather", 6],
    loot: [
      ["tempest_charm", 0.045, 1, 1],
      ["aurora_crystal", 0.45, 3, 8],
      ["celestial_sigil", 0.01, 1, 1]
    ]
  },
  {
    id: "nightmare_rift",
    name: "Nightmare Rift",
    minLevel: 60,
    waves: ["warlock", "lich", "nightmare", "behemoth"],
    gold: 15600,
    xp: 52000,
    reward: ["nightmare_ash", 5],
    loot: [
      ["demon_essence", 0.6, 4, 10],
      ["chaos_orb", 0.08, 1, 2],
      ["obsidian_blade", 0.035, 1, 1]
    ]
  },
  {
    id: "astral_archive",
    name: "Astral Archive",
    minLevel: 64,
    waves: ["warlock", "lich", "astral_seer", "sky_guardian"],
    gold: 17200,
    xp: 61000,
    reward: ["celestial_sigil", 1],
    loot: [
      ["warlock_rune", 0.72, 5, 12],
      ["aurora_crystal", 0.5, 3, 9],
      ["skyfire_lance", 0.012, 1, 1]
    ]
  },
  {
    id: "ash_spire",
    name: "Ash Spire",
    minLevel: 66,
    waves: ["phoenix", "nightmare", "behemoth", "phoenix"],
    gold: 22000,
    xp: 78000,
    reward: ["phoenix_feather", 2],
    loot: [
      ["chaos_orb", 0.12, 1, 2],
      ["crystal_shard", 0.8, 8, 20],
      ["obsidian_blade", 0.04, 1, 1]
    ]
  },
  {
    id: "abyssal_reef",
    name: "Abyssal Reef",
    minLevel: 70,
    waves: ["sea_witch", "drowned_guardian", "leviathan_spawn", "leviathan_spawn"],
    gold: 24400,
    xp: 87000,
    reward: ["abyssal_crown", 1],
    loot: [
      ["leviathan_scale", 0.72, 5, 12],
      ["celestial_sigil", 0.08, 1, 1],
      ["corsair_blade", 0.05, 1, 1]
    ]
  },
  {
    id: "celestial_peak",
    name: "Celestial Peak",
    minLevel: 76,
    waves: ["sky_guardian", "astral_seer", "celestial_drake", "celestial_drake"],
    gold: 28000,
    xp: 104000,
    reward: ["skyfire_lance", 1],
    loot: [
      ["celestial_sigil", 0.18, 1, 2],
      ["phoenix_feather", 0.72, 3, 8],
      ["chaos_orb", 0.16, 1, 3]
    ]
  },
  {
    id: "mirefen_bog",
    name: "Mirefen Bog",
    minLevel: 74,
    waves: ["bog_troll", "mire_witch", "spore_hulk", "bog_troll"],
    gold: 30500,
    xp: 118000,
    reward: ["swamp_amber", 4],
    loot: [
      ["bog_moss", 0.9, 12, 26],
      ["plague_gland", 0.52, 2, 6],
      ["rotten_totem", 0.045, 1, 1]
    ]
  },
  {
    id: "plague_laboratory",
    name: "Plague Laboratory",
    minLevel: 80,
    waves: ["mire_witch", "plague_alchemist", "spore_hulk", "plague_alchemist"],
    gold: 36000,
    xp: 142000,
    reward: ["plague_gland", 5],
    loot: [
      ["swamp_amber", 0.62, 3, 8],
      ["miasma_staff", 0.04, 1, 1],
      ["plague_mail", 0.035, 1, 1]
    ]
  },
  {
    id: "jade_coil",
    name: "Jade Coil",
    minLevel: 84,
    waves: ["jade_serpent", "serpent", "viridian_drake", "jade_serpent"],
    gold: 39500,
    xp: 166000,
    reward: ["jade_fang", 4],
    loot: [
      ["cobra_scale", 0.82, 8, 20],
      ["rotten_totem", 0.06, 1, 1],
      ["serpentbane_knife", 0.024, 1, 1]
    ]
  },
  {
    id: "elderroot_grove",
    name: "Elderroot Grove",
    minLevel: 92,
    waves: ["elder_root", "plague_alchemist", "viridian_drake", "elder_root"],
    gold: 48000,
    xp: 210000,
    reward: ["plague_mail", 1],
    loot: [
      ["jade_fang", 0.72, 4, 10],
      ["viridian_aegis", 0.04, 1, 1],
      ["serpentbane_knife", 0.04, 1, 1]
    ]
  },
  {
    id: "shadow_monastery",
    name: "Shadow Monastery",
    minLevel: 96,
    waves: ["grave_cultist", "bone_knight", "banshee_weaver", "shadow_assassin"],
    gold: 56000,
    xp: 250000,
    reward: ["moonlit_ash", 6],
    loot: [
      ["grave_silk", 0.82, 6, 14],
      ["shadow_gem", 0.28, 1, 3],
      ["umbral_robe", 0.04, 1, 1]
    ]
  },
  {
    id: "void_catacombs",
    name: "Void Catacombs",
    minLevel: 102,
    waves: ["shadow_assassin", "banshee_weaver", "void_walker", "void_walker"],
    gold: 72000,
    xp: 330000,
    reward: ["void_blade", 1],
    loot: [
      ["shadow_gem", 0.72, 4, 10],
      ["soul_orb", 0.045, 1, 1],
      ["chaos_orb", 0.24, 2, 4]
    ]
  }
];

export const worldEvents = [
  {
    id: "quiet_night",
    name: "Quiet Night",
    duration: 900,
    effect: "Monster damage -8%, profession speed +8%.",
    bonuses: { monsterDamage: -0.08, professionSpeed: 0.08 }
  },
  {
    id: "blood_moon",
    name: "Blood Moon",
    duration: 900,
    effect: "Monster damage +12%, XP +12%, loot chance +8%.",
    bonuses: { monsterDamage: 0.12, xp: 0.12, loot: 0.08 }
  },
  {
    id: "gold_rush",
    name: "Gold Rush",
    duration: 900,
    effect: "Monster gold +18% and shop prices -6%.",
    bonuses: { gold: 0.18, shopDiscount: 0.06 }
  },
  {
    id: "arcane_winds",
    name: "Arcane Winds",
    duration: 900,
    effect: "Spell power +12% and mana regen +2.",
    bonuses: { spellPower: 0.12, manaRegen: 2 }
  },
  {
    id: "craftsman_fair",
    name: "Craftsman Fair",
    duration: 900,
    effect: "Crafting speed +15% and crafting costs -10%.",
    bonuses: { craftSpeed: 0.15, craftDiscount: 0.1 }
  }
];

export const forgeOrders = [
  {
    id: "edge_runes",
    name: "Edge Runes",
    minLevel: 1,
    max: 8,
    bonus: "damage",
    value: 0.012,
    iconItem: "crystal_shard",
    cost: { gold: 120, dust: 10, cores: 0 },
    growth: { gold: 1.58, dust: 6, coresEvery: 3 },
    effect: "Weapon damage +1.2% per rank."
  },
  {
    id: "braced_plates",
    name: "Braced Plates",
    minLevel: 1,
    max: 8,
    bonus: "armor",
    value: 0.014,
    iconItem: "dwarven_gear",
    cost: { gold: 110, dust: 9, cores: 0 },
    growth: { gold: 1.55, dust: 5, coresEvery: 3 },
    effect: "Armor value +1.4% per rank."
  },
  {
    id: "coin_mold",
    name: "Coin Mold",
    minLevel: 8,
    max: 7,
    bonus: "gold",
    value: 0.008,
    iconItem: "gold",
    cost: { gold: 180, dust: 14, cores: 0 },
    growth: { gold: 1.6, dust: 7, coresEvery: 2 },
    effect: "Monster gold +0.8% per rank."
  },
  {
    id: "loot_crucible",
    name: "Loot Crucible",
    minLevel: 12,
    max: 7,
    bonus: "loot",
    value: 0.006,
    iconItem: "chaos_orb",
    cost: { gold: 260, dust: 18, cores: 1 },
    growth: { gold: 1.62, dust: 8, coresEvery: 2 },
    effect: "Loot chance +0.6% per rank."
  },
  {
    id: "workshop_clamps",
    name: "Workshop Clamps",
    minLevel: 16,
    max: 6,
    bonus: "craftSpeed",
    value: 0.01,
    iconItem: "iron_ore",
    cost: { gold: 320, dust: 20, cores: 1 },
    growth: { gold: 1.64, dust: 9, coresEvery: 2 },
    effect: "Professions and crafting +1% faster per rank."
  },
  {
    id: "pack_rivets",
    name: "Pack Rivets",
    minLevel: 20,
    max: 6,
    bonus: "capacity",
    value: 14,
    iconItem: "oak_log",
    cost: { gold: 360, dust: 22, cores: 1 },
    growth: { gold: 1.66, dust: 10, coresEvery: 2 },
    effect: "Capacity +14 per rank."
  }
];

export const houseDeeds = [
  {
    id: "rook_room",
    name: "Rookgaard Room",
    city: "Rookgaard",
    minLevel: 1,
    price: 220,
    rooms: 1,
    restedMax: 520,
    iconItem: "wooden_shield",
    bonuses: { restGain: 0.1 },
    effect: "A cramped starter room with a bedroll and enough quiet to build rested XP."
  },
  {
    id: "thais_cottage",
    name: "Thais Cottage",
    city: "Thais",
    minLevel: 12,
    price: 2400,
    rooms: 2,
    restedMax: 1650,
    iconItem: "brass_shield",
    bonuses: { restGain: 0.18, depotCapacity: 6 },
    effect: "A small stone cottage with room for a chest and trophies."
  },
  {
    id: "venore_loft",
    name: "Venore Depot Loft",
    city: "Venore",
    minLevel: 24,
    price: 7800,
    rooms: 3,
    restedMax: 3200,
    iconItem: "dwarven_gear",
    bonuses: { restGain: 0.24, depotCapacity: 12, foodDuration: 0.04 },
    effect: "A trade loft above the depot. Better storage, better meals, better recovery."
  },
  {
    id: "carlin_hall",
    name: "Carlin Guildhall",
    city: "Carlin",
    minLevel: 38,
    price: 18500,
    rooms: 4,
    restedMax: 5600,
    iconItem: "royal_helmet",
    bonuses: { restGain: 0.32, depotCapacity: 18, xp: 0.01 },
    effect: "A guildhall with spare bunks, shelves, and a study corner for longer idle sessions."
  },
  {
    id: "edron_tower",
    name: "Edron Tower",
    city: "Edron",
    minLevel: 58,
    price: 42000,
    rooms: 5,
    restedMax: 9200,
    iconItem: "crystal_sword",
    bonuses: { restGain: 0.42, depotCapacity: 24, manaRegen: 1, xp: 0.015 },
    effect: "A mage tower with a quiet bedchamber and enough shelves for an old adventurer's loot."
  },
  {
    id: "darashia_villa",
    name: "Darashia Villa",
    city: "Darashia",
    minLevel: 78,
    price: 92000,
    rooms: 6,
    restedMax: 14800,
    iconItem: "phoenix_feather",
    bonuses: { restGain: 0.56, depotCapacity: 36, manaRegen: 2, loot: 0.015, xp: 0.02 },
    effect: "A desert villa for late-game idle banking, resting, trophies, and quiet spellwork."
  }
];

export const houseFurnishings = [
  {
    id: "bed",
    name: "Bed & Blankets",
    max: 6,
    iconItem: "ham",
    cost: { gold: 160, items: { oak_log: 8, blessed_cloth: 1 } },
    growth: { gold: 1.62, items: { oak_log: 4, blessed_cloth: 1 } },
    bonuses: { restGain: 0.16, restedXp: 0.018 },
    effect: "Rested XP fills faster and pays out more bonus XP."
  },
  {
    id: "depot_chest",
    name: "Depot Chest",
    max: 6,
    iconItem: "dwarven_gear",
    cost: { gold: 220, items: { oak_log: 10, iron_ore: 8 } },
    growth: { gold: 1.58, items: { oak_log: 5, iron_ore: 5, dwarven_gear: 1 } },
    bonuses: { depotCapacity: 10 },
    effect: "Adds permanent depot capacity from your house storage."
  },
  {
    id: "kitchen",
    name: "Kitchen Hearth",
    max: 5,
    iconItem: "raw_fish",
    cost: { gold: 320, items: { ham: 4, raw_fish: 4, oak_log: 6 } },
    growth: { gold: 1.6, items: { ham: 2, raw_fish: 2, oak_log: 3 } },
    bonuses: { foodDuration: 0.035 },
    effect: "Food lasts longer when prepared from home."
  },
  {
    id: "trophy_wall",
    name: "Trophy Wall",
    max: 5,
    iconItem: "minotaur_horn",
    cost: { gold: 420, items: { rat_tail: 12, orc_tooth: 6, minotaur_horn: 3 } },
    growth: { gold: 1.64, items: { rat_tail: 8, orc_tooth: 4, minotaur_horn: 2 } },
    bonuses: { loot: 0.004 },
    effect: "A wall of trophies that nudges loot chance upward."
  },
  {
    id: "study_desk",
    name: "Study Desk",
    max: 5,
    iconItem: "blank_rune",
    cost: { gold: 560, items: { blank_rune: 4, crystal_shard: 1 } },
    growth: { gold: 1.66, items: { blank_rune: 3, crystal_shard: 1 } },
    bonuses: { xp: 0.006, craftSpeed: 0.006 },
    effect: "Planning hunts at home improves XP and crafting rhythm."
  },
  {
    id: "shrine",
    name: "House Shrine",
    max: 4,
    iconItem: "blessed_cloth",
    cost: { gold: 840, items: { blessed_cloth: 3, ghoul_dust: 4 } },
    growth: { gold: 1.72, items: { blessed_cloth: 2, ghoul_dust: 3, ectoplasm: 1 } },
    bonuses: { manaRegen: 0.35, deathRecovery: 0.012 },
    effect: "Adds mana recovery and a little safer post-death wake-up."
  }
];

export const trophyCases = [
  {
    id: "rat_king_tail",
    name: "Rat King Tail",
    title: "Cellar Proof",
    minLevel: 3,
    iconItem: "rat_tail",
    requirement: { bosses: { rat_king: 1 } },
    cost: { gold: 180, items: { rat_tail: 18, oak_log: 6 } },
    bonuses: { loot: 0.006 },
    note: "A curled tail nailed above the depot shelf. Small, ugly, and lucky."
  },
  {
    id: "brood_silk_frame",
    name: "Brood Silk Frame",
    title: "Web Cutter",
    minLevel: 8,
    iconItem: "spider_silk",
    requirement: { bosses: { brood_mother: 1 }, totalKills: 80 },
    cost: { gold: 420, items: { spider_silk: 18, blessed_cloth: 1 } },
    bonuses: { craftSpeed: 0.006, armor: 0.003 },
    note: "Tight old silk stretched in a wooden frame for workshop patience."
  },
  {
    id: "minotaur_horn_rack",
    name: "Minotaur Horn Rack",
    title: "Vault Breaker",
    minLevel: 16,
    iconItem: "minotaur_horn",
    requirement: { bosses: { minotaur_warlord: 1 }, dungeons: { orc_fortress: 1 } },
    cost: { gold: 1200, items: { minotaur_horn: 14, orc_tooth: 18 } },
    bonuses: { damage: 0.008, capacity: 12 },
    note: "A heavy horn rack that makes every melee hunt feel a little more settled."
  },
  {
    id: "cobra_crest_plaque",
    name: "Cobra Crest Plaque",
    title: "Tomb Broker",
    minLevel: 28,
    iconItem: "serpent_crest",
    requirement: { bosses: { cobra_vizier: 2 }, dungeons: { cobra_bastion: 2 } },
    cost: { gold: 2600, items: { cobra_scale: 18, scarab_shell: 12, serpent_crest: 1 } },
    bonuses: { gold: 0.012, loot: 0.008 },
    note: "Venore buyers pay better when the wall proves you survived the desert trade."
  },
  {
    id: "ancient_dragon_head",
    name: "Ancient Dragon Head",
    title: "Scale Keeper",
    minLevel: 30,
    iconItem: "dragon_scale",
    requirement: { bosses: { ancient_dragon: 1 }, dungeons: { inferno_descent: 1 } },
    cost: { gold: 3800, items: { dragon_scale: 24, demon_essence: 2 } },
    bonuses: { xp: 0.012, damage: 0.006 },
    note: "A scorched dragon trophy for long hunts, warm rooms, and serious bragging."
  },
  {
    id: "warlock_orb_case",
    name: "Warlock Orb Case",
    title: "Rune Witness",
    minLevel: 38,
    iconItem: "warlock_rune",
    requirement: { bosses: { arch_warlock: 2 }, dungeons: { arcane_vault: 2 } },
    cost: { gold: 5200, items: { warlock_rune: 12, crystal_shard: 8, chaos_orb: 1 } },
    bonuses: { spellPower: 0.014, manaRegen: 0.4 },
    note: "A humming orb case that keeps the house shelf faintly blue at night."
  },
  {
    id: "behemoth_claw_stand",
    name: "Behemoth Claw Stand",
    title: "Stone Grip",
    minLevel: 58,
    iconItem: "behemoth_claw",
    requirement: { bosses: { behemoth_titan: 2 }, dungeons: { deep_forge: 2 } },
    cost: { gold: 9800, items: { behemoth_claw: 12, dwarven_gear: 16, titan_plate: 1 } },
    bonuses: { armor: 0.014, capacity: 30 },
    note: "A forged claw stand built for players who carry too much and refuse to fall."
  },
  {
    id: "nightmare_ash_basin",
    name: "Nightmare Ash Basin",
    title: "Ash Warden",
    minLevel: 64,
    iconItem: "nightmare_ash",
    requirement: { bosses: { nightmare_lord: 2 }, dungeons: { nightmare_rift: 3 } },
    cost: { gold: 14000, items: { nightmare_ash: 16, demon_essence: 8, chaos_orb: 2 } },
    bonuses: { damage: 0.016, deathRecovery: 0.02 },
    note: "A black basin of ash for dangerous idle hunts and softer depot wake-ups."
  },
  {
    id: "phoenix_plume_reliquary",
    name: "Phoenix Plume Reliquary",
    title: "Warm Return",
    minLevel: 72,
    iconItem: "phoenix_feather",
    requirement: { bosses: { phoenix_regent: 2 }, dungeons: { ash_spire: 3 } },
    cost: { gold: 19000, items: { phoenix_feather: 5, crystal_shard: 18, blessed_cloth: 8 } },
    bonuses: { xp: 0.018, deathRecovery: 0.025 },
    note: "A warm reliquary that turns late deaths into less miserable lessons."
  },
  {
    id: "celestial_sigil_display",
    name: "Celestial Sigil Display",
    title: "Sky Archive",
    minLevel: 78,
    iconItem: "celestial_sigil",
    requirement: { bosses: { celestial_warden: 1 }, dungeons: { celestial_peak: 3 } },
    cost: { gold: 26000, items: { celestial_sigil: 2, skyfire_lance: 1, chaos_orb: 3 } },
    bonuses: { spellPower: 0.02, loot: 0.012 },
    note: "A late-game display case for spell hunters, rare loot, and quiet vanity."
  }
];

export const imbuements = [
  {
    id: "strike_charm",
    name: "Strike Charm",
    slot: "Weapon",
    minLevel: 8,
    duration: 900,
    iconItem: "orc_tooth",
    cost: { gold: 360, items: { orc_tooth: 8, minotaur_horn: 3, iron_ore: 6 } },
    bonuses: { damage: 0.04 },
    effect: "Old weapon teeth tied into the grip. Weapon damage +4% while active."
  },
  {
    id: "guardian_thread",
    name: "Guardian Thread",
    slot: "Shield / Body",
    minLevel: 12,
    duration: 900,
    iconItem: "spider_silk",
    cost: { gold: 420, items: { spider_silk: 8, iron_ore: 8, blessed_cloth: 1 } },
    bonuses: { armor: 0.05 },
    effect: "A tight silk ward stitched through armor straps. Armor +5% while active."
  },
  {
    id: "vampire_binding",
    name: "Vampire Binding",
    slot: "Weapon",
    minLevel: 18,
    duration: 840,
    iconItem: "vampire_fang",
    cost: { gold: 680, items: { vampire_fang: 4, ghoul_dust: 6, blessed_cloth: 2 } },
    bonuses: { lifeLeech: 0.03 },
    effect: "A fang-laced binding that returns a sliver of weapon damage as HP."
  },
  {
    id: "void_channel",
    name: "Void Channel",
    slot: "Rune / Spellbook",
    minLevel: 24,
    duration: 840,
    iconItem: "warlock_rune",
    cost: { gold: 820, items: { blank_rune: 8, crystal_shard: 2, ghoul_dust: 8 } },
    bonuses: { spellPower: 0.05, manaRegen: 1 },
    effect: "A small void channel for mages. Spell power +5% and mana regen +1."
  },
  {
    id: "treasure_etching",
    name: "Treasure Etching",
    slot: "Backpack",
    minLevel: 30,
    duration: 780,
    iconItem: "scarab_shell",
    cost: { gold: 1100, items: { scarab_shell: 8, bandit_mask: 4, black_pearl: 1 } },
    bonuses: { loot: 0.025, gold: 0.04 },
    effect: "A thief-mark etched into your pack. Loot +2.5% and gold +4%."
  },
  {
    id: "phoenix_seal",
    name: "Phoenix Seal",
    slot: "Armor",
    minLevel: 44,
    duration: 720,
    iconItem: "phoenix_feather",
    cost: { gold: 1800, items: { phoenix_feather: 1, dragon_scale: 6, blessed_cloth: 4 } },
    bonuses: { xp: 0.04, deathRecovery: 0.03 },
    effect: "A warm seal for dangerous idle hunts. Kill XP +4% and better death recovery."
  }
];

export const outfitSets = [
  {
    id: "citizen",
    name: "Citizen Outfit",
    title: "Depot Runner",
    city: "Thais",
    minLevel: 1,
    max: 6,
    baseCost: 90,
    costScale: 1.72,
    colors: { primary: "#6c5436", trim: "#d0b06a" },
    bonuses: { capacity: 7, gold: 0.001 },
    equippedBonuses: { capacity: 10 },
    note: "A plain town outfit for hauling parcels, loot bags, and early hunt supplies."
  },
  {
    id: "hunter",
    name: "Hunter Outfit",
    title: "Forest Tracker",
    city: "Ab'Dendriel",
    minLevel: 6,
    max: 6,
    baseCost: 240,
    costScale: 1.82,
    colors: { primary: "#596b34", trim: "#c7a052" },
    bonuses: { loot: 0.003, attackSpeed: 0.001 },
    equippedBonuses: { loot: 0.006 },
    note: "Light leathers and field trophies tuned for creature-product farming."
  },
  {
    id: "knight",
    name: "Knight Outfit",
    title: "Shield Brother",
    city: "Carlin",
    minLevel: 12,
    max: 6,
    baseCost: 520,
    costScale: 1.88,
    colors: { primary: "#5f6870", trim: "#d4c07c" },
    bonuses: { armor: 0.004, hp: 5 },
    equippedBonuses: { damage: 0.006 },
    note: "Heavy old-war kit for steady melee idling and safer long hunts."
  },
  {
    id: "mage",
    name: "Mage Outfit",
    title: "Rune Binder",
    city: "Edron",
    minLevel: 18,
    max: 6,
    baseCost: 820,
    costScale: 1.92,
    colors: { primary: "#55406f", trim: "#d7c079" },
    bonuses: { spellPower: 0.004, mana: 6 },
    equippedBonuses: { xp: 0.006 },
    note: "Robes stitched with rune-table dust for spell damage and mana growth."
  },
  {
    id: "noble",
    name: "Noble Outfit",
    title: "Bazaar Patron",
    city: "Venore",
    minLevel: 24,
    max: 6,
    baseCost: 1200,
    costScale: 1.96,
    colors: { primary: "#7b5442", trim: "#e2bd61" },
    bonuses: { gold: 0.004, craftSpeed: 0.002 },
    equippedBonuses: { gold: 0.008 },
    note: "Polished boots, ledger rings, and enough trim to impress every trader."
  },
  {
    id: "summoner",
    name: "Summoner Outfit",
    title: "Charm Keeper",
    city: "Kazordoon",
    minLevel: 34,
    max: 6,
    baseCost: 1700,
    costScale: 2,
    colors: { primary: "#405d66", trim: "#c5d5aa" },
    bonuses: { xp: 0.003, spellPower: 0.003 },
    equippedBonuses: { loot: 0.006 },
    note: "A creature-lore robe for players leaning into charms, prey, and bestiary."
  },
  {
    id: "warrior",
    name: "Warrior Outfit",
    title: "Arena Veteran",
    city: "Svargrond",
    minLevel: 46,
    max: 6,
    baseCost: 2400,
    costScale: 2.05,
    colors: { primary: "#6d3631", trim: "#d0a153" },
    bonuses: { damage: 0.004, attackSpeed: 0.0015 },
    equippedBonuses: { armor: 0.006 },
    note: "Scratched arena gear that trades polish for faster, harder idle hits."
  },
  {
    id: "assassin",
    name: "Assassin Outfit",
    title: "Night Blade",
    city: "Darashia",
    minLevel: 58,
    max: 6,
    baseCost: 3400,
    costScale: 2.08,
    colors: { primary: "#2f332f", trim: "#b88f52" },
    bonuses: { loot: 0.004, attackSpeed: 0.002 },
    equippedBonuses: { damage: 0.008 },
    note: "Dark cloth, silent straps, and a strong bias toward fast creature kills."
  },
  {
    id: "demon_hunter",
    name: "Demon Hunter Outfit",
    title: "Ash Walker",
    city: "Ankrahmun",
    minLevel: 72,
    max: 6,
    baseCost: 5200,
    costScale: 2.12,
    colors: { primary: "#3f2d2b", trim: "#d25f48" },
    bonuses: { xp: 0.004, damage: 0.003, hp: 7 },
    equippedBonuses: { spellPower: 0.008 },
    note: "Late-game trophy armor for dragons, demons, and stubborn boss timers."
  }
];

export const mountStable = [
  {
    id: "donkey",
    name: "Donkey",
    title: "Parcel Plodder",
    source: "Thais stable",
    minLevel: 1,
    max: 6,
    baseCost: 120,
    costScale: 1.7,
    colors: { body: "#7b6245", saddle: "#c49a52" },
    bonuses: { capacity: 8, routeSpeed: 0.002 },
    equippedBonuses: { capacity: 14 },
    note: "Slow, stubborn, and excellent at carrying early loot bags."
  },
  {
    id: "war_horse",
    name: "War Horse",
    title: "Knight's Pace",
    source: "Carlin cavalry",
    minLevel: 10,
    max: 6,
    baseCost: 420,
    costScale: 1.82,
    colors: { body: "#6b5741", saddle: "#d0b36a" },
    bonuses: { attackSpeed: 0.0015, capacity: 5 },
    equippedBonuses: { armor: 0.006 },
    note: "A steady horse trained for road patrols and shield-heavy hunts."
  },
  {
    id: "cave_bear",
    name: "Cave Bear",
    title: "Stoneback",
    source: "Kazordoon pens",
    minLevel: 18,
    max: 6,
    baseCost: 760,
    costScale: 1.88,
    colors: { body: "#59473b", saddle: "#9a8050" },
    bonuses: { armor: 0.0035, hp: 6 },
    equippedBonuses: { capacity: 18 },
    note: "Heavy paws and heavier packs. Useful when hunts chew through armor."
  },
  {
    id: "racing_bird",
    name: "Racing Bird",
    title: "Swift Courier",
    source: "Venore handlers",
    minLevel: 26,
    max: 6,
    baseCost: 1150,
    costScale: 1.94,
    colors: { body: "#8a7040", saddle: "#d8c078" },
    bonuses: { routeSpeed: 0.005, gold: 0.002 },
    equippedBonuses: { attackSpeed: 0.004 },
    note: "Built for couriers, market errands, and fast route boards."
  },
  {
    id: "crystal_wolf",
    name: "Crystal Wolf",
    title: "Moon Tracker",
    source: "Svargrond tamers",
    minLevel: 36,
    max: 6,
    baseCost: 1750,
    costScale: 2,
    colors: { body: "#5f7f8b", saddle: "#d8e4c0" },
    bonuses: { xp: 0.003, spellPower: 0.0025 },
    equippedBonuses: { loot: 0.006 },
    note: "A shimmering scout mount for bestiary work and spell-leaning builds."
  },
  {
    id: "nightmare",
    name: "Nightmare",
    title: "Ash Hooves",
    source: "Darashia sands",
    minLevel: 52,
    max: 6,
    baseCost: 2800,
    costScale: 2.05,
    colors: { body: "#3c3333", saddle: "#c05b44" },
    bonuses: { damage: 0.0035, routeSpeed: 0.003 },
    equippedBonuses: { xp: 0.007 },
    note: "A hot-blooded mount for late route chains and dangerous idle hunts."
  },
  {
    id: "dragonling",
    name: "Dragonling",
    title: "Scale Runner",
    source: "Edron hatchery",
    minLevel: 68,
    max: 6,
    baseCost: 4600,
    costScale: 2.12,
    colors: { body: "#87473b", saddle: "#e1a55b" },
    bonuses: { loot: 0.0035, damage: 0.0025 },
    equippedBonuses: { spellPower: 0.008 },
    note: "A rare scaled companion for dragon loot, burst damage, and prestige."
  }
];

export const achievements = [
  {
    id: "first_blood",
    name: "First Blood",
    group: "Combat",
    requirement: { totalKills: 1 },
    renown: 1,
    bonus: "xp",
    value: 0.01,
    effect: "Kill XP +1%."
  },
  {
    id: "cellar_sweeper",
    name: "Cellar Sweeper",
    group: "Combat",
    requirement: { kills: { rat: 100, cave_rat: 50 } },
    renown: 2,
    bonus: "loot",
    value: 0.01,
    effect: "Loot chance +1%."
  },
  {
    id: "task_clerk",
    name: "Task Clerk",
    group: "Contracts",
    requirement: { tasksClaimed: 6 },
    renown: 2,
    bonus: "gold",
    value: 0.01,
    effect: "Gold +1%."
  },
  {
    id: "contract_regular",
    name: "Contract Regular",
    group: "Contracts",
    requirement: { contractClears: 8 },
    renown: 3,
    bonus: "xp",
    value: 0.015,
    effect: "Kill XP +1.5%."
  },
  {
    id: "artisan",
    name: "Artisan",
    group: "Town",
    requirement: { craftedTotal: 12 },
    renown: 3,
    bonus: "craftSpeed",
    value: 0.015,
    effect: "Crafting and professions +1.5% faster."
  },
  {
    id: "depot_clerk",
    name: "Depot Clerk",
    group: "Town",
    requirement: { depotStacks: 8 },
    renown: 2,
    bonus: "gold",
    value: 0.01,
    effect: "Gold +1%."
  },
  {
    id: "quartermaster",
    name: "Quartermaster",
    group: "Town",
    requirement: { depotItems: 250, upgrades: { depot_chests: 2 } },
    renown: 4,
    bonus: "craftSpeed",
    value: 0.02,
    effect: "Crafting and professions +2% faster."
  },
  {
    id: "rune_scribe",
    name: "Rune Scribe",
    group: "Magic",
    requirement: { crafted: { hmm_rune_batch: 5, fireball_rune_batch: 3 } },
    renown: 3,
    bonus: "craftSpeed",
    value: 0.015,
    effect: "Crafting and professions +1.5% faster."
  },
  {
    id: "battle_mage",
    name: "Battle Mage",
    group: "Magic",
    requirement: { runesCast: 100 },
    renown: 4,
    bonus: "xp",
    value: 0.02,
    effect: "Kill XP +2%."
  },
  {
    id: "guild_initiate",
    name: "Guild Initiate",
    group: "Vocation",
    requirement: { vocationRank: 4 },
    renown: 3,
    bonus: "xp",
    value: 0.015,
    effect: "Kill XP +1.5%."
  },
  {
    id: "promoted_veteran",
    name: "Promoted Veteran",
    group: "Vocation",
    requirement: { promotedVocation: true },
    renown: 5,
    bonus: "gold",
    value: 0.025,
    effect: "Gold +2.5%."
  },
  {
    id: "bestiary_student",
    name: "Bestiary Student",
    group: "Bestiary",
    requirement: { bestiaryTiers: 18 },
    renown: 3,
    bonus: "loot",
    value: 0.015,
    effect: "Loot chance +1.5%."
  },
  {
    id: "charm_binder",
    name: "Charm Binder",
    group: "Bestiary",
    requirement: { charmRanks: 10 },
    renown: 4,
    bonus: "xp",
    value: 0.02,
    effect: "Kill XP +2%."
  },
  {
    id: "trainer_apprentice",
    name: "Trainer Apprentice",
    group: "Training",
    requirement: { trainingSeconds: 1800 },
    renown: 2,
    bonus: "xp",
    value: 0.01,
    effect: "Kill XP +1%."
  },
  {
    id: "yard_regular",
    name: "Yard Regular",
    group: "Training",
    requirement: { trainingDrills: 250, upgrades: { trainer_contracts: 2 } },
    renown: 4,
    bonus: "craftSpeed",
    value: 0.02,
    effect: "Crafting and professions +2% faster."
  },
  {
    id: "temple_pilgrim",
    name: "Temple Pilgrim",
    group: "Temple",
    requirement: { templeBlessings: 4 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "amulet_keeper",
    name: "Amulet Keeper",
    group: "Temple",
    requirement: { amuletDeaths: 3 },
    renown: 4,
    bonus: "loot",
    value: 0.02,
    effect: "Loot chance +2%."
  },
  {
    id: "spark_smith",
    name: "Spark Smith",
    group: "Forge",
    requirement: { forgeEnhancementTotal: 12 },
    renown: 3,
    bonus: "damage",
    value: 0.015,
    effect: "Weapon damage +1.5%."
  },
  {
    id: "salvage_factor",
    name: "Salvage Factor",
    group: "Forge",
    requirement: { forgeSalvage: 35 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "deep_anvil",
    name: "Deep Anvil",
    group: "Forge",
    requirement: { forgeOrderRanks: 18 },
    renown: 5,
    bonus: "craftSpeed",
    value: 0.025,
    effect: "Crafting and professions +2.5% faster."
  },
  {
    id: "home_owner",
    name: "Home Owner",
    group: "Housing",
    requirement: { houseOwned: true },
    renown: 2,
    bonus: "gold",
    value: 0.01,
    effect: "Gold +1%."
  },
  {
    id: "well_rested",
    name: "Well Rested",
    group: "Housing",
    requirement: { restedXpSpent: 1200 },
    renown: 3,
    bonus: "xp",
    value: 0.015,
    effect: "Kill XP +1.5%."
  },
  {
    id: "decorator",
    name: "Decorator",
    group: "Housing",
    requirement: { furnitureRanks: 18 },
    renown: 4,
    bonus: "craftSpeed",
    value: 0.02,
    effect: "Crafting and professions +2% faster."
  },
  {
    id: "imbue_apprentice",
    name: "Imbue Apprentice",
    group: "Imbuements",
    requirement: { imbuementCasts: 6 },
    renown: 3,
    bonus: "damage",
    value: 0.015,
    effect: "Weapon damage +1.5%."
  },
  {
    id: "ritual_keeper",
    name: "Ritual Keeper",
    group: "Imbuements",
    requirement: { imbuementSeconds: 3600 },
    renown: 4,
    bonus: "loot",
    value: 0.02,
    effect: "Loot chance +2%."
  },
  {
    id: "full_wardrobe",
    name: "Full Wardrobe",
    group: "Imbuements",
    requirement: { activeImbuements: 4 },
    renown: 5,
    bonus: "xp",
    value: 0.025,
    effect: "Kill XP +2.5%."
  },
  {
    id: "bazaar_regular",
    name: "Bazaar Regular",
    group: "Market",
    requirement: { marketDeals: 8 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "trade_ledger",
    name: "Trade Ledger",
    group: "Market",
    requirement: { marketGoldEarned: 5000 },
    renown: 4,
    bonus: "loot",
    value: 0.02,
    effect: "Loot chance +2%."
  },
  {
    id: "route_watcher",
    name: "Route Watcher",
    group: "Market",
    requirement: { marketRotations: 5 },
    renown: 4,
    bonus: "craftSpeed",
    value: 0.02,
    effect: "Crafting and professions +2% faster."
  },
  {
    id: "prey_hunter",
    name: "Prey Hunter",
    group: "Prey",
    requirement: { preyActivations: 6 },
    renown: 3,
    bonus: "damage",
    value: 0.015,
    effect: "Weapon damage +1.5%."
  },
  {
    id: "prey_stalker",
    name: "Prey Stalker",
    group: "Prey",
    requirement: { preySeconds: 3600 },
    renown: 4,
    bonus: "loot",
    value: 0.02,
    effect: "Loot chance +2%."
  },
  {
    id: "triple_prey",
    name: "Triple Prey",
    group: "Prey",
    requirement: { activePrey: 3 },
    renown: 5,
    bonus: "xp",
    value: 0.025,
    effect: "Kill XP +2.5%."
  },
  {
    id: "cloth_collector",
    name: "Cloth Collector",
    group: "Wardrobe",
    requirement: { outfitsOwned: 4 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "tailor_regular",
    name: "Tailor Regular",
    group: "Wardrobe",
    requirement: { outfitRanks: 18 },
    renown: 4,
    bonus: "loot",
    value: 0.02,
    effect: "Loot chance +2%."
  },
  {
    id: "iconic_look",
    name: "Iconic Look",
    group: "Wardrobe",
    requirement: { equippedOutfit: "demon_hunter" },
    renown: 5,
    bonus: "damage",
    value: 0.025,
    effect: "Weapon damage +2.5%."
  },
  {
    id: "route_runner",
    name: "Route Runner",
    group: "Expeditions",
    requirement: { expeditionRuns: 6 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "caravan_factor",
    name: "Caravan Factor",
    group: "Expeditions",
    requirement: { expeditionRanks: 18 },
    renown: 4,
    bonus: "craftSpeed",
    value: 0.02,
    effect: "Crafting and professions +2% faster."
  },
  {
    id: "dangerous_chart",
    name: "Dangerous Chart",
    group: "Expeditions",
    requirement: { expeditionRoute: "poi_supply_cache" },
    renown: 5,
    bonus: "xp",
    value: 0.025,
    effect: "Kill XP +2.5%."
  },
  {
    id: "trophy_wall_owner",
    name: "Trophy Wall Owner",
    group: "Trophies",
    requirement: { trophiesMounted: 3 },
    renown: 3,
    bonus: "xp",
    value: 0.015,
    effect: "Kill XP +1.5%."
  },
  {
    id: "hall_curator",
    name: "Hall Curator",
    group: "Trophies",
    requirement: { trophiesMounted: 6 },
    renown: 4,
    bonus: "loot",
    value: 0.02,
    effect: "Loot chance +2%."
  },
  {
    id: "sky_archive",
    name: "Sky Archive",
    group: "Trophies",
    requirement: { mountedTrophy: "celestial_sigil_display" },
    renown: 6,
    bonus: "spellPower",
    value: 0.03,
    effect: "Spell power +3%."
  },
  {
    id: "pouch_carrier",
    name: "Pouch Carrier",
    group: "Runes",
    requirement: { runePouchLevel: 2 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "rune_hoarder",
    name: "Rune Hoarder",
    group: "Runes",
    requirement: { runesPouched: 120 },
    renown: 4,
    bonus: "spellPower",
    value: 0.02,
    effect: "Spell power +2%."
  },
  {
    id: "pouch_caster",
    name: "Pouch Caster",
    group: "Runes",
    requirement: { pouchCasts: 25 },
    renown: 4,
    bonus: "damage",
    value: 0.02,
    effect: "Weapon damage +2%."
  },
  {
    id: "field_packer",
    name: "Field Packer",
    group: "Supplies",
    requirement: { supplyBeltLevel: 2 },
    renown: 3,
    bonus: "xp",
    value: 0.015,
    effect: "Kill XP +1.5%."
  },
  {
    id: "long_hunt_rations",
    name: "Long Hunt Rations",
    group: "Supplies",
    requirement: { suppliesLoaded: 80 },
    renown: 4,
    bonus: "loot",
    value: 0.015,
    effect: "Loot chance +1.5%."
  },
  {
    id: "belt_sipper",
    name: "Belt Sipper",
    group: "Supplies",
    requirement: { beltSuppliesConsumed: 30 },
    renown: 4,
    bonus: "gold",
    value: 0.02,
    effect: "Gold +2%."
  },
  {
    id: "fresh_hunter",
    name: "Fresh Hunter",
    group: "Stamina",
    requirement: { greenStaminaKills: 40 },
    renown: 4,
    bonus: "xp",
    value: 0.02,
    effect: "Kill XP +2%."
  },
  {
    id: "marathon_hunter",
    name: "Marathon Hunter",
    group: "Stamina",
    requirement: { staminaSpent: 7200 },
    renown: 4,
    bonus: "loot",
    value: 0.015,
    effect: "Loot chance +1.5%."
  },
  {
    id: "rested_return",
    name: "Rested Return",
    group: "Stamina",
    requirement: { staminaRecovered: 3600 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "returning_adventurer",
    name: "Returning Adventurer",
    group: "Offline",
    requirement: { offlineSeconds: 3600 },
    renown: 3,
    bonus: "xp",
    value: 0.015,
    effect: "Kill XP +1.5%."
  },
  {
    id: "parcel_regular",
    name: "Parcel Regular",
    group: "Offline",
    requirement: { offlineReports: 3 },
    renown: 3,
    bonus: "loot",
    value: 0.01,
    effect: "Loot chance +1%."
  },
  {
    id: "night_watch_profit",
    name: "Night Watch Profit",
    group: "Offline",
    requirement: { offlineGold: 5000 },
    renown: 4,
    bonus: "gold",
    value: 0.02,
    effect: "Gold +2%."
  },
  {
    id: "first_hireling",
    name: "First Hireling",
    group: "Hirelings",
    requirement: { hirelingsOwned: 1 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "parcel_keeper",
    name: "Parcel Keeper",
    group: "Hirelings",
    requirement: { hirelingParcels: 20 },
    renown: 4,
    bonus: "loot",
    value: 0.015,
    effect: "Loot chance +1.5%."
  },
  {
    id: "contract_foreman",
    name: "Contract Foreman",
    group: "Hirelings",
    requirement: { hirelingLevels: 12 },
    renown: 5,
    bonus: "craftSpeed",
    value: 0.02,
    effect: "Crafting and professions +2% faster."
  },
  {
    id: "depot_banker",
    name: "Depot Banker",
    group: "Bank",
    requirement: { bankDeposited: 2500 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "interest_scribe",
    name: "Interest Scribe",
    group: "Bank",
    requirement: { bankInterest: 250 },
    renown: 4,
    bonus: "craftSpeed",
    value: 0.015,
    effect: "Crafting and professions +1.5% faster."
  },
  {
    id: "vault_regular",
    name: "Vault Regular",
    group: "Bank",
    requirement: { bankBalance: 10000 },
    renown: 4,
    bonus: "loot",
    value: 0.015,
    effect: "Loot chance +1.5%."
  },
  {
    id: "stable_hand",
    name: "Stable Hand",
    group: "Mounts",
    requirement: { mountsOwned: 3 },
    renown: 3,
    bonus: "gold",
    value: 0.015,
    effect: "Gold +1.5%."
  },
  {
    id: "saddle_master",
    name: "Saddle Master",
    group: "Mounts",
    requirement: { mountRanks: 16 },
    renown: 4,
    bonus: "loot",
    value: 0.02,
    effect: "Loot chance +2%."
  },
  {
    id: "ash_hooves",
    name: "Ash Hooves",
    group: "Mounts",
    requirement: { equippedMount: "nightmare" },
    renown: 5,
    bonus: "damage",
    value: 0.025,
    effect: "Weapon damage +2.5%."
  },
  {
    id: "renovator",
    name: "Renovator",
    group: "Town",
    requirement: { upgradeTiers: 18 },
    renown: 4,
    bonus: "gold",
    value: 0.02,
    effect: "Gold +2%."
  },
  {
    id: "boss_trophy",
    name: "Boss Trophy",
    group: "Challenges",
    requirement: { bossKills: 8 },
    renown: 4,
    bonus: "loot",
    value: 0.02,
    effect: "Loot chance +2%."
  },
  {
    id: "dungeon_runner",
    name: "Dungeon Runner",
    group: "Challenges",
    requirement: { dungeonClears: 10 },
    renown: 5,
    bonus: "xp",
    value: 0.025,
    effect: "Kill XP +2.5%."
  },
  {
    id: "elite_notcher",
    name: "Elite Notcher",
    group: "Hunting",
    requirement: { elites: 12 },
    renown: 5,
    bonus: "loot",
    value: 0.025,
    effect: "Loot chance +2.5%."
  },
  {
    id: "relic_keeper",
    name: "Relic Keeper",
    group: "Collection",
    requirement: { relicsUnlocked: 5 },
    renown: 5,
    bonus: "xp",
    value: 0.02,
    effect: "Kill XP +2%."
  },
  {
    id: "shadow_initiate",
    name: "Shadow Initiate",
    group: "Endgame",
    requirement: { level: 96, dungeons: { shadow_monastery: 1 }, bosses: { shadow_prior: 1 } },
    renown: 8,
    bonus: "craftSpeed",
    value: 0.03,
    effect: "Crafting and professions +3% faster."
  },
  {
    id: "void_oath",
    name: "Void Oath",
    group: "Endgame",
    requirement: { level: 102, dungeons: { void_catacombs: 1 }, bosses: { void_herald: 1 } },
    renown: 10,
    bonus: "loot",
    value: 0.04,
    effect: "Loot chance +4%."
  }
];

export const enhancementSlots = ["weapon", "body", "shield", "head", "legs", "feet"];

export function freshState() {
  const now = Date.now();
  return {
    version: 1,
    createdAt: now,
    lastSaved: now,
    hunting: false,
    activeAreaId: "rat_cellars",
    attackMode: "balanced",
    loadoutStudio: {
      activeId: "duelist",
      swaps: 0,
      lastSwap: null,
      history: []
    },
    skillFocusStudio: {
      activeId: "blade_focus",
      swaps: 0,
      trainedXp: 0,
      lastSwap: null,
      history: []
    },
    campfireWorkshop: {
      embers: 0,
      totalEmbers: 0,
      spentEmbers: 0,
      restSeconds: 0,
      nodes: Object.fromEntries(campfireNodes.map(node => [node.id, 0])),
      purchases: 0,
      lastPurchase: null,
      history: []
    },
    prismLab: {
      shards: 0,
      totalShards: 0,
      spentShards: 0,
      nodes: Object.fromEntries(prismNodes.map(node => [node.id, 0])),
      purchases: 0,
      lastPurchase: null,
      history: []
    },
    enemy: null,
    player: {
      name: "Adventurer",
      level: 1,
      xp: 0,
      hp: 128,
      mana: 64,
      gold: 0
    },
    stamina: {
      current: 151200,
      spentSeconds: 0,
      recoveredSeconds: 0,
      greenKills: 0
    },
    skills: {
      sword: { label: "Sword", level: 10, xp: 0 },
      shielding: { label: "Shielding", level: 10, xp: 0 },
      magic: { label: "Magic", level: 0, xp: 0 },
      vitality: { label: "Vitality", level: 8, xp: 0 },
      fishing: { label: "Fishing", level: 1, xp: 0 },
      woodcutting: { label: "Woodcut", level: 1, xp: 0 },
      mining: { label: "Mining", level: 1, xp: 0 },
      alchemy: { label: "Alchemy", level: 1, xp: 0 }
    },
    equipment: {
      head: null,
      amulet: null,
      backpack: null,
      weapon: "short_sword",
      body: "leather_armor",
      shield: "wooden_shield",
      legs: null,
      feet: null,
      ring: null
    },
    vocation: {
      id: "",
      rank: 0,
      marks: 0,
      promoted: false
    },
    inventory: [
      { id: "health_potion", qty: 5 },
      { id: "mana_potion", qty: 3 },
      { id: "ham", qty: 8 },
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    depot: {
      items: {},
      autoStoreMaterials: false,
      autoStoreEquipment: false
    },
    bank: {
      gold: 0,
      pendingInterest: 0,
      deposited: 0,
      withdrawn: 0,
      interestCollected: 0,
      interestTicks: 0
    },
    offline: {
      lastReport: null,
      unread: false,
      reports: 0,
      totalSeconds: 0,
      totalKills: 0,
      totalGold: 0,
      totalTrainingSeconds: 0,
      totalRestedXp: 0,
      totalBankInterest: 0
    },
    hirelings: {
      workers: {},
      remaining: {},
      parcels: 0,
      itemsDelivered: 0,
      goldDelivered: 0,
      spentGold: 0
    },
    cooldowns: {
      attack: 0,
      monster: 1,
      spell: 0,
      rune: 0,
      potion: 0,
      food: 0,
      craft: 0,
      restock: 0
    },
    buffs: {
      haste: 0,
      stoneSkin: 0,
      bloodRage: 0
    },
    foodSeconds: 0,
    flags: {
      autoHeal: false,
      autoEat: true
    },
    automation: {
      autoSpellId: "",
      autoRuneId: "",
      autoBossId: "",
      autoDungeonId: "",
      autoRestock: false,
      potionTarget: 4,
      manaTarget: 3,
      autoRuneTarget: 10,
      foodTarget: 12
    },
    ui: {
      themeId: "aurora",
      motion: "full",
      density: "comfortable"
    },
    activity: {
      id: null,
      progress: 0
    },
    training: {
      activeId: "",
      progress: 0,
      stamina: TRAINING_STAMINA_MAX,
      totalSeconds: 0,
      drillsCompleted: 0
    },
    crafting: {
      activeRecipeId: null,
      progress: 0,
      crafted: {}
    },
    upgrades: Object.fromEntries(townUpgrades.map(upgrade => [upgrade.id, 0])),
    bosses: Object.fromEntries(
      Object.keys(bosses).map(id => [
        id,
        {
          kills: 0,
          cooldown: 0
        }
      ])
    ),
    quests: Object.fromEntries(questLines.map(quest => [quest.id, false])),
    relics: {
      unlocked: {}
    },
    mastery: {
      points: 0,
      nodes: Object.fromEntries(masteryNodes.map(node => [node.id, 0]))
    },
    companions: {
      activeId: "",
      owned: {}
    },
    dungeons: {
      activeId: "",
      wave: 0,
      completions: Object.fromEntries(dungeons.map(dungeon => [dungeon.id, 0]))
    },
    enhancements: {},
    forge: {
      dust: 0,
      cores: 0,
      salvaged: 0,
      reforges: 0,
      investedGold: 0,
      orders: Object.fromEntries(forgeOrders.map(order => [order.id, 0]))
    },
    housing: {
      deedId: "",
      restedXp: 0,
      restedSpent: 0,
      visits: 0,
      investedGold: 0,
      furniture: Object.fromEntries(houseFurnishings.map(furnishing => [furnishing.id, 0]))
    },
    trophies: {
      mounted: {},
      spentGold: 0
    },
    imbuements: {
      active: Object.fromEntries(imbuements.map(imbuement => [imbuement.id, 0])),
      casts: Object.fromEntries(imbuements.map(imbuement => [imbuement.id, 0])),
      totalSeconds: 0,
      completed: 0,
      spentGold: 0
    },
    market: {
      rotationIndex: 0,
      remaining: MARKET_ROTATION_SECONDS,
      activeIds: marketOrders.slice(0, 8).map(order => order.id),
      fulfilled: {},
      deals: 0,
      rotations: 0,
      goldEarned: 0,
      goldSpent: 0,
      itemsSold: 0,
      itemsBought: 0
    },
    noticeBoard: {
      rotationIndex: 0,
      remaining: NOTICE_ROTATION_SECONDS,
      activeIds: noticeOrders.slice(0, 4).map(order => order.id),
      claimed: {},
      completions: 0,
      rotations: 0,
      writs: 0,
      goldEarned: 0,
      xpEarned: 0
    },
    bountyBoard: {
      rotationIndex: 0,
      remaining: BOUNTY_ROTATION_SECONDS,
      activeIds: bountyMissions.slice(0, 4).map(mission => mission.id),
      claimed: {},
      medals: 0,
      totalMedals: 0,
      spentMedals: 0,
      completions: 0,
      rotations: 0,
      perks: Object.fromEntries(bountyPerks.map(perk => [perk.id, 0])),
      lastClaim: null,
      lastPurchase: null,
      history: []
    },
    season: {
      claimed: {},
      claimedCount: 0,
      xpEarned: 0,
      goldEarned: 0
    },
    milestoneBoard: {
      claimed: {},
      claimedCount: 0,
      xpEarned: 0,
      goldEarned: 0,
      momentumEarned: 0,
      sparksEarned: 0,
      lastClaim: null,
      history: []
    },
    dailyRewards: {
      lastClaimDay: "",
      streak: 0,
      totalClaims: 0,
      xpEarned: 0,
      goldEarned: 0
    },
    boosts: {
      active: Object.fromEntries(boostLab.map(boost => [boost.id, 0])),
      casts: Object.fromEntries(boostLab.map(boost => [boost.id, 0])),
      spentGold: 0,
      spentWrits: 0
    },
    catalysts: {
      nodes: Object.fromEntries(catalystNodes.map(node => [node.id, 0])),
      spentGold: 0,
      spentItems: {}
    },
    fortuneWheel: {
      cooldown: 0,
      spins: 0,
      streak: 0,
      bestTier: 0,
      lastReward: null,
      history: []
    },
    alchemyLab: {
      activeId: "",
      remaining: 0,
      duration: 0,
      brews: 0,
      completed: 0,
      totalSeconds: 0,
      spentGold: 0,
      lastResult: null,
      history: []
    },
    arenaTrials: {
      activeId: "",
      remaining: 0,
      duration: 0,
      completions: Object.fromEntries(arenaTrials.map(trial => [trial.id, 0])),
      victories: 0,
      totalSeconds: 0,
      spentGold: 0,
      lastResult: null,
      history: []
    },
    cardAlbum: {
      owned: Object.fromEntries(cardAlbumCards.map(card => [card.id, { copies: 0, rank: 0 }])),
      dust: 0,
      packsOpened: 0,
      upgraded: 0,
      spentGold: 0,
      lastPack: [],
      history: []
    },
    researchLab: {
      activeId: "",
      remaining: 0,
      duration: 0,
      ranks: Object.fromEntries(researchProjects.map(project => [project.id, 0])),
      completed: 0,
      totalSeconds: 0,
      spentGold: 0,
      lastResult: null,
      history: []
    },
    relicGarden: {
      plots: Array.from({ length: GARDEN_PLOT_COUNT }, () => ({ seedId: "", remaining: 0, duration: 0 })),
      ranks: Object.fromEntries(gardenSeeds.map(seed => [seed.id, 0])),
      harvests: 0,
      totalSeconds: 0,
      spentGold: 0,
      lastHarvest: null,
      history: []
    },
    soulShrine: {
      essence: 0,
      totalEssence: 0,
      spentEssence: 0,
      nodes: Object.fromEntries(soulNodes.map(node => [node.id, 0])),
      purchases: 0,
      lastPurchase: null,
      history: []
    },
    treasureVault: {
      fragments: 0,
      totalFragments: 0,
      spentFragments: 0,
      opened: 0,
      ranks: Object.fromEntries(treasureChests.map(chest => [chest.id, 0])),
      pity: Object.fromEntries(treasureChests.map(chest => [chest.id, 0])),
      lastReward: null,
      history: []
    },
    chronicleLibrary: {
      pages: 0,
      totalPages: 0,
      spentPages: 0,
      claimed: {},
      nodes: Object.fromEntries(chronicleNodes.map(node => [node.id, 0])),
      claims: 0,
      purchases: 0,
      lastEntry: null,
      history: []
    },
    riftGates: {
      energy: 0,
      totalEnergy: 0,
      spentEnergy: 0,
      activeId: "",
      remaining: 0,
      duration: 0,
      completions: Object.fromEntries(riftGates.map(rift => [rift.id, 0])),
      opened: 0,
      completed: 0,
      lastResult: null,
      history: []
    },
    starfallAtlas: {
      stardust: 0,
      totalStardust: 0,
      spentStardust: 0,
      nodes: Object.fromEntries(constellationNodes.map(node => [node.id, 0])),
      purchases: 0,
      lastPurchase: null,
      history: []
    },
    dreamObservatory: {
      shards: 0,
      totalShards: 0,
      spentShards: 0,
      activeId: "",
      remaining: 0,
      duration: 0,
      completions: Object.fromEntries(dreamWeaves.map(dream => [dream.id, 0])),
      started: 0,
      completed: 0,
      lastResult: null,
      history: []
    },
    glyphWorkshop: {
      ink: 0,
      totalInk: 0,
      spentInk: 0,
      patterns: Object.fromEntries(glyphPatterns.map(pattern => [pattern.id, 0])),
      inscribed: 0,
      lastInscription: null,
      history: []
    },
    curioMuseum: {
      shards: 0,
      totalShards: 0,
      spentShards: 0,
      exhibits: Object.fromEntries(museumExhibits.map(exhibit => [exhibit.id, 0])),
      restored: 0,
      lastRestoration: null,
      history: []
    },
    festivalBoard: {
      tickets: 0,
      totalTickets: 0,
      spentTickets: 0,
      activeId: "",
      remaining: 0,
      duration: 0,
      completions: Object.fromEntries(festivalEvents.map(event => [event.id, 0])),
      started: 0,
      completed: 0,
      lastResult: null,
      history: []
    },
    auraStudio: {
      essence: 0,
      totalEssence: 0,
      spentEssence: 0,
      activeId: "",
      styles: Object.fromEntries(auraStyles.map(aura => [aura.id, 0])),
      attuned: 0,
      lastAttunement: null,
      history: []
    },
    battleRhythm: {
      sparks: 0,
      totalSparks: 0,
      spentSparks: 0,
      activeId: "",
      rhythms: Object.fromEntries(battleRhythms.map(rhythm => [rhythm.id, 0])),
      tuned: 0,
      lastTune: null,
      history: []
    },
    combatMomentum: {
      charge: 0,
      bestCharge: 0,
      totalCharge: 0,
      spentCharge: 0,
      streak: 0,
      bestStreak: 0,
      kills: 0,
      lastKillAt: 0,
      perks: Object.fromEntries(momentumPerks.map(perk => [perk.id, 0])),
      purchases: 0,
      lastPurchase: null,
      history: []
    },
    prey: {
      rotationIndex: 0,
      remaining: PREY_ROTATION_SECONDS,
      offerIds: preyCards.slice(0, 6).map(card => card.id),
      active: Array.from({ length: PREY_SLOT_COUNT }, () => ({ cardId: "", remaining: 0 })),
      activations: 0,
      rotations: 0,
      totalSeconds: 0,
      completed: 0,
      spentGold: 0
    },
    outfits: {
      equippedId: "citizen",
      owned: { citizen: { rank: 1 } },
      spentGold: 0,
      changes: 0
    },
    expeditions: {
      activeId: "",
      remaining: 0,
      completions: Object.fromEntries(expeditionRoutes.map(route => [route.id, 0])),
      totalRuns: 0,
      totalSeconds: 0,
      spentGold: 0,
      earnedGold: 0
    },
    mounts: {
      equippedId: "donkey",
      owned: { donkey: { rank: 1 } },
      spentGold: 0,
      swaps: 0
    },
    supplyBelt: {
      level: 0,
      items: {},
      loaded: 0,
      withdrawn: 0,
      consumed: 0
    },
    runePouch: {
      level: 0,
      runes: {},
      loaded: 0,
      withdrawn: 0,
      casts: 0
    },
    contracts: {
      activeId: "rook_bounty",
      progress: Object.fromEntries(hunterContracts.map(contract => [contract.id, 0])),
      completions: Object.fromEntries(hunterContracts.map(contract => [contract.id, 0]))
    },
    prayer: {
      activeId: "",
      remaining: 0
    },
    temple: {
      blessings: Object.fromEntries(templeBlessings.map(blessing => [blessing.id, false])),
      amuletCharges: 0,
      offerings: 0,
      deathsProtected: 0
    },
    elites: Object.fromEntries(eliteAffixes.map(affix => [affix.id, 0])),
    world: {
      eventId: "quiet_night",
      remaining: 900
    },
    tasks: taskTemplates.map(task => ({
      id: task.id,
      progress: 0,
      claimed: false
    })),
    bestiary: {},
    charms: {
      points: 0,
      claimed: {},
      nodes: Object.fromEntries(charmNodes.map(node => [node.id, 0]))
    },
    totals: {
      kills: 0,
      deaths: 0,
      elites: 0,
      runesCast: 0,
      goldLooted: 0,
      loot: {}
    },
    log: [
      {
        time: now,
        type: "level",
        text: "Welcome to Runevale."
      }
    ]
  };
}
