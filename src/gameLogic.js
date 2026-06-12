import {
  BESTIARY_KILL_TIERS,
  BOUNTY_ROTATION_SECONDS,
  DEPOT_BASE_SLOTS,
  GARDEN_PLOT_COUNT,
  INVENTORY_SIZE,
  MAX_LOG,
  MARKET_ROTATION_SECONDS,
  NOTICE_ROTATION_SECONDS,
  PREY_ROTATION_SECONDS,
  PREY_SLOT_COUNT,
  TRAINING_STAMINA_MAX,
  VOCATION_MAX_RANK,
  achievements,
  alchemyBrews,
  activities,
  arenaTrials,
  areas,
  attackModes,
  auraStyles,
  battleRhythms,
  bountyMissions,
  bountyPerks,
  bosses,
  boostLab,
  campfireNodes,
  cardAlbumCards,
  cardAlbumPack,
  catalystNodes,
  charmNodes,
  chronicleEntries,
  chronicleNodes,
  companions,
  constellationNodes,
  craftingRecipes,
  dailyRewardTrack,
  dreamWeaves,
  dungeons,
  eliteAffixes,
  enhancementSlots,
  expeditionRoutes,
  festivalEvents,
  forgeOrders,
  fortuneWheelCooldown,
  fortuneWheelSegments,
  freshState,
  gardenSeeds,
  glyphPatterns,
  houseDeeds,
  houseFurnishings,
  hirelingContracts,
  hunterContracts,
  imbuements,
  items,
  itemRarities,
  loadoutPresets,
  marketOrders,
  monsters,
  milestoneMissions,
  momentumPerks,
  museumExhibits,
  masteryNodes,
  mountStable,
  noticeOrders,
  prayers,
  preyCards,
  prismNodes,
  outfitSets,
  questLines,
  researchProjects,
  relics,
  riftGates,
  runes,
  seasonTrack,
  shopStock,
  skillFocuses,
  soulNodes,
  spells,
  taskTemplates,
  templeBlessings,
  townUpgrades,
  trainingDrills,
  treasureChests,
  trophyCases,
  vocations,
  worldEvents
} from "./gameData.js";

const SUPPLY_BELT_ITEM_IDS = ["health_potion", "mana_potion", "ham", "raw_fish"];
const STAMINA_MAX_SECONDS = 42 * 3600;
const STAMINA_GREEN_SECONDS = 40 * 3600;
const STAMINA_TIRED_SECONDS = 14 * 3600;
const MOMENTUM_TIERS = [
  { id: "warming", label: "Warming", kills: 0, xp: 0, gold: 0, loot: 0, damage: 0 },
  { id: "steady", label: "Steady", kills: 10, xp: 0.02, gold: 0.01, loot: 0.01, damage: 0.01 },
  { id: "hot", label: "Hot", kills: 25, xp: 0.04, gold: 0.025, loot: 0.02, damage: 0.02 },
  { id: "surging", label: "Surging", kills: 50, xp: 0.07, gold: 0.04, loot: 0.035, damage: 0.035 },
  { id: "unstoppable", label: "Unstoppable", kills: 100, xp: 0.11, gold: 0.065, loot: 0.05, damage: 0.055 }
];

export function normalizeGameState(saved) {
  const base = freshState();
  const source = saved || {};
  const game = {
    ...base,
    ...cloneGame(source),
    player: { ...base.player, ...(source.player || {}) },
    stamina: normalizeStamina(source.stamina || base.stamina),
    skills: { ...base.skills, ...(source.skills || {}) },
    equipment: { ...base.equipment, ...(source.equipment || {}) },
    cooldowns: { ...base.cooldowns, ...(source.cooldowns || {}) },
    buffs: { ...base.buffs, ...(source.buffs || {}) },
    flags: { ...base.flags, ...(source.flags || {}) },
    automation: { ...base.automation, ...(source.automation || {}) },
    loadoutStudio: normalizeLoadoutStudio(source.loadoutStudio || base.loadoutStudio),
    skillFocusStudio: normalizeSkillFocusStudio(source.skillFocusStudio || base.skillFocusStudio),
    campfireWorkshop: normalizeCampfireWorkshop(source.campfireWorkshop || base.campfireWorkshop),
    prismLab: normalizePrismLab(source.prismLab || base.prismLab),
    ui: normalizeUi(source.ui || base.ui),
    depot: normalizeDepot(source.depot || base.depot),
    bank: normalizeBank(source.bank || base.bank),
    offline: normalizeOffline(source.offline || base.offline),
    hirelings: normalizeHirelings(source.hirelings || base.hirelings),
    vocation: normalizeVocation(source.vocation || base.vocation),
    activity: { ...base.activity, ...(source.activity || {}) },
    crafting: {
      ...base.crafting,
      ...(source.crafting || {}),
      crafted: { ...base.crafting.crafted, ...((source.crafting || {}).crafted || {}) }
    },
    upgrades: normalizeUpgrades(source.upgrades || base.upgrades),
    bosses: normalizeBosses(source.bosses || base.bosses),
    quests: normalizeQuests(source.quests || base.quests),
    relics: {
      unlocked: { ...base.relics.unlocked, ...((source.relics || {}).unlocked || {}) }
    },
    mastery: {
      points: Math.max(0, Number((source.mastery || base.mastery).points || 0)),
      nodes: normalizeMasteryNodes((source.mastery || base.mastery).nodes || base.mastery.nodes)
    },
    companions: normalizeCompanions(source.companions || base.companions),
    dungeons: normalizeDungeons(source.dungeons || base.dungeons),
    enhancements: normalizeEnhancements(source.enhancements || base.enhancements),
    forge: normalizeForge(source.forge || base.forge),
    housing: normalizeHousing(source.housing || base.housing),
    trophies: normalizeTrophies(source.trophies || base.trophies),
    imbuements: normalizeImbuements(source.imbuements || base.imbuements),
    market: normalizeMarket(source.market || base.market),
    noticeBoard: normalizeNoticeBoard(source.noticeBoard || base.noticeBoard),
    bountyBoard: normalizeBountyBoard(source.bountyBoard || base.bountyBoard),
    season: normalizeSeason(source.season || base.season),
    milestoneBoard: normalizeMilestoneBoard(source.milestoneBoard || base.milestoneBoard),
    dailyRewards: normalizeDailyRewards(source.dailyRewards || base.dailyRewards),
    boosts: normalizeBoosts(source.boosts || base.boosts),
    catalysts: normalizeCatalysts(source.catalysts || base.catalysts),
    fortuneWheel: normalizeFortuneWheel(source.fortuneWheel || base.fortuneWheel),
    alchemyLab: normalizeAlchemyLab(source.alchemyLab || base.alchemyLab),
    arenaTrials: normalizeArenaTrials(source.arenaTrials || base.arenaTrials),
    cardAlbum: normalizeCardAlbum(source.cardAlbum || base.cardAlbum),
    researchLab: normalizeResearchLab(source.researchLab || base.researchLab),
    relicGarden: normalizeRelicGarden(source.relicGarden || base.relicGarden),
    soulShrine: normalizeSoulShrine(source.soulShrine || base.soulShrine),
    treasureVault: normalizeTreasureVault(source.treasureVault || base.treasureVault),
    chronicleLibrary: normalizeChronicleLibrary(source.chronicleLibrary || base.chronicleLibrary),
    riftGates: normalizeRiftGates(source.riftGates || base.riftGates),
    starfallAtlas: normalizeStarfallAtlas(source.starfallAtlas || base.starfallAtlas),
    dreamObservatory: normalizeDreamObservatory(source.dreamObservatory || base.dreamObservatory),
    glyphWorkshop: normalizeGlyphWorkshop(source.glyphWorkshop || base.glyphWorkshop),
    curioMuseum: normalizeCurioMuseum(source.curioMuseum || base.curioMuseum),
    festivalBoard: normalizeFestivalBoard(source.festivalBoard || base.festivalBoard),
    auraStudio: normalizeAuraStudio(source.auraStudio || base.auraStudio),
    battleRhythm: normalizeBattleRhythm(source.battleRhythm || base.battleRhythm),
    combatMomentum: normalizeCombatMomentum(source.combatMomentum || base.combatMomentum),
    prey: normalizePrey(source.prey || base.prey),
    outfits: normalizeOutfits(source.outfits || base.outfits),
    expeditions: normalizeExpeditions(source.expeditions || base.expeditions),
    mounts: normalizeMounts(source.mounts || base.mounts),
    supplyBelt: normalizeSupplyBelt(source.supplyBelt || base.supplyBelt),
    runePouch: normalizeRunePouch(source.runePouch || base.runePouch),
    contracts: normalizeContracts(source.contracts || base.contracts),
    training: normalizeTraining(source.training || base.training),
    prayer: normalizePrayer(source.prayer || base.prayer),
    temple: normalizeTemple(source.temple || base.temple),
    elites: normalizeElites(source.elites || base.elites),
    world: normalizeWorld(source.world || base.world),
    bestiary: { ...base.bestiary, ...(source.bestiary || {}) },
    charms: normalizeCharms(source.charms || base.charms),
    totals: {
      ...base.totals,
      ...(source.totals || {}),
      loot: { ...(base.totals.loot || {}), ...((source.totals || {}).loot || {}) }
    }
  };

  game.inventory = Array.isArray(source.inventory) ? source.inventory.slice(0, INVENTORY_SIZE) : base.inventory;
  while (game.inventory.length < INVENTORY_SIZE) game.inventory.push(null);
  game.log = Array.isArray(source.log) ? source.log.slice(0, MAX_LOG) : base.log;
  game.tasks = normalizeTasks(source.tasks || base.tasks);

  if (!getArea(game.activeAreaId)) game.activeAreaId = "rat_cellars";
  if (!attackModes[game.attackMode]) game.attackMode = "balanced";
  if (!game.activity || !activities[game.activity.id]) game.activity = { id: null, progress: 0 };
  if (!dungeons.some(dungeon => dungeon.id === game.dungeons.activeId)) game.dungeons.activeId = "";
  if (!companions.some(companion => companion.id === game.companions.activeId)) game.companions.activeId = "";
  if (!hunterContracts.some(contract => contract.id === game.contracts.activeId)) game.contracts.activeId = hunterContracts[0]?.id || "";
  if (!prayers.some(prayer => prayer.id === game.prayer.activeId)) game.prayer.activeId = "";
  if (!runes.some(rune => rune.id === game.automation.autoRuneId)) game.automation.autoRuneId = "";
  if (!game.crafting || !craftingRecipes.some(recipe => recipe.id === game.crafting.activeRecipeId)) {
    game.crafting = { ...game.crafting, activeRecipeId: null, progress: 0 };
  }
  clampVitals(game);
  return game;
}

export function applyOfflineProgress(game) {
  const next = cloneGame(game);
  const elapsed = Math.max(0, Math.floor((Date.now() - (next.lastSaved || Date.now())) / 1000));
  const seconds = Math.min(elapsed, 21600);
  if (seconds < 5) return next;

  const beforeKills = next.totals.kills;
  const beforeGold = next.totals.goldLooted;
  const beforeTraining = next.training?.totalSeconds || 0;
  const beforeRested = Math.floor(Number(next.housing?.restedXp || 0));
  const beforeBankInterest = Number(next.bank?.pendingInterest || 0);
  const beforeExpeditions = Number(next.expeditions?.totalRuns || 0);
  const beforeMarketRotations = Number(next.market?.rotations || 0);
  const beforePreyCompleted = Number(next.prey?.completed || 0);
  const wasHunting = next.hunting;

  for (let i = 0; i < seconds; i += 1) {
    processCombatSecond(next, true);
  }

  const gainedKills = next.totals.kills - beforeKills;
  const gainedGold = next.totals.goldLooted - beforeGold;
  const trainedSeconds = Math.max(0, (next.training?.totalSeconds || 0) - beforeTraining);
  const restedGained = Math.max(0, Math.floor(Number(next.housing?.restedXp || 0)) - beforeRested);
  const bankInterest = Math.max(0, Math.floor(Number(next.bank?.pendingInterest || 0) - beforeBankInterest));
  const expeditions = Math.max(0, Math.floor(Number(next.expeditions?.totalRuns || 0) - beforeExpeditions));
  const marketRotations = Math.max(0, Math.floor(Number(next.market?.rotations || 0) - beforeMarketRotations));
  const preyCompleted = Math.max(0, Math.floor(Number(next.prey?.completed || 0) - beforePreyCompleted));
  const report = {
    at: Date.now(),
    seconds,
    capped: elapsed > seconds,
    mode: wasHunting ? "Hunting" : trainedSeconds > 0 ? "Training" : restedGained > 0 ? "House Rest" : "Town Rest",
    kills: gainedKills,
    gold: gainedGold,
    trainingSeconds: trainedSeconds,
    restedXp: restedGained,
    bankInterest,
    expeditions,
    marketRotations,
    preyCompleted
  };
  next.offline = normalizeOffline({
    ...(next.offline || {}),
    lastReport: report,
    unread: true,
    reports: Math.max(0, Number(next.offline?.reports || 0)) + 1,
    totalSeconds: Math.max(0, Number(next.offline?.totalSeconds || 0)) + seconds,
    totalKills: Math.max(0, Number(next.offline?.totalKills || 0)) + gainedKills,
    totalGold: Math.max(0, Number(next.offline?.totalGold || 0)) + gainedGold,
    totalTrainingSeconds: Math.max(0, Number(next.offline?.totalTrainingSeconds || 0)) + trainedSeconds,
    totalRestedXp: Math.max(0, Number(next.offline?.totalRestedXp || 0)) + restedGained,
    totalBankInterest: Math.max(0, Number(next.offline?.totalBankInterest || 0)) + bankInterest
  });
  addLog(
    next,
    wasHunting
      ? `Offline ${formatTime(seconds)}: ${gainedKills} kills, ${gainedGold} gold.`
      : trainedSeconds > 0
        ? `Offline ${formatTime(seconds)}: trained ${formatTime(trainedSeconds)}.`
      : restedGained > 0
        ? `Offline ${formatTime(seconds)}: house rested +${formatNumber(restedGained)} XP.`
      : `Offline ${formatTime(seconds)}: rested safely.`,
    wasHunting ? "loot" : "heal"
  );
  return next;
}

export function advanceGame(game, seconds = 1) {
  const next = cloneGame(game);
  for (let i = 0; i < seconds; i += 1) {
    processCombatSecond(next, false);
  }
  return next;
}

export function toggleHunt(game) {
  return mutateGame(game, next => {
    next.hunting = !next.hunting;
    if (next.hunting && !next.enemy) spawnEnemy(next);
    addLog(next, next.hunting ? "You enter the hunting ground." : "You leave combat stance.");
  });
}

export function selectArea(game, areaId) {
  return mutateGame(game, next => {
    const area = getArea(areaId);
    if (!area || next.player.level < area.minLevel) return;
    next.activeAreaId = area.id;
    next.enemy = null;
    next.cooldowns.monster = 1;
    addLog(next, `Travelled to ${area.name}.`);
    if (next.hunting) spawnEnemy(next);
  });
}

export function setAttackMode(game, mode) {
  return mutateGame(game, next => {
    if (attackModes[mode]) next.attackMode = mode;
  });
}

export function activateLoadoutAction(game, loadoutId) {
  return mutateGame(game, next => {
    const loadout = loadoutPresets.find(entry => entry.id === loadoutId);
    if (!loadout) return;
    if (next.player.level < loadout.minLevel) {
      addLog(next, `${loadout.name} unlocks at level ${loadout.minLevel}.`);
      return;
    }
    if (!next.loadoutStudio) next.loadoutStudio = normalizeLoadoutStudio();
    next.loadoutStudio.activeId = loadout.id;
    next.attackMode = loadout.attackMode;
    next.loadoutStudio.swaps = Math.max(0, Math.floor(Number(next.loadoutStudio.swaps || 0))) + 1;
    next.loadoutStudio.lastSwap = {
      id: loadout.id,
      name: loadout.name,
      attackMode: loadout.attackMode,
      at: Date.now()
    };
    const history = Array.isArray(next.loadoutStudio.history) ? next.loadoutStudio.history : [];
    next.loadoutStudio.history = [next.loadoutStudio.lastSwap, ...history].slice(0, 8);
    addLog(next, `${loadout.name} loadout equipped.`, "level");
  });
}

export function activateSkillFocusAction(game, focusId) {
  return mutateGame(game, next => {
    const focus = skillFocuses.find(entry => entry.id === focusId);
    if (!focus) return;
    if (next.player.level < focus.minLevel) {
      addLog(next, `${focus.name} unlocks at level ${focus.minLevel}.`);
      return;
    }
    if (!next.skillFocusStudio) next.skillFocusStudio = normalizeSkillFocusStudio();
    next.skillFocusStudio.activeId = focus.id;
    next.skillFocusStudio.swaps = Math.max(0, Math.floor(Number(next.skillFocusStudio.swaps || 0))) + 1;
    next.skillFocusStudio.lastSwap = {
      id: focus.id,
      name: focus.name,
      skill: focus.skill,
      at: Date.now()
    };
    const history = Array.isArray(next.skillFocusStudio.history) ? next.skillFocusStudio.history : [];
    next.skillFocusStudio.history = [next.skillFocusStudio.lastSwap, ...history].slice(0, 8);
    addLog(next, `${focus.name} selected.`, "level");
  });
}

export function buyCampfireNodeAction(game, nodeId) {
  return mutateGame(game, next => {
    const node = campfireNodes.find(entry => entry.id === nodeId);
    if (!node) return;
    if (!next.campfireWorkshop) next.campfireWorkshop = normalizeCampfireWorkshop();
    const rank = getCampfireNodeRank(next, node.id);
    if (rank >= node.max) {
      addLog(next, `${node.name} is already fully kindled.`);
      return;
    }
    if (next.player.level < node.minLevel) {
      addLog(next, `${node.name} requires level ${node.minLevel}.`);
      return;
    }
    const cost = getCampfireNodeCost(next, node.id);
    if (next.campfireWorkshop.embers < cost) {
      addLog(next, `${node.name} needs ${formatNumber(cost)} campfire embers.`);
      return;
    }
    next.campfireWorkshop.embers -= cost;
    next.campfireWorkshop.spentEmbers = Math.max(0, Math.floor(Number(next.campfireWorkshop.spentEmbers || 0))) + cost;
    next.campfireWorkshop.nodes[node.id] = rank + 1;
    next.campfireWorkshop.purchases = Math.max(0, Math.floor(Number(next.campfireWorkshop.purchases || 0))) + 1;
    next.campfireWorkshop.lastPurchase = {
      id: node.id,
      name: node.name,
      rank: rank + 1,
      bonus: formatCampfireBonus(node.bonus, (rank + 1) * (node.value || 0)),
      at: Date.now()
    };
    const history = Array.isArray(next.campfireWorkshop.history) ? next.campfireWorkshop.history : [];
    next.campfireWorkshop.history = [next.campfireWorkshop.lastPurchase, ...history].slice(0, 8);
    addLog(next, `${node.name} kindled to rank ${rank + 1}/${node.max}.`, "level");
  });
}

export function buyPrismNodeAction(game, nodeId) {
  return mutateGame(game, next => {
    const node = prismNodes.find(entry => entry.id === nodeId);
    if (!node) return;
    if (!next.prismLab) next.prismLab = normalizePrismLab();
    const rank = getPrismNodeRank(next, node.id);
    if (rank >= node.max) {
      addLog(next, `${node.name} is already fully refracted.`);
      return;
    }
    if (next.player.level < node.minLevel) {
      addLog(next, `${node.name} requires level ${node.minLevel}.`);
      return;
    }
    const cost = getPrismNodeCost(next, node.id);
    if (next.prismLab.shards < cost) {
      addLog(next, `${node.name} needs ${formatNumber(cost)} prism shards.`);
      return;
    }
    next.prismLab.shards -= cost;
    next.prismLab.spentShards = Math.max(0, Math.floor(Number(next.prismLab.spentShards || 0))) + cost;
    next.prismLab.nodes[node.id] = rank + 1;
    next.prismLab.purchases = Math.max(0, Math.floor(Number(next.prismLab.purchases || 0))) + 1;
    next.prismLab.lastPurchase = {
      id: node.id,
      name: node.name,
      rank: rank + 1,
      bonus: formatPrismBonus(node.bonus, (rank + 1) * (node.value || 0)),
      at: Date.now()
    };
    const history = Array.isArray(next.prismLab.history) ? next.prismLab.history : [];
    next.prismLab.history = [next.prismLab.lastPurchase, ...history].slice(0, 8);
    addLog(next, `${node.name} refracted to rank ${rank + 1}/${node.max}.`, "level");
  });
}

export function setFlag(game, key, value) {
  return mutateGame(game, next => {
    next.flags[key] = value;
  });
}

export function setAutomationAction(game, key, value) {
  return mutateGame(game, next => {
    if (!Object.hasOwn(next.automation, key)) return;
    next.automation[key] = value;
  });
}

export function setUiPreferenceAction(game, key, value) {
  return mutateGame(game, next => {
    next.ui = normalizeUi({ ...(next.ui || {}), [key]: value });
    addLog(next, "Interface vibe updated.", "plain");
  });
}

export function setDepotOptionAction(game, key, value) {
  return mutateGame(game, next => {
    if (!Object.hasOwn(next.depot, key) || key === "items") return;
    next.depot[key] = Boolean(value);
  });
}

export function clearOfflineReportAction(game) {
  return mutateGame(game, next => {
    next.offline = normalizeOffline({ ...(next.offline || {}), unread: false });
  });
}

export function upgradeHirelingAction(game, hirelingId) {
  return mutateGame(game, next => {
    const hireling = hirelingContracts.find(entry => entry.id === hirelingId);
    if (!hireling) return;
    if (!next.hirelings) next.hirelings = normalizeHirelings();
    const level = Math.max(0, Math.floor(Number(next.hirelings.workers?.[hirelingId] || 0)));
    if (level >= hireling.max) return;
    if (next.player.level < hireling.minLevel) {
      addLog(next, `${hireling.name} requires level ${hireling.minLevel}.`);
      return;
    }
    const cost = getHirelingCost(next, hirelingId);
    if (!canPayItemCost(next, cost)) {
      addLog(next, `${hireling.name} contract needs more payment.`);
      return;
    }
    payItemCost(next, cost);
    next.hirelings.workers[hirelingId] = level + 1;
    if (!next.hirelings.remaining[hirelingId]) next.hirelings.remaining[hirelingId] = getHirelingDuration(next, hireling, level + 1);
    next.hirelings.spentGold = Math.max(0, Number(next.hirelings.spentGold || 0)) + (cost.gold || 0);
    addLog(next, `${level ? "Upgraded" : "Hired"} ${hireling.name} to rank ${level + 1}.`, "level");
  });
}

export function chooseVocationAction(game, vocationId) {
  return mutateGame(game, next => {
    const vocation = vocations.find(entry => entry.id === vocationId);
    if (!vocation || next.vocation?.id || next.player.level < vocation.minLevel) return;
    next.vocation = {
      id: vocation.id,
      rank: 1,
      marks: Math.max(0, Number(next.vocation?.marks || 0)),
      promoted: false
    };
    addLog(next, `Joined ${vocation.order} as a ${vocation.name}.`, "level");
  });
}

export function trainVocationRankAction(game) {
  return mutateGame(game, next => {
    const summary = getVocationSummary(next);
    if (!summary.vocation || summary.rank >= VOCATION_MAX_RANK) return;
    const cost = getVocationRankCost(next);
    if (next.player.gold < cost.gold || summary.marks < cost.marks) {
      addLog(next, "Guild training needs more gold or marks.");
      return;
    }
    next.player.gold -= cost.gold;
    next.vocation.marks -= cost.marks;
    next.vocation.rank += 1;
    addLog(next, `${summary.vocation.name} training reached rank ${next.vocation.rank}.`, "level");
  });
}

export function promoteVocationAction(game) {
  return mutateGame(game, next => {
    const summary = getVocationSummary(next);
    if (!summary.vocation || summary.promoted) return;
    const cost = getVocationPromotionCost(next);
    if (next.player.level < summary.vocation.promotionLevel || next.player.gold < cost.gold || summary.marks < cost.marks) {
      addLog(next, "Promotion requirements are not met.");
      return;
    }
    next.player.gold -= cost.gold;
    next.vocation.marks -= cost.marks;
    next.vocation.promoted = true;
    addLog(next, `Promoted to ${summary.vocation.promotedName}.`, "level");
  });
}

export function selectContractAction(game, contractId) {
  return mutateGame(game, next => {
    const contract = hunterContracts.find(entry => entry.id === contractId);
    if (!contract || next.player.level < contract.minLevel) return;
    next.contracts.activeId = contract.id;
    addLog(next, `${contract.name} is now tracked.`, "level");
  });
}

export function claimContractAction(game, contractId) {
  return mutateGame(game, next => {
    const status = getContractStatus(next, contractId);
    if (!status.contract || status.locked || !status.complete) return;
    const contract = status.contract;
    const rewardMultiplier = 1 + masteryRank(next, "contract_broker") * 0.05;
    next.contracts.progress[contract.id] = Math.max(0, status.progress - contract.target);
    next.contracts.completions[contract.id] = status.completions + 1;
    const gold = applyGoldBonus(next, Math.floor((contract.rewards.gold || 0) * rewardMultiplier));
    const xp = applyXpBonus(next, Math.floor((contract.rewards.xp || 0) * rewardMultiplier));
    next.player.gold += gold;
    next.totals.goldLooted += gold;
    addPlayerXp(next, xp);
    if (contract.rewards.item) addInventory(next, contract.rewards.item[0], contract.rewards.item[1]);
    if (contract.rewards.masteryPoints) next.mastery.points += contract.rewards.masteryPoints;
    addLog(next, `${contract.name} paid out. +${xp} XP, ${gold} gold.`, "level");
  });
}

export function claimBestiaryRewardsAction(game, monsterId = "") {
  return mutateGame(game, next => {
    const ids = monsterId && monsters[monsterId] ? [monsterId] : Object.keys(monsters);
    const gained = collectBestiaryCharmPoints(next, ids);
    if (gained > 0) {
      addLog(next, `Bestiary lore claimed. +${gained} charm points.`, "level");
    }
  });
}

export function buyCharmNodeAction(game, nodeId) {
  return mutateGame(game, next => {
    const node = charmNodes.find(entry => entry.id === nodeId);
    if (!node) return;
    const rank = next.charms?.nodes?.[node.id] || 0;
    if (rank >= node.max) return;
    const cost = getCharmNodeCost(next, node.id);
    if ((next.charms?.points || 0) < cost) return;
    next.charms.points -= cost;
    next.charms.nodes[node.id] = rank + 1;
    addLog(next, `${node.name} charm advanced to ${rank + 1}/${node.max}.`, "level");
  });
}

export function startPrayerAction(game, prayerId) {
  return mutateGame(game, next => {
    const prayer = prayers.find(entry => entry.id === prayerId);
    if (!prayer) return;
    if (next.prayer.activeId === prayer.id) {
      next.prayer.activeId = "";
      next.prayer.remaining = 0;
      addLog(next, `${prayer.name} fades.`);
      return;
    }
    if (next.player.level < prayer.minLevel) {
      addLog(next, `${prayer.name} requires level ${prayer.minLevel}.`);
      return;
    }
    const cost = getPrayerCost(next, prayer.id);
    if (next.player.gold < cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    next.player.gold -= cost;
    next.prayer.activeId = prayer.id;
    next.prayer.remaining = getPrayerDuration(next, prayer);
    addLog(next, `${prayer.name} is active.`, "heal");
  });
}

export function buyTempleBlessingAction(game, blessingId) {
  return mutateGame(game, next => {
    const blessing = templeBlessings.find(entry => entry.id === blessingId);
    if (!blessing) return;
    if (next.temple?.blessings?.[blessing.id]) return;
    if (next.player.level < blessing.minLevel) {
      addLog(next, `${blessing.name} requires level ${blessing.minLevel}.`);
      return;
    }
    const cost = getTempleBlessingCost(next, blessing.id);
    if (next.player.gold < cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    next.player.gold -= cost;
    next.temple.blessings[blessing.id] = true;
    next.temple.offerings = Math.max(0, Number(next.temple.offerings || 0)) + cost;
    addLog(next, `${blessing.name} granted.`, "heal");
  });
}

export function buyAmuletChargeAction(game) {
  return mutateGame(game, next => {
    const summary = getTempleSummary(next);
    if (summary.amuletCharges >= summary.amuletMax) return;
    const cost = getAmuletChargeCost(next);
    if (next.player.gold < cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    next.player.gold -= cost;
    next.temple.amuletCharges += 1;
    next.temple.offerings = Math.max(0, Number(next.temple.offerings || 0)) + cost;
    addLog(next, `Amulet charge prepared (${next.temple.amuletCharges}/${summary.amuletMax}).`, "heal");
  });
}

export function startDungeonAction(game, dungeonId) {
  return mutateGame(game, next => {
    const dungeon = dungeons.find(entry => entry.id === dungeonId);
    if (!dungeon) return;
    if (next.player.level < dungeon.minLevel) {
      addLog(next, `${dungeon.name} requires level ${dungeon.minLevel}.`);
      return;
    }
    next.dungeons.activeId = dungeon.id;
    next.dungeons.wave = 0;
    next.hunting = true;
    spawnDungeonWave(next);
    addLog(next, `${dungeon.name} started.`, "level");
  });
}

export function recruitCompanionAction(game, companionId) {
  return mutateGame(game, next => {
    const companion = companions.find(entry => entry.id === companionId);
    if (!companion) return;
    const owned = next.companions.owned[companionId];
    const level = owned?.level || 0;
    const cost = getCompanionCost(next, companionId);
    if (next.player.gold < cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    next.player.gold -= cost;
    next.companions.owned[companionId] = { level: level + 1 };
    next.companions.activeId = companionId;
    addLog(next, `${companion.name} is now level ${level + 1}.`, "level");
  });
}

export function setActiveCompanionAction(game, companionId) {
  return mutateGame(game, next => {
    if (companionId && !next.companions.owned[companionId]) return;
    next.companions.activeId = companionId;
  });
}

export function enhanceEquipmentAction(game, slot) {
  return mutateGame(game, next => {
    if (!enhancementSlots.includes(slot) || !next.equipment[slot]) return;
    const level = next.enhancements[slot] || 0;
    if (level >= 10) return;
    const cost = getEnhancementCost(next, slot);
    if (
      next.player.gold < cost.gold ||
      countOwnedItem(next, "iron_ore") < cost.iron ||
      countOwnedItem(next, "demon_essence") < cost.essence ||
      getForgeDust(next) < cost.dust ||
      getForgeCores(next) < cost.cores
    ) {
      addLog(next, "Enhancement needs more materials.");
      return;
    }
    next.player.gold -= cost.gold;
    if (cost.iron > 0) removeOwnedItem(next, "iron_ore", cost.iron);
    if (cost.essence > 0) removeOwnedItem(next, "demon_essence", cost.essence);
    spendForgeMaterials(next, cost);
    next.enhancements[slot] = level + 1;
    next.forge.reforges = Math.max(0, Number(next.forge.reforges || 0)) + 1;
    next.forge.investedGold = Math.max(0, Number(next.forge.investedGold || 0)) + cost.gold;
    addLog(next, `${items[next.equipment[slot]].name} enhanced to +${level + 1}.`, "level");
  });
}

export function buyForgeOrderAction(game, orderId) {
  return mutateGame(game, next => {
    const order = forgeOrders.find(entry => entry.id === orderId);
    if (!order) return;
    if (next.player.level < order.minLevel) {
      addLog(next, `${order.name} requires level ${order.minLevel}.`);
      return;
    }
    const rank = next.forge?.orders?.[order.id] || 0;
    if (rank >= order.max) return;
    const cost = getForgeOrderCost(next, order.id);
    if (next.player.gold < cost.gold || getForgeDust(next) < cost.dust || getForgeCores(next) < cost.cores) {
      addLog(next, `${order.name} needs more forge materials.`);
      return;
    }
    next.player.gold -= cost.gold;
    spendForgeMaterials(next, cost);
    next.forge.orders[order.id] = rank + 1;
    next.forge.investedGold = Math.max(0, Number(next.forge.investedGold || 0)) + cost.gold;
    addLog(next, `${order.name} improved to rank ${rank + 1}.`, "level");
  });
}

export function salvageInventorySlotAction(game, index) {
  return mutateGame(game, next => {
    const entry = next.inventory[index];
    if (!entry || !items[entry.id]?.slot) return;
    const value = getForgeSalvageValue(entry.id, entry.qty);
    if (!value) return;
    next.inventory[index] = null;
    awardForgeMaterials(next, value);
    addLog(next, `Salvaged ${entry.qty} ${items[entry.id].name} for ${value.dust} dust${value.cores ? ` and ${value.cores} cores` : ""}.`, "loot");
  });
}

export function salvageDepotItemAction(game, itemId, qty = 1) {
  return mutateGame(game, next => {
    const amount = Math.max(1, Math.floor(Number(qty || 1)));
    if (!items[itemId]?.slot || countStoredItem(next, itemId) < amount) return;
    const value = getForgeSalvageValue(itemId, amount);
    if (!value || !removeDepotItem(next, itemId, amount)) return;
    awardForgeMaterials(next, value);
    addLog(next, `Depot salvaged ${amount} ${items[itemId].name} for ${value.dust} dust${value.cores ? ` and ${value.cores} cores` : ""}.`, "loot");
  });
}

export function salvageAllForgeEquipmentAction(game, source = "inventory") {
  return mutateGame(game, next => {
    const totals = { dust: 0, cores: 0, qty: 0 };
    if (source === "depot") {
      Object.entries({ ...(next.depot?.items || {}) }).forEach(([itemId, qty]) => {
        if (!items[itemId]?.slot || qty <= 0) return;
        const value = getForgeSalvageValue(itemId, qty);
        if (!value || !removeDepotItem(next, itemId, qty)) return;
        totals.dust += value.dust;
        totals.cores += value.cores;
        totals.qty += value.qty;
      });
    } else {
      next.inventory.forEach((entry, index) => {
        if (!entry || !items[entry.id]?.slot) return;
        const value = getForgeSalvageValue(entry.id, entry.qty);
        if (!value) return;
        next.inventory[index] = null;
        totals.dust += value.dust;
        totals.cores += value.cores;
        totals.qty += value.qty;
      });
    }
    if (!totals.qty) {
      addLog(next, source === "depot" ? "No depot equipment to salvage." : "No backpack equipment to salvage.");
      return;
    }
    awardForgeMaterials(next, totals);
    addLog(next, `Salvaged ${totals.qty} equipment for ${totals.dust} dust${totals.cores ? ` and ${totals.cores} cores` : ""}.`, "loot");
  });
}

export function buyHouseDeedAction(game, deedId) {
  return mutateGame(game, next => {
    const deed = houseDeeds.find(entry => entry.id === deedId);
    if (!deed || next.housing?.deedId === deed.id) return;
    if (next.player.level < deed.minLevel) {
      addLog(next, `${deed.name} requires level ${deed.minLevel}.`);
      return;
    }
    const cost = getHouseDeedCost(next, deed.id);
    if (next.player.gold < cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    next.player.gold -= cost;
    if (!next.housing) next.housing = normalizeHousing();
    next.housing.deedId = deed.id;
    next.housing.visits = Math.max(0, Number(next.housing.visits || 0)) + 1;
    next.housing.investedGold = Math.max(0, Number(next.housing.investedGold || 0)) + cost;
    next.housing.restedXp = Math.min(getRestedXpMax(next), Math.max(0, Number(next.housing.restedXp || 0)) + Math.floor(deed.restedMax * 0.12));
    addLog(next, `${deed.name} deed signed in ${deed.city}.`, "level");
  });
}

export function upgradeHouseFurnitureAction(game, furnishingId) {
  return mutateGame(game, next => {
    const furnishing = houseFurnishings.find(entry => entry.id === furnishingId);
    if (!furnishing || !next.housing?.deedId) return;
    const rank = next.housing.furniture?.[furnishing.id] || 0;
    if (rank >= furnishing.max) return;
    const cost = getHouseFurnitureCost(next, furnishing.id);
    if (!canPayHouseCost(next, cost)) {
      addLog(next, `${furnishing.name} needs more materials.`);
      return;
    }
    payHouseCost(next, cost);
    next.housing.furniture[furnishing.id] = rank + 1;
    next.housing.investedGold = Math.max(0, Number(next.housing.investedGold || 0)) + cost.gold;
    addLog(next, `${furnishing.name} upgraded to ${rank + 1}/${furnishing.max}.`, "level");
  });
}

export function placeTrophyAction(game, trophyId) {
  return mutateGame(game, next => {
    const trophy = trophyCases.find(entry => entry.id === trophyId);
    if (!trophy) return;
    if (!next.trophies) next.trophies = normalizeTrophies();
    const status = getTrophyStatus(next, trophy.id);
    if (status.mounted) return;
    if (!status.hasHouse) {
      addLog(next, "You need a house before mounting trophies.");
      return;
    }
    if (status.locked || !status.requirementsMet) {
      addLog(next, `${trophy.name} has unfinished trophy requirements.`);
      return;
    }
    if (!status.hasSlot) {
      addLog(next, "Your trophy hall is full. Upgrade the Trophy Wall or buy a larger house.");
      return;
    }
    if (!canPayHouseCost(next, status.cost)) {
      addLog(next, `${trophy.name} needs more gold or creature products.`);
      return;
    }
    payHouseCost(next, status.cost);
    next.trophies.mounted[trophy.id] = true;
    next.trophies.spentGold = Math.max(0, Number(next.trophies.spentGold || 0)) + status.cost.gold;
    addLog(next, `${trophy.name} mounted in your house.`, "level");
  });
}

export function placeReadyTrophiesAction(game) {
  return mutateGame(game, next => {
    if (!next.trophies) next.trophies = normalizeTrophies();
    const totals = { mounted: 0, gold: 0, names: [] };

    trophyCases.forEach(trophy => {
      const status = getTrophyStatus(next, trophy.id);
      if (!status.ready || status.mounted || !status.hasSlot || !canPayHouseCost(next, status.cost)) return;
      payHouseCost(next, status.cost);
      next.trophies.mounted[trophy.id] = true;
      next.trophies.spentGold = Math.max(0, Number(next.trophies.spentGold || 0)) + status.cost.gold;
      totals.mounted += 1;
      totals.gold += status.cost.gold;
      totals.names.push(trophy.name);
    });

    if (!totals.mounted) {
      addLog(next, "No ready trophies to mount.");
      return;
    }

    const preview = totals.names.slice(0, 3).join(", ");
    const extra = totals.names.length > 3 ? ` and ${totals.names.length - 3} more` : "";
    addLog(next, `Mounted ${totals.mounted} trophies: ${preview}${extra}. Spent ${formatNumber(totals.gold)} gp.`, "level");
  });
}

export function restAtHouseAction(game) {
  return mutateGame(game, next => {
    const summary = getHousingSummary(next);
    if (!summary.deed) {
      addLog(next, "You need a house deed first.");
      return;
    }
    const gain = Math.floor(getHousingRestGain(next) * 120);
    if (gain <= 0 || summary.restedXp >= summary.restedMax) {
      addLog(next, "Your bed is already fully rested.");
      return;
    }
    next.housing.restedXp = Math.min(summary.restedMax, summary.restedXp + gain);
    next.housing.visits = Math.max(0, Number(next.housing.visits || 0)) + 1;
    addLog(next, `Rested at ${summary.deed.name}. +${formatNumber(Math.min(gain, summary.restedMax - summary.restedXp))} rested XP.`, "heal");
  });
}

export function startImbuementAction(game, imbuementId) {
  return mutateGame(game, next => {
    const imbuement = imbuements.find(entry => entry.id === imbuementId);
    if (!imbuement) return;
    if (!next.imbuements) next.imbuements = normalizeImbuements();
    if (next.player.level < imbuement.minLevel) {
      addLog(next, `${imbuement.name} requires level ${imbuement.minLevel}.`);
      return;
    }
    if ((next.imbuements.active?.[imbuement.id] || 0) > 0) {
      addLog(next, `${imbuement.name} is already active for ${formatTime(Math.ceil(next.imbuements.active[imbuement.id]))}.`);
      return;
    }
    if (!canPayImbuementCost(next, imbuement.cost)) {
      addLog(next, `${imbuement.name} needs more gold or creature products.`);
      return;
    }
    payImbuementCost(next, imbuement.cost);
    next.imbuements.active[imbuement.id] = imbuement.duration;
    next.imbuements.casts[imbuement.id] = Math.max(0, Number(next.imbuements.casts?.[imbuement.id] || 0)) + 1;
    next.imbuements.spentGold = Math.max(0, Number(next.imbuements.spentGold || 0)) + (imbuement.cost?.gold || 0);
    addLog(next, `${imbuement.name} bound to your ${imbuement.slot.toLowerCase()} for ${formatTime(imbuement.duration)}.`, "level");
  });
}

export function startReadyImbuementsAction(game) {
  return mutateGame(game, next => {
    if (!next.imbuements) next.imbuements = normalizeImbuements();
    const totals = { started: 0, gold: 0, seconds: 0, names: [] };

    imbuements.forEach(imbuement => {
      const status = getImbuementStatus(next, imbuement.id);
      if (!status.ready || status.active || status.locked || !canPayImbuementCost(next, status.cost)) return;
      payImbuementCost(next, status.cost);
      next.imbuements.active[imbuement.id] = imbuement.duration;
      next.imbuements.casts[imbuement.id] = Math.max(0, Number(next.imbuements.casts?.[imbuement.id] || 0)) + 1;
      next.imbuements.spentGold = Math.max(0, Number(next.imbuements.spentGold || 0)) + (status.cost?.gold || 0);
      totals.started += 1;
      totals.gold += status.cost?.gold || 0;
      totals.seconds += imbuement.duration;
      totals.names.push(imbuement.name);
    });

    if (!totals.started) {
      addLog(next, "No ready imbuements to bind.");
      return;
    }

    const preview = totals.names.slice(0, 3).join(", ");
    const extra = totals.names.length > 3 ? ` and ${totals.names.length - 3} more` : "";
    addLog(next, `Bound ${totals.started} imbuements: ${preview}${extra}. Spent ${formatNumber(totals.gold)} gp for ${formatTime(totals.seconds)} total charm time.`, "level");
  });
}

export function rotateWorldEventAction(game) {
  return mutateGame(game, next => {
    rotateWorldEvent(next);
  });
}

export function startBossAction(game, bossId) {
  return mutateGame(game, next => {
    const boss = bosses[bossId];
    const progress = next.bosses[bossId];
    if (!boss || !progress) return;
    if (next.player.level < boss.minLevel) {
      addLog(next, `${boss.name} requires level ${boss.minLevel}.`);
      return;
    }
    if (progress.cooldown > 0) {
      addLog(next, `${boss.name} returns in ${formatTime(Math.ceil(progress.cooldown))}.`);
      return;
    }
    next.hunting = true;
    next.enemy = createEnemyFromBase(boss, bossId, true);
    next.cooldowns.monster = Math.max(1, boss.speed);
    addLog(next, `${boss.name} challenges you.`, "level");
  });
}

export function activateInventorySlot(game, index) {
  return mutateGame(game, next => {
    const entry = next.inventory[index];
    if (!entry || !items[entry.id]) return;
    const item = items[entry.id];

    if (item.slot) {
      equipFromInventory(next, index);
      return;
    }

    if (item.use === "health") usePotion(next, entry.id, true);
    if (item.use === "mana") usePotion(next, entry.id, true);
    if (item.use === "food") useFood(next, entry.id, true);
  });
}

export function depositInventorySlotAction(game, index) {
  return mutateGame(game, next => {
    const entry = next.inventory[index];
    if (!entry || !items[entry.id]) return;
    if (!addDepotItem(next, entry.id, entry.qty)) return;
    next.inventory[index] = null;
    addLog(next, `Deposited ${entry.qty} ${items[entry.id].name}.`, "loot");
  });
}

export function depositBackpackItemsAction(game, mode = "materials") {
  return mutateGame(game, next => {
    let movedQty = 0;
    let movedStacks = 0;

    next.inventory.forEach((entry, index) => {
      if (!entry || !items[entry.id] || !matchesDepotMode(entry.id, mode)) return;
      if (!addDepotItem(next, entry.id, entry.qty, true)) return;
      movedQty += entry.qty;
      movedStacks += 1;
      next.inventory[index] = null;
    });

    if (movedQty <= 0) {
      addLog(next, "No matching backpack items for the depot.");
      return;
    }

    addLog(next, `Depot stored ${movedQty} items from ${movedStacks} stacks.`, "loot");
  });
}

export function withdrawDepotItemAction(game, itemId, qty = 1) {
  return mutateGame(game, next => {
    const item = items[itemId];
    if (!item) return;
    const available = countStoredItem(next, itemId);
    if (available <= 0) return;
    const amount = Math.max(1, Math.min(available, Number(qty) || 1));
    if (!addInventory(next, itemId, amount, false, { forceBackpack: true })) return;
    removeDepotItem(next, itemId, amount);
    addLog(next, `Withdrew ${amount} ${item.name}.`, "loot");
  });
}

export function unequipSlot(game, slot) {
  return mutateGame(game, next => {
    const id = next.equipment[slot];
    if (!id) return;
    if (!addInventory(next, id, 1)) {
      addLog(next, "No room in backpack.");
      return;
    }
    next.equipment[slot] = null;
    addLog(next, `Unequipped ${items[id].name}.`);
  });
}

export function castHealAction(game) {
  return mutateGame(game, next => {
    castHeal(next, true);
  });
}

export function drinkHealthPotionAction(game) {
  return mutateGame(game, next => {
    usePotion(next, "health_potion", true);
  });
}

export function drinkManaPotionAction(game) {
  return mutateGame(game, next => {
    usePotion(next, "mana_potion", true);
  });
}

export function eatFoodAction(game) {
  return mutateGame(game, next => {
    const foodId = countSupplyCharges(next, "ham") > 0 ? "ham" : countSupplyCharges(next, "raw_fish") > 0 ? "raw_fish" : null;
    if (foodId) {
      useFood(next, foodId, true);
    } else {
      addLog(next, "No food found.");
    }
  });
}

export function sellJunkAction(game) {
  return mutateGame(game, next => {
    let value = 0;
    next.inventory.forEach((entry, index) => {
      if (!entry || !items[entry.id] || !items[entry.id].junk) return;
      value += items[entry.id].value * entry.qty;
      next.inventory[index] = null;
    });

    if (value <= 0) {
      addLog(next, "No junk to sell.");
      return;
    }

    const boostedValue = Math.floor(value * (1 + upgradeLevel(next, "merchant_stall") * 0.1 + upgradeLevel(next, "vault_ledger") * 0.04));
    next.player.gold += boostedValue;
    addLog(next, `Sold junk for ${boostedValue} gold.`, "loot");
  });
}

export function sellDepotJunkAction(game) {
  return mutateGame(game, next => {
    let value = 0;
    Object.entries(next.depot.items || {}).forEach(([id, qty]) => {
      if (!items[id]?.junk || qty <= 0) return;
      value += items[id].value * qty;
      delete next.depot.items[id];
    });

    if (value <= 0) {
      addLog(next, "No depot junk to sell.");
      return;
    }

    const boostedValue = Math.floor(value * (1 + upgradeLevel(next, "merchant_stall") * 0.1 + upgradeLevel(next, "vault_ledger") * 0.04));
    next.player.gold += boostedValue;
    addLog(next, `Depot junk sold for ${boostedValue} gold.`, "loot");
  });
}

export function depositBankGoldAction(game, mode = "all") {
  return mutateGame(game, next => {
    if (!next.bank) next.bank = normalizeBank();
    const carried = Math.max(0, Math.floor(Number(next.player.gold || 0)));
    const amount = mode === "half" ? Math.floor(carried / 2) : Math.max(0, Math.floor(Number(mode) || carried));
    const deposit = Math.min(carried, amount);
    if (deposit <= 0) {
      addLog(next, "No carried gold to deposit.");
      return;
    }
    next.player.gold -= deposit;
    next.bank.gold += deposit;
    next.bank.deposited += deposit;
    addLog(next, `Deposited ${deposit} gold at the depot bank.`, "loot");
  });
}

export function withdrawBankGoldAction(game, mode = "all") {
  return mutateGame(game, next => {
    if (!next.bank) next.bank = normalizeBank();
    const stored = Math.max(0, Math.floor(Number(next.bank.gold || 0)));
    const amount = mode === "half" ? Math.floor(stored / 2) : Math.max(0, Math.floor(Number(mode) || stored));
    const withdraw = Math.min(stored, amount);
    if (withdraw <= 0) {
      addLog(next, "No banked gold to withdraw.");
      return;
    }
    next.bank.gold -= withdraw;
    next.bank.withdrawn += withdraw;
    next.player.gold += withdraw;
    addLog(next, `Withdrew ${withdraw} gold from the depot bank.`, "loot");
  });
}

export function collectBankInterestAction(game) {
  return mutateGame(game, next => {
    if (!next.bank) next.bank = normalizeBank();
    const interest = Math.floor(Number(next.bank.pendingInterest || 0));
    if (interest <= 0) {
      addLog(next, "No bank interest to collect.");
      return;
    }
    next.bank.pendingInterest = Math.max(0, Number(next.bank.pendingInterest || 0) - interest);
    next.player.gold += interest;
    next.bank.interestCollected += interest;
    addLog(next, `Collected ${interest} gold in bank interest.`, "loot");
  });
}

export function fulfillMarketOrderAction(game, orderId) {
  return mutateGame(game, next => {
    const status = getMarketOrderStatus(next, orderId);
    const order = status.order;
    if (!order) return;
    if (status.locked) {
      addLog(next, `${order.name} requires level ${order.minLevel}.`);
      return;
    }
    if (status.fulfilled) {
      addLog(next, `${order.name} is already settled this rotation.`);
      return;
    }
    if (order.type === "buy") {
      if (countOwnedItem(next, order.itemId) < order.qty) {
        addLog(next, `${order.name} needs ${order.qty} ${items[order.itemId]?.name || order.itemId}.`);
        return;
      }
      removeOwnedItem(next, order.itemId, order.qty);
      next.player.gold += status.price;
      next.market.goldEarned = Math.max(0, Number(next.market?.goldEarned || 0)) + status.price;
      next.market.itemsSold = Math.max(0, Number(next.market?.itemsSold || 0)) + order.qty;
      settleMarketOrder(next, order.id);
      addLog(next, `${order.name} bought ${order.qty} ${items[order.itemId].name} for ${status.price} gold.`, "loot");
      return;
    }

    if (next.player.gold < status.price) {
      addLog(next, "Not enough gold.");
      return;
    }
    if (!deliverMarketItem(next, order.itemId, order.qty)) {
      addLog(next, "No room for the market delivery.");
      return;
    }
    next.player.gold -= status.price;
    next.market.goldSpent = Math.max(0, Number(next.market?.goldSpent || 0)) + status.price;
    next.market.itemsBought = Math.max(0, Number(next.market?.itemsBought || 0)) + order.qty;
    settleMarketOrder(next, order.id);
    addLog(next, `${order.name} delivered ${order.qty} ${items[order.itemId].name} for ${status.price} gold.`, "loot");
  });
}

export function fulfillReadyMarketOrdersAction(game) {
  return mutateGame(game, next => {
    const activeIds = normalizeMarket(next.market).activeIds;
    const totals = { settled: 0, earned: 0, spent: 0, sold: 0, bought: 0 };

    activeIds.forEach(orderId => {
      const status = getMarketOrderStatus(next, orderId);
      const order = status.order;
      if (!order || status.locked || status.fulfilled || !status.ready) return;

      if (order.type === "buy") {
        if (countOwnedItem(next, order.itemId) < order.qty) return;
        removeOwnedItem(next, order.itemId, order.qty);
        next.player.gold += status.price;
        if (!next.market) next.market = normalizeMarket();
        next.market.goldEarned = Math.max(0, Number(next.market?.goldEarned || 0)) + status.price;
        next.market.itemsSold = Math.max(0, Number(next.market?.itemsSold || 0)) + order.qty;
        settleMarketOrder(next, order.id);
        totals.settled += 1;
        totals.earned += status.price;
        totals.sold += order.qty;
        return;
      }

      if (next.player.gold < status.price) return;
      if (!deliverMarketItem(next, order.itemId, order.qty)) return;
      next.player.gold -= status.price;
      if (!next.market) next.market = normalizeMarket();
      next.market.goldSpent = Math.max(0, Number(next.market?.goldSpent || 0)) + status.price;
      next.market.itemsBought = Math.max(0, Number(next.market?.itemsBought || 0)) + order.qty;
      settleMarketOrder(next, order.id);
      totals.settled += 1;
      totals.spent += status.price;
      totals.bought += order.qty;
    });

    if (!totals.settled) {
      addLog(next, "No ready market orders to settle.");
      return;
    }

    const parts = [];
    if (totals.earned) parts.push(`earned ${formatNumber(totals.earned)} gp`);
    if (totals.spent) parts.push(`spent ${formatNumber(totals.spent)} gp`);
    if (totals.sold) parts.push(`sold ${formatNumber(totals.sold)} items`);
    if (totals.bought) parts.push(`bought ${formatNumber(totals.bought)} items`);
    addLog(next, `Settled ${totals.settled} market orders: ${parts.join(", ")}.`, "loot");
  });
}

export function rotateMarketAction(game) {
  return mutateGame(game, next => {
    rotateMarket(next, false, true);
  });
}

export function rotateNoticeBoardAction(game) {
  return mutateGame(game, next => {
    rotateNoticeBoard(next, false, true);
  });
}

export function rotateBountyBoardAction(game) {
  return mutateGame(game, next => {
    rotateBountyBoard(next, false, true);
  });
}

export function claimNoticeOrderAction(game, noticeId) {
  return mutateGame(game, next => {
    const status = getNoticeOrderStatus(next, noticeId);
    const notice = status.notice;
    if (!notice) return;
    if (status.locked) {
      addLog(next, `${notice.name} requires level ${notice.minLevel}.`);
      return;
    }
    if (!status.offered) {
      addLog(next, `${notice.name} is not pinned to the current board.`);
      return;
    }
    if (status.claimed) {
      addLog(next, `${notice.name} is already stamped this rotation.`);
      return;
    }
    if (!status.ready) {
      addLog(next, `${notice.name} still needs ${status.remainingText}.`);
      return;
    }

    if (!next.noticeBoard) next.noticeBoard = normalizeNoticeBoard();
    next.noticeBoard.claimed[notice.id] = true;
    next.noticeBoard.completions = Math.max(0, Math.floor(Number(next.noticeBoard.completions || 0))) + 1;
    const xp = applyXpBonus(next, notice.reward?.xp || 0);
    const gold = applyGoldBonus(next, notice.reward?.gold || 0);
    if (xp > 0) {
      addPlayerXp(next, xp);
      next.noticeBoard.xpEarned = Math.max(0, Math.floor(Number(next.noticeBoard.xpEarned || 0))) + xp;
    }
    if (gold > 0) {
      next.player.gold += gold;
      next.totals.goldLooted += gold;
      next.noticeBoard.goldEarned = Math.max(0, Math.floor(Number(next.noticeBoard.goldEarned || 0))) + gold;
    }
    if (notice.reward?.item) {
      addInventory(next, notice.reward.item[0], notice.reward.item[1]);
    }
    if (notice.reward?.writs) {
      next.noticeBoard.writs = Math.max(0, Math.floor(Number(next.noticeBoard.writs || 0))) + notice.reward.writs;
    }
    addLog(next, `${notice.name} stamped. +${xp} XP, ${gold} gold${notice.reward?.writs ? `, ${notice.reward.writs} writs` : ""}.`, "level");
  });
}

export function claimBountyMissionAction(game, missionId) {
  return mutateGame(game, next => {
    const status = getBountyMissionStatus(next, missionId);
    const mission = status.mission;
    if (!mission) return;
    if (status.locked) {
      addLog(next, `${mission.name} requires level ${mission.minLevel}.`);
      return;
    }
    if (!status.offered) {
      addLog(next, `${mission.name} is not on the current bounty board.`);
      return;
    }
    if (status.claimed) {
      addLog(next, `${mission.name} is already claimed this rotation.`);
      return;
    }
    if (!status.ready) {
      addLog(next, `${mission.name} still needs ${status.remainingText}.`);
      return;
    }

    if (!next.bountyBoard) next.bountyBoard = normalizeBountyBoard();
    next.bountyBoard.claimed[mission.id] = true;
    next.bountyBoard.completions = Math.max(0, Math.floor(Number(next.bountyBoard.completions || 0))) + 1;
    const reward = grantBountyReward(next, mission.reward || {});
    next.bountyBoard.lastClaim = {
      id: mission.id,
      name: mission.name,
      reward: reward.text,
      at: Date.now()
    };
    const history = Array.isArray(next.bountyBoard.history) ? next.bountyBoard.history : [];
    next.bountyBoard.history = [next.bountyBoard.lastClaim, ...history].slice(0, 10);
    addLog(next, `${mission.name} bounty claimed. ${reward.text}`, "level");
  });
}

export function buyBountyPerkAction(game, perkId) {
  return mutateGame(game, next => {
    const perk = bountyPerks.find(entry => entry.id === perkId);
    if (!perk) return;
    if (!next.bountyBoard) next.bountyBoard = normalizeBountyBoard();
    const rank = getBountyPerkRank(next, perk.id);
    if (rank >= perk.max) {
      addLog(next, `${perk.name} is already fully stamped.`);
      return;
    }
    if (next.player.level < perk.minLevel) {
      addLog(next, `${perk.name} requires level ${perk.minLevel}.`);
      return;
    }
    const cost = getBountyPerkCost(next, perk.id);
    if (next.bountyBoard.medals < cost) {
      addLog(next, `${perk.name} needs ${formatNumber(cost)} bounty medals.`);
      return;
    }
    next.bountyBoard.medals -= cost;
    next.bountyBoard.spentMedals = Math.max(0, Math.floor(Number(next.bountyBoard.spentMedals || 0))) + cost;
    next.bountyBoard.perks[perk.id] = rank + 1;
    next.bountyBoard.lastPurchase = {
      id: perk.id,
      name: perk.name,
      rank: rank + 1,
      bonus: formatBountyBonus(perk.bonus, (rank + 1) * (perk.value || 0)),
      at: Date.now()
    };
    addLog(next, `${perk.name} stamped to rank ${rank + 1}/${perk.max}.`, "level");
  });
}

export function claimSeasonRewardAction(game, tierId) {
  return mutateGame(game, next => {
    const summary = getSeasonSummary(next);
    const row = summary.rows.find(entry => entry.id === tierId);
    if (!row) return;
    if (row.claimed) {
      addLog(next, `${row.name} is already claimed.`);
      return;
    }
    if (!row.ready) {
      addLog(next, `${row.name} needs ${formatNumber(Math.max(0, row.points - summary.points))} more season points.`);
      return;
    }
    if (!next.season) next.season = normalizeSeason();
    next.season.claimed[row.id] = true;
    next.season.claimedCount = Math.max(0, Math.floor(Number(next.season.claimedCount || 0))) + 1;
    const { xp, gold } = grantSeasonReward(next, row);
    addLog(next, `${row.name} season reward claimed. +${xp} XP, ${gold} gold.`, "level");
  });
}

export function claimReadySeasonRewardsAction(game) {
  return mutateGame(game, next => {
    if (!next.season) next.season = normalizeSeason();
    const totals = { claimed: 0, xp: 0, gold: 0, names: [] };

    for (let index = 0; index < seasonTrack.length; index += 1) {
      const summary = getSeasonSummary(next);
      const row = summary.rows.find(entry => entry.ready);
      if (!row) break;
      next.season.claimed[row.id] = true;
      next.season.claimedCount = Math.max(0, Math.floor(Number(next.season.claimedCount || 0))) + 1;
      const reward = grantSeasonReward(next, row);
      totals.claimed += 1;
      totals.xp += reward.xp;
      totals.gold += reward.gold;
      totals.names.push(row.name);
    }

    if (!totals.claimed) {
      addLog(next, "No season rewards are ready.");
      return;
    }

    const preview = totals.names.slice(0, 3).join(", ");
    const extra = totals.names.length > 3 ? ` and ${totals.names.length - 3} more` : "";
    addLog(next, `Claimed ${totals.claimed} season rewards: ${preview}${extra}. +${formatNumber(totals.xp)} XP, ${formatNumber(totals.gold)} gold.`, "level");
  });
}

export function claimMilestoneAction(game, milestoneId) {
  return mutateGame(game, next => {
    const summary = getMilestoneBoardSummary(next);
    const row = summary.rows.find(entry => entry.id === milestoneId);
    if (!row) return;
    if (row.claimed) {
      addLog(next, `${row.name} milestone is already claimed.`);
      return;
    }
    if (!row.ready) {
      addLog(next, `${row.name} needs ${formatNumber(row.remaining)} more progress.`);
      return;
    }
    if (!next.milestoneBoard) next.milestoneBoard = normalizeMilestoneBoard();
    next.milestoneBoard.claimed[row.id] = true;
    next.milestoneBoard.claimedCount = Math.max(0, Math.floor(Number(next.milestoneBoard.claimedCount || 0))) + 1;
    grantMilestoneReward(next, row);
    addLog(next, `${row.name} milestone claimed. ${row.rewardText}.`, "level");
  });
}

export function claimReadyMilestonesAction(game) {
  return mutateGame(game, next => {
    if (!next.milestoneBoard) next.milestoneBoard = normalizeMilestoneBoard();
    const totals = { claimed: 0, xp: 0, gold: 0, momentum: 0, sparks: 0, names: [] };

    for (let index = 0; index < milestoneMissions.length; index += 1) {
      const summary = getMilestoneBoardSummary(next);
      const row = summary.rows.find(entry => entry.ready);
      if (!row) break;
      next.milestoneBoard.claimed[row.id] = true;
      next.milestoneBoard.claimedCount = Math.max(0, Math.floor(Number(next.milestoneBoard.claimedCount || 0))) + 1;
      const reward = grantMilestoneReward(next, row);
      totals.claimed += 1;
      totals.xp += reward.xp;
      totals.gold += reward.gold;
      totals.momentum += reward.momentum;
      totals.sparks += reward.sparks;
      totals.names.push(row.name);
    }

    if (!totals.claimed) {
      addLog(next, "No milestones are ready.");
      return;
    }

    const preview = totals.names.slice(0, 3).join(", ");
    const extra = totals.names.length > 3 ? ` and ${totals.names.length - 3} more` : "";
    const parts = [`+${formatNumber(totals.xp)} XP`, `${formatNumber(totals.gold)} gold`];
    if (totals.momentum) parts.push(`${formatNumber(totals.momentum)} charge`);
    if (totals.sparks) parts.push(`${formatNumber(totals.sparks)} sparks`);
    addLog(next, `Claimed ${totals.claimed} milestones: ${preview}${extra}. ${parts.join(", ")}.`, "level");
  });
}

function grantSeasonReward(game, row) {
  const reward = row.reward || {};
  const xp = applyXpBonus(game, reward.xp || 0);
  const gold = applyGoldBonus(game, reward.gold || 0);
  if (xp > 0) {
    addPlayerXp(game, xp);
    game.season.xpEarned = Math.max(0, Math.floor(Number(game.season.xpEarned || 0))) + xp;
  }
  if (gold > 0) {
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    game.season.goldEarned = Math.max(0, Math.floor(Number(game.season.goldEarned || 0))) + gold;
  }
  if (reward.item) addInventory(game, reward.item[0], reward.item[1]);
  if (reward.masteryPoints) game.mastery.points += reward.masteryPoints;
  if (reward.charmPoints) {
    if (!game.charms) game.charms = { points: 0, claimed: {}, nodes: {} };
    game.charms.points = Math.max(0, Math.floor(Number(game.charms.points || 0))) + reward.charmPoints;
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
  }
  return { xp, gold };
}

function grantMilestoneReward(game, row) {
  const reward = row.reward || {};
  const xp = applyXpBonus(game, reward.xp || 0);
  const gold = applyGoldBonus(game, reward.gold || 0);
  if (xp > 0) {
    addPlayerXp(game, xp);
    game.milestoneBoard.xpEarned = Math.max(0, Math.floor(Number(game.milestoneBoard.xpEarned || 0))) + xp;
  }
  if (gold > 0) {
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    game.milestoneBoard.goldEarned = Math.max(0, Math.floor(Number(game.milestoneBoard.goldEarned || 0))) + gold;
  }
  if (reward.item) addInventory(game, reward.item[0], reward.item[1]);
  if (reward.masteryPoints) game.mastery.points += reward.masteryPoints;
  if (reward.charmPoints) {
    if (!game.charms) game.charms = { points: 0, claimed: {}, nodes: {} };
    game.charms.points = Math.max(0, Math.floor(Number(game.charms.points || 0))) + reward.charmPoints;
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
  }
  if (reward.momentum) {
    if (!game.combatMomentum) game.combatMomentum = normalizeCombatMomentum();
    game.combatMomentum.charge = Math.max(0, Math.floor(Number(game.combatMomentum.charge || 0))) + reward.momentum;
    game.combatMomentum.totalCharge = Math.max(0, Math.floor(Number(game.combatMomentum.totalCharge || 0))) + reward.momentum;
    game.combatMomentum.bestCharge = Math.max(game.combatMomentum.bestCharge || 0, game.combatMomentum.charge);
    game.milestoneBoard.momentumEarned = Math.max(0, Math.floor(Number(game.milestoneBoard.momentumEarned || 0))) + reward.momentum;
  }
  if (reward.sparks) {
    if (!game.battleRhythm) game.battleRhythm = normalizeBattleRhythm();
    game.battleRhythm.sparks = Math.max(0, Math.floor(Number(game.battleRhythm.sparks || 0))) + reward.sparks;
    game.battleRhythm.totalSparks = Math.max(0, Math.floor(Number(game.battleRhythm.totalSparks || 0))) + reward.sparks;
    game.milestoneBoard.sparksEarned = Math.max(0, Math.floor(Number(game.milestoneBoard.sparksEarned || 0))) + reward.sparks;
  }
  game.milestoneBoard.lastClaim = {
    id: row.id,
    name: row.name,
    reward: row.rewardText,
    at: Date.now()
  };
  const history = Array.isArray(game.milestoneBoard.history) ? game.milestoneBoard.history : [];
  game.milestoneBoard.history = [game.milestoneBoard.lastClaim, ...history].slice(0, 8);
  return { xp, gold, momentum: reward.momentum || 0, sparks: reward.sparks || 0 };
}

export function claimDailyRewardAction(game) {
  return mutateGame(game, next => {
    const summary = getDailyRewardSummary(next);
    if (!summary.canClaim || !summary.current) {
      addLog(next, "Daily reward is already claimed.");
      return;
    }
    if (!next.dailyRewards) next.dailyRewards = normalizeDailyRewards();
    const reward = summary.current.reward || {};
    const xp = applyXpBonus(next, reward.xp || 0);
    const gold = applyGoldBonus(next, reward.gold || 0);
    if (xp > 0) {
      addPlayerXp(next, xp);
      next.dailyRewards.xpEarned = Math.max(0, Math.floor(Number(next.dailyRewards.xpEarned || 0))) + xp;
    }
    if (gold > 0) {
      next.player.gold += gold;
      next.totals.goldLooted += gold;
      next.dailyRewards.goldEarned = Math.max(0, Math.floor(Number(next.dailyRewards.goldEarned || 0))) + gold;
    }
    if (reward.item) addInventory(next, reward.item[0], reward.item[1]);
    if (reward.masteryPoints) next.mastery.points += reward.masteryPoints;
    if (reward.charmPoints) {
      if (!next.charms) next.charms = { points: 0, claimed: {}, nodes: {} };
      next.charms.points = Math.max(0, Math.floor(Number(next.charms.points || 0))) + reward.charmPoints;
    }
    if (reward.writs) {
      if (!next.noticeBoard) next.noticeBoard = normalizeNoticeBoard();
      next.noticeBoard.writs = Math.max(0, Math.floor(Number(next.noticeBoard.writs || 0))) + reward.writs;
    }
    next.dailyRewards.lastClaimDay = summary.todayKey;
    next.dailyRewards.streak = summary.nextStreak;
    next.dailyRewards.totalClaims = Math.max(0, Math.floor(Number(next.dailyRewards.totalClaims || 0))) + 1;
    addLog(next, `${summary.current.title} daily reward claimed. +${xp} XP, ${gold} gold.`, "level");
  });
}

export function startBoostAction(game, boostId) {
  return mutateGame(game, next => {
    const boost = boostLab.find(entry => entry.id === boostId);
    if (!boost) return;
    if (!next.boosts) next.boosts = normalizeBoosts();
    if (!next.noticeBoard) next.noticeBoard = normalizeNoticeBoard();
    const activeRemaining = Math.max(0, Math.floor(Number(next.boosts.active?.[boost.id] || 0)));
    if (activeRemaining > 0) {
      addLog(next, `${boost.name} is already humming for ${formatTime(activeRemaining)}.`);
      return;
    }
    const cost = boost.cost || {};
    const goldCost = Math.max(0, Math.floor(Number(cost.gold || 0)));
    const writCost = Math.max(0, Math.floor(Number(cost.writs || 0)));
    const writs = Math.max(0, Math.floor(Number(next.noticeBoard.writs || 0)));
    if (next.player.gold < goldCost || writs < writCost) {
      const missing = [];
      if (next.player.gold < goldCost) missing.push(`${formatNumber(goldCost - next.player.gold)} gold`);
      if (writs < writCost) missing.push(`${formatNumber(writCost - writs)} writs`);
      addLog(next, `${boost.name} needs ${missing.join(" and ")}.`);
      return;
    }
    next.player.gold -= goldCost;
    next.noticeBoard.writs = Math.max(0, writs - writCost);
    next.boosts.active[boost.id] = Math.max(1, Math.floor(Number(boost.duration || 0)));
    next.boosts.casts[boost.id] = Math.max(0, Math.floor(Number(next.boosts.casts?.[boost.id] || 0))) + 1;
    next.boosts.spentGold = Math.max(0, Math.floor(Number(next.boosts.spentGold || 0))) + goldCost;
    next.boosts.spentWrits = Math.max(0, Math.floor(Number(next.boosts.spentWrits || 0))) + writCost;
    addLog(next, `${boost.name} activated. ${boost.effect}`, "level");
  });
}

export function spinFortuneWheelAction(game) {
  return mutateGame(game, next => {
    if (!next.fortuneWheel) next.fortuneWheel = normalizeFortuneWheel();
    const cooldown = Math.max(0, Math.floor(Number(next.fortuneWheel.cooldown || 0)));
    if (cooldown > 0) {
      addLog(next, `Fortune Wheel is ready in ${formatTime(cooldown)}.`);
      return;
    }
    const segment = rollFortuneSegment();
    if (!segment) return;
    const reward = grantFortuneReward(next, segment.reward || {});
    const tier = getFortuneTier(segment);
    next.fortuneWheel.cooldown = fortuneWheelCooldown;
    next.fortuneWheel.spins = Math.max(0, Math.floor(Number(next.fortuneWheel.spins || 0))) + 1;
    next.fortuneWheel.streak = Math.max(0, Math.floor(Number(next.fortuneWheel.streak || 0))) + 1;
    next.fortuneWheel.bestTier = Math.max(Math.max(0, Math.floor(Number(next.fortuneWheel.bestTier || 0))), tier);
    next.fortuneWheel.lastReward = {
      id: segment.id,
      name: segment.name,
      tier,
      at: Date.now(),
      text: reward.text
    };
    const history = Array.isArray(next.fortuneWheel.history) ? next.fortuneWheel.history : [];
    next.fortuneWheel.history = [next.fortuneWheel.lastReward, ...history].slice(0, 8);
    addLog(next, `Fortune Wheel: ${segment.name}. ${reward.text}`, tier >= 4 ? "level" : "loot");
  });
}

export function activatePreyAction(game, cardId) {
  return mutateGame(game, next => {
    const card = preyCards.find(entry => entry.id === cardId);
    if (!card) return;
    if (!next.prey) next.prey = normalizePrey();
    if (next.player.level < card.minLevel) {
      addLog(next, `${card.name} requires level ${card.minLevel}.`);
      return;
    }
    if (!next.prey.offerIds?.includes(card.id)) {
      addLog(next, `${card.name} is not on the current prey board.`);
      return;
    }
    if (next.prey.active.some(slot => slot.cardId === card.id && slot.remaining > 0)) {
      addLog(next, `${card.name} is already active.`);
      return;
    }
    const cost = getPreyCost(next, card);
    if (next.player.gold < cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    const slotIndex = next.prey.active.findIndex(slot => !slot.cardId || slot.remaining <= 0);
    if (slotIndex < 0) {
      addLog(next, "All prey slots are active.");
      return;
    }
    next.player.gold -= cost;
    next.prey.active[slotIndex] = { cardId: card.id, remaining: card.duration };
    next.prey.activations = Math.max(0, Number(next.prey.activations || 0)) + 1;
    next.prey.spentGold = Math.max(0, Number(next.prey.spentGold || 0)) + cost;
    addLog(next, `${card.name} prey active for ${formatTime(card.duration)}.`, "level");
  });
}

export function rotatePreyAction(game) {
  return mutateGame(game, next => {
    rotatePrey(next, false, true);
  });
}

export function buyOutfitAction(game, outfitId) {
  return mutateGame(game, next => {
    const outfit = outfitSets.find(entry => entry.id === outfitId);
    if (!outfit) return;
    if (!next.outfits?.owned) next.outfits = normalizeOutfits(next.outfits);
    const status = getOutfitStatus(next, outfitId);
    if (next.player.level < outfit.minLevel) {
      addLog(next, `${outfit.name} requires level ${outfit.minLevel}.`);
      return;
    }
    if (status.rank >= outfit.max) {
      addLog(next, `${outfit.name} is already fully tailored.`);
      return;
    }
    if (next.player.gold < status.cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    next.player.gold -= status.cost;
    next.outfits.owned[outfit.id] = { rank: status.rank + 1 };
    next.outfits.spentGold = Math.max(0, Math.floor(Number(next.outfits.spentGold || 0))) + status.cost;
    if (!next.outfits.equippedId) next.outfits.equippedId = outfit.id;
    addLog(next, status.owned ? `${outfit.name} tailored to rank ${status.rank + 1}.` : `${outfit.name} unlocked.`, "level");
  });
}

export function equipOutfitAction(game, outfitId) {
  return mutateGame(game, next => {
    const outfit = outfitSets.find(entry => entry.id === outfitId);
    if (!next.outfits?.owned) next.outfits = normalizeOutfits(next.outfits);
    if (!outfit || !next.outfits?.owned?.[outfitId]) return;
    next.outfits.equippedId = outfit.id;
    next.outfits.changes = Math.max(0, Math.floor(Number(next.outfits.changes || 0))) + 1;
    addLog(next, `${outfit.name} equipped.`, "level");
  });
}

export function buyMountAction(game, mountId) {
  return mutateGame(game, next => {
    const mount = mountStable.find(entry => entry.id === mountId);
    if (!mount) return;
    if (!next.mounts?.owned) next.mounts = normalizeMounts(next.mounts);
    const status = getMountStatus(next, mountId);
    if (next.player.level < mount.minLevel) {
      addLog(next, `${mount.name} requires level ${mount.minLevel}.`);
      return;
    }
    if (status.rank >= mount.max) {
      addLog(next, `${mount.name} is already fully trained.`);
      return;
    }
    if (next.player.gold < status.cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    next.player.gold -= status.cost;
    next.mounts.owned[mount.id] = { rank: status.rank + 1 };
    next.mounts.spentGold = Math.max(0, Math.floor(Number(next.mounts.spentGold || 0))) + status.cost;
    if (!next.mounts.equippedId) next.mounts.equippedId = mount.id;
    addLog(next, status.owned ? `${mount.name} trained to rank ${status.rank + 1}.` : `${mount.name} added to your stable.`, "level");
  });
}

export function equipMountAction(game, mountId) {
  return mutateGame(game, next => {
    const mount = mountStable.find(entry => entry.id === mountId);
    if (!next.mounts?.owned) next.mounts = normalizeMounts(next.mounts);
    if (!mount || !next.mounts?.owned?.[mountId]) return;
    next.mounts.equippedId = mount.id;
    next.mounts.swaps = Math.max(0, Math.floor(Number(next.mounts.swaps || 0))) + 1;
    addLog(next, `${mount.name} saddled.`, "level");
  });
}

export function startExpeditionAction(game, routeId) {
  return mutateGame(game, next => {
    const route = expeditionRoutes.find(entry => entry.id === routeId);
    if (!route) return;
    if (!next.expeditions?.completions) next.expeditions = normalizeExpeditions(next.expeditions);
    if (next.expeditions.activeId) {
      addLog(next, "An expedition is already running.");
      return;
    }
    if (next.player.level < route.minLevel) {
      addLog(next, `${route.name} requires level ${route.minLevel}.`);
      return;
    }
    const cost = getExpeditionCost(next, route);
    if (next.player.gold < cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    next.player.gold -= cost;
    next.expeditions.activeId = route.id;
    next.expeditions.remaining = getExpeditionDuration(next, route);
    next.expeditions.spentGold = Math.max(0, Math.floor(Number(next.expeditions.spentGold || 0))) + cost;
    addLog(next, `${route.name} departed for ${formatTime(route.duration)}.`, "level");
  });
}

export function startActivityAction(game, activityId) {
  return mutateGame(game, next => {
    if (!activities[activityId]) return;
    if (next.activity.id === activityId) {
      next.activity = { id: null, progress: 0 };
      addLog(next, `${activities[activityId].name} stopped.`);
      return;
    }

    next.activity = { id: activityId, progress: 0 };
    addLog(next, `${activities[activityId].name} started.`, "level");
  });
}

export function selectTrainingDrillAction(game, drillId) {
  return mutateGame(game, next => {
    if (!drillId || next.training?.activeId === drillId) {
      const active = trainingDrills.find(entry => entry.id === next.training?.activeId);
      next.training.activeId = "";
      next.training.progress = 0;
      if (active) addLog(next, `${active.name} training stopped.`);
      return;
    }

    const drill = trainingDrills.find(entry => entry.id === drillId);
    if (!drill) return;
    if (next.player.level < drill.minLevel) {
      addLog(next, `${drill.name} requires level ${drill.minLevel}.`);
      return;
    }

    next.training.activeId = drill.id;
    next.training.progress = 0;
    addLog(next, `${drill.name} training started.`, "level");
  });
}

export function buyShopItemAction(game, stockId) {
  return mutateGame(game, next => {
    const stock = shopStock.find(entry => entry.id === stockId);
    if (!stock || !items[stock.id]) return;
    const price = getShopPrice(next, stock.id);
    if (next.player.gold < price) {
      addLog(next, "Not enough gold.");
      return;
    }
    if (!addInventory(next, stock.id, stock.qty)) return;
    next.player.gold -= price;
    addLog(next, `Bought ${stock.qty} ${items[stock.id].name}.`, "loot");
  });
}

export function claimTaskRewardAction(game, taskId) {
  return mutateGame(game, next => {
    const template = taskTemplates.find(task => task.id === taskId);
    const task = next.tasks.find(entry => entry.id === taskId);
    if (!template || !task || task.claimed || task.progress < template.target) return;

    task.claimed = true;
    next.player.gold += template.rewards.gold;
    addPlayerXp(next, template.rewards.xp);
    if (template.rewards.item) {
      addInventory(next, template.rewards.item[0], template.rewards.item[1]);
    }
    addLog(next, `${template.name} completed.`, "level");
  });
}

export function startCraftingAction(game, recipeId) {
  return mutateGame(game, next => {
    const recipe = craftingRecipes.find(entry => entry.id === recipeId);
    if (!recipe) return;
    if (next.crafting.activeRecipeId === recipeId) {
      next.crafting.activeRecipeId = null;
      next.crafting.progress = 0;
      addLog(next, `${recipe.name} crafting stopped.`);
      return;
    }
    if ((next.skills[recipe.skill]?.level || 0) < recipe.level) {
      addLog(next, `${recipe.name} requires ${next.skills[recipe.skill].label} ${recipe.level}.`);
      return;
    }
    next.crafting.activeRecipeId = recipeId;
    next.crafting.progress = 0;
    addLog(next, `${recipe.name} crafting started.`, "level");
  });
}

export function startAlchemyBrewAction(game, brewId) {
  return mutateGame(game, next => {
    const brew = alchemyBrews.find(entry => entry.id === brewId);
    if (!brew) return;
    if (!next.alchemyLab) next.alchemyLab = normalizeAlchemyLab();
    if (next.alchemyLab.activeId === brew.id && next.alchemyLab.remaining > 0) {
      next.alchemyLab.activeId = "";
      next.alchemyLab.remaining = 0;
      next.alchemyLab.duration = 0;
      addLog(next, `${brew.name} brew cancelled.`);
      return;
    }
    if (next.alchemyLab.activeId && next.alchemyLab.remaining > 0) {
      addLog(next, "The alchemy bench is already brewing.");
      return;
    }
    if (next.player.level < brew.minLevel) {
      addLog(next, `${brew.name} requires level ${brew.minLevel}.`);
      return;
    }
    if ((next.skills.alchemy?.level || 0) < brew.skillLevel) {
      addLog(next, `${brew.name} requires Alchemy ${brew.skillLevel}.`);
      return;
    }
    const cost = getAlchemyBrewCost(next, brew.id);
    if (!canPayItemCost(next, cost)) {
      addLog(next, `${brew.name} needs more gold or reagents.`);
      return;
    }
    payItemCost(next, cost);
    next.alchemyLab.activeId = brew.id;
    next.alchemyLab.duration = getAlchemyBrewDuration(next, brew);
    next.alchemyLab.remaining = next.alchemyLab.duration;
    next.alchemyLab.brews = Math.max(0, Math.floor(Number(next.alchemyLab.brews || 0))) + 1;
    next.alchemyLab.spentGold = Math.max(0, Math.floor(Number(next.alchemyLab.spentGold || 0))) + cost.gold;
    addLog(next, `${brew.name} started. Ready in ${formatTime(next.alchemyLab.duration)}.`, "level");
  });
}

export function startArenaTrialAction(game, trialId) {
  return mutateGame(game, next => {
    const trial = arenaTrials.find(entry => entry.id === trialId);
    if (!trial) return;
    if (!next.arenaTrials) next.arenaTrials = normalizeArenaTrials();
    if (next.arenaTrials.activeId === trial.id && next.arenaTrials.remaining > 0) {
      next.arenaTrials.activeId = "";
      next.arenaTrials.remaining = 0;
      next.arenaTrials.duration = 0;
      addLog(next, `${trial.name} trial cancelled.`);
      return;
    }
    if (next.arenaTrials.activeId && next.arenaTrials.remaining > 0) {
      addLog(next, "Another arena trial is already running.");
      return;
    }
    if (next.player.level < trial.minLevel) {
      addLog(next, `${trial.name} requires level ${trial.minLevel}.`);
      return;
    }
    const rank = getArenaTrialRank(next, trial.id);
    if (rank >= trial.max) {
      addLog(next, `${trial.name} is already mastered.`);
      return;
    }
    const cost = getArenaTrialCost(next, trial.id);
    if (!canPayItemCost(next, cost)) {
      addLog(next, `${trial.name} needs more gold or trophies.`);
      return;
    }
    payItemCost(next, cost);
    next.arenaTrials.activeId = trial.id;
    next.arenaTrials.duration = getArenaTrialDuration(next, trial);
    next.arenaTrials.remaining = next.arenaTrials.duration;
    next.arenaTrials.spentGold = Math.max(0, Math.floor(Number(next.arenaTrials.spentGold || 0))) + cost.gold;
    addLog(next, `${trial.name} started. Victory in ${formatTime(next.arenaTrials.duration)}.`, "level");
  });
}

export function openCardPackAction(game) {
  return mutateGame(game, next => {
    if (!next.cardAlbum) next.cardAlbum = normalizeCardAlbum();
    const cost = getCardPackCost(next);
    if (!canPayItemCost(next, cost)) {
      addLog(next, "Card pack needs more gold or blank runes.");
      return;
    }
    payItemCost(next, cost);
    const cards = Array.from({ length: cardAlbumPack.size || 3 }, () => rollCardAlbumCard());
    const gained = cards.map(card => addCardAlbumCopy(next, card)).filter(Boolean);
    next.cardAlbum.packsOpened = Math.max(0, Math.floor(Number(next.cardAlbum.packsOpened || 0))) + 1;
    next.cardAlbum.spentGold = Math.max(0, Math.floor(Number(next.cardAlbum.spentGold || 0))) + cost.gold;
    next.cardAlbum.lastPack = gained;
    next.cardAlbum.history = [{ at: Date.now(), cards: gained.map(row => row.id) }, ...(next.cardAlbum.history || [])].slice(0, 8);
    addLog(next, `Card pack opened: ${gained.map(row => row.name).join(", ")}.`, "loot");
  });
}

export function upgradeCardAction(game, cardId) {
  return mutateGame(game, next => {
    const card = cardAlbumCards.find(entry => entry.id === cardId);
    if (!card) return;
    if (!next.cardAlbum) next.cardAlbum = normalizeCardAlbum();
    const owned = next.cardAlbum.owned?.[card.id] || { copies: 0, rank: 0 };
    if (owned.rank >= card.max) {
      addLog(next, `${card.name} is already max rank.`);
      return;
    }
    const copiesCost = getCardCopiesCost(card, owned.rank);
    const dustCost = getCardDustCost(card, owned.rank);
    if (owned.copies < copiesCost || next.cardAlbum.dust < dustCost) {
      addLog(next, `${card.name} needs more copies or card dust.`);
      return;
    }
    owned.copies -= copiesCost;
    owned.rank += 1;
    next.cardAlbum.dust -= dustCost;
    next.cardAlbum.owned[card.id] = owned;
    next.cardAlbum.upgraded = Math.max(0, Math.floor(Number(next.cardAlbum.upgraded || 0))) + 1;
    addLog(next, `${card.name} upgraded to rank ${owned.rank}/${card.max}.`, "level");
  });
}

export function startResearchProjectAction(game, projectId) {
  return mutateGame(game, next => {
    const project = researchProjects.find(entry => entry.id === projectId);
    if (!project) return;
    if (!next.researchLab) next.researchLab = normalizeResearchLab();
    if (next.researchLab.activeId === project.id && next.researchLab.remaining > 0) {
      next.researchLab.activeId = "";
      next.researchLab.remaining = 0;
      next.researchLab.duration = 0;
      addLog(next, `${project.name} research cancelled.`);
      return;
    }
    if (next.researchLab.activeId && next.researchLab.remaining > 0) {
      addLog(next, "Another research project is already running.");
      return;
    }
    if (next.player.level < project.minLevel) {
      addLog(next, `${project.name} requires level ${project.minLevel}.`);
      return;
    }
    const rank = getResearchRank(next, project.id);
    if (rank >= project.max) {
      addLog(next, `${project.name} is already fully studied.`);
      return;
    }
    const cost = getResearchCost(next, project.id);
    if (!canPayItemCost(next, cost)) {
      addLog(next, `${project.name} needs more gold or materials.`);
      return;
    }
    payItemCost(next, cost);
    next.researchLab.activeId = project.id;
    next.researchLab.duration = getResearchDuration(next, project);
    next.researchLab.remaining = next.researchLab.duration;
    next.researchLab.spentGold = Math.max(0, Math.floor(Number(next.researchLab.spentGold || 0))) + cost.gold;
    addLog(next, `${project.name} started. Notes ready in ${formatTime(next.researchLab.duration)}.`, "level");
  });
}

export function plantGardenSeedAction(game, seedId) {
  return mutateGame(game, next => {
    const seed = gardenSeeds.find(entry => entry.id === seedId);
    if (!seed) return;
    if (!next.relicGarden) next.relicGarden = normalizeRelicGarden();
    if (next.player.level < seed.minLevel) {
      addLog(next, `${seed.name} requires level ${seed.minLevel}.`);
      return;
    }
    const rank = getGardenRank(next, seed.id);
    if (rank >= seed.max) {
      addLog(next, `${seed.name} is fully cultivated.`);
      return;
    }
    const plotIndex = next.relicGarden.plots.findIndex(plot => !plot.seedId || plot.remaining <= 0);
    if (plotIndex < 0) {
      addLog(next, "Every garden plot is already growing.");
      return;
    }
    const cost = getGardenSeedCost(next, seed.id);
    if (!canPayItemCost(next, cost)) {
      addLog(next, `${seed.name} needs more gold or garden materials.`);
      return;
    }
    payItemCost(next, cost);
    const duration = getGardenSeedDuration(next, seed);
    next.relicGarden.plots[plotIndex] = {
      seedId: seed.id,
      remaining: duration,
      duration
    };
    next.relicGarden.spentGold = Math.max(0, Math.floor(Number(next.relicGarden.spentGold || 0))) + cost.gold;
    addLog(next, `${seed.name} planted in plot ${plotIndex + 1}. Harvest in ${formatTime(duration)}.`, "level");
  });
}

export function buySoulNodeAction(game, nodeId) {
  return mutateGame(game, next => {
    const node = soulNodes.find(entry => entry.id === nodeId);
    if (!node) return;
    if (!next.soulShrine) next.soulShrine = normalizeSoulShrine();
    if (next.player.level < node.minLevel) {
      addLog(next, `${node.name} requires level ${node.minLevel}.`);
      return;
    }
    const rank = getSoulNodeRank(next, node.id);
    if (rank >= node.max) {
      addLog(next, `${node.name} is fully awakened.`);
      return;
    }
    const cost = getSoulNodeCost(next, node.id);
    if (next.soulShrine.essence < cost) {
      addLog(next, `${node.name} needs ${formatNumber(cost)} soul essence.`);
      return;
    }
    next.soulShrine.essence -= cost;
    next.soulShrine.spentEssence = Math.max(0, Math.floor(Number(next.soulShrine.spentEssence || 0))) + cost;
    next.soulShrine.nodes[node.id] = rank + 1;
    next.soulShrine.purchases = Math.max(0, Math.floor(Number(next.soulShrine.purchases || 0))) + 1;
    next.soulShrine.lastPurchase = {
      id: node.id,
      name: node.name,
      rank: rank + 1,
      cost,
      at: Date.now()
    };
    const history = Array.isArray(next.soulShrine.history) ? next.soulShrine.history : [];
    next.soulShrine.history = [next.soulShrine.lastPurchase, ...history].slice(0, 8);
    addLog(next, `${node.name} awakened to rank ${rank + 1}/${node.max}.`, "level");
  });
}

export function openTreasureChestAction(game, chestId) {
  return mutateGame(game, next => {
    const chest = treasureChests.find(entry => entry.id === chestId);
    if (!chest) return;
    if (!next.treasureVault) next.treasureVault = normalizeTreasureVault();
    if (next.player.level < chest.minLevel) {
      addLog(next, `${chest.name} requires level ${chest.minLevel}.`);
      return;
    }
    const cost = getTreasureChestCost(next, chest.id);
    if (next.treasureVault.fragments < cost) {
      addLog(next, `${chest.name} needs ${formatNumber(cost)} key fragments.`);
      return;
    }
    next.treasureVault.fragments -= cost;
    next.treasureVault.spentFragments = Math.max(0, Math.floor(Number(next.treasureVault.spentFragments || 0))) + cost;
    const reward = grantTreasureReward(next, chest);
    const rank = getTreasureRank(next, chest.id);
    next.treasureVault.ranks[chest.id] = Math.min(chest.max, rank + 1);
    next.treasureVault.opened = Math.max(0, Math.floor(Number(next.treasureVault.opened || 0))) + 1;
    next.treasureVault.pity[chest.id] = reward.rare ? 0 : Math.max(0, Math.floor(Number(next.treasureVault.pity?.[chest.id] || 0))) + 1;
    next.treasureVault.lastReward = {
      id: chest.id,
      name: chest.name,
      reward: reward.text,
      rare: reward.rare,
      rank: next.treasureVault.ranks[chest.id],
      at: Date.now()
    };
    const history = Array.isArray(next.treasureVault.history) ? next.treasureVault.history : [];
    next.treasureVault.history = [next.treasureVault.lastReward, ...history].slice(0, 8);
    addLog(next, `${chest.name} opened. ${reward.text}`, reward.rare ? "level" : "loot");
  });
}

export function claimChronicleEntryAction(game, entryId) {
  return mutateGame(game, next => {
    const entry = chronicleEntries.find(row => row.id === entryId);
    if (!entry) return;
    if (!next.chronicleLibrary) next.chronicleLibrary = normalizeChronicleLibrary();
    if (next.chronicleLibrary.claimed?.[entry.id]) {
      addLog(next, `${entry.title} is already recorded.`);
      return;
    }
    const status = getChronicleEntryStatus(next, entry);
    if (!status.complete) {
      addLog(next, `${entry.title} is not ready yet.`);
      return;
    }
    const reward = grantChronicleReward(next, entry.reward || {});
    next.chronicleLibrary.claimed[entry.id] = true;
    next.chronicleLibrary.claims = Math.max(0, Math.floor(Number(next.chronicleLibrary.claims || 0))) + 1;
    next.chronicleLibrary.lastEntry = {
      id: entry.id,
      title: entry.title,
      reward: reward.text,
      at: Date.now()
    };
    const history = Array.isArray(next.chronicleLibrary.history) ? next.chronicleLibrary.history : [];
    next.chronicleLibrary.history = [next.chronicleLibrary.lastEntry, ...history].slice(0, 8);
    addLog(next, `${entry.title} recorded. ${reward.text}`, "level");
  });
}

export function buyChronicleNodeAction(game, nodeId) {
  return mutateGame(game, next => {
    const node = chronicleNodes.find(row => row.id === nodeId);
    if (!node) return;
    if (!next.chronicleLibrary) next.chronicleLibrary = normalizeChronicleLibrary();
    const rank = getChronicleNodeRank(next, node.id);
    if (rank >= node.max) {
      addLog(next, `${node.name} is fully indexed.`);
      return;
    }
    const cost = getChronicleNodeCost(next, node.id);
    if (next.chronicleLibrary.pages < cost) {
      addLog(next, `${node.name} needs ${formatNumber(cost)} chronicle pages.`);
      return;
    }
    next.chronicleLibrary.pages -= cost;
    next.chronicleLibrary.spentPages = Math.max(0, Math.floor(Number(next.chronicleLibrary.spentPages || 0))) + cost;
    next.chronicleLibrary.nodes[node.id] = rank + 1;
    next.chronicleLibrary.purchases = Math.max(0, Math.floor(Number(next.chronicleLibrary.purchases || 0))) + 1;
    addLog(next, `${node.name} indexed to rank ${rank + 1}/${node.max}.`, "level");
  });
}

export function openRiftGateAction(game, riftId) {
  return mutateGame(game, next => {
    const rift = riftGates.find(entry => entry.id === riftId);
    if (!rift) return;
    if (!next.riftGates) next.riftGates = normalizeRiftGates();
    if (next.riftGates.activeId === rift.id && next.riftGates.remaining > 0) {
      next.riftGates.activeId = "";
      next.riftGates.remaining = 0;
      next.riftGates.duration = 0;
      addLog(next, `${rift.name} sealed early.`);
      return;
    }
    if (next.riftGates.activeId && next.riftGates.remaining > 0) {
      addLog(next, "Another rift is already open.");
      return;
    }
    if (next.player.level < rift.minLevel) {
      addLog(next, `${rift.name} requires level ${rift.minLevel}.`);
      return;
    }
    const cost = getRiftGateCost(next, rift.id);
    if (next.riftGates.energy < cost) {
      addLog(next, `${rift.name} needs ${formatNumber(cost)} unstable energy.`);
      return;
    }
    next.riftGates.energy -= cost;
    next.riftGates.spentEnergy = Math.max(0, Math.floor(Number(next.riftGates.spentEnergy || 0))) + cost;
    next.riftGates.activeId = rift.id;
    next.riftGates.duration = getRiftGateDuration(next, rift);
    next.riftGates.remaining = next.riftGates.duration;
    next.riftGates.opened = Math.max(0, Math.floor(Number(next.riftGates.opened || 0))) + 1;
    addLog(next, `${rift.name} opened for ${formatTime(next.riftGates.duration)}.`, "level");
  });
}

export function buyConstellationNodeAction(game, nodeId) {
  return mutateGame(game, next => {
    const node = constellationNodes.find(entry => entry.id === nodeId);
    if (!node) return;
    if (!next.starfallAtlas) next.starfallAtlas = normalizeStarfallAtlas();
    const rank = getConstellationRank(next, node.id);
    if (rank >= node.max) {
      addLog(next, `${node.name} is already fully charted.`);
      return;
    }
    if (next.player.level < node.minLevel) {
      addLog(next, `${node.name} requires level ${node.minLevel}.`);
      return;
    }
    const cost = getConstellationCost(next, node.id);
    if (next.starfallAtlas.stardust < cost) {
      addLog(next, `${node.name} needs ${formatNumber(cost)} stardust.`);
      return;
    }
    next.starfallAtlas.stardust -= cost;
    next.starfallAtlas.spentStardust = Math.max(0, Math.floor(Number(next.starfallAtlas.spentStardust || 0))) + cost;
    next.starfallAtlas.nodes[node.id] = rank + 1;
    next.starfallAtlas.purchases = Math.max(0, Math.floor(Number(next.starfallAtlas.purchases || 0))) + 1;
    next.starfallAtlas.lastPurchase = {
      id: node.id,
      name: node.name,
      rank: rank + 1,
      bonus: formatConstellationBonus(node, rank + 1),
      at: Date.now()
    };
    const history = Array.isArray(next.starfallAtlas.history) ? next.starfallAtlas.history : [];
    next.starfallAtlas.history = [next.starfallAtlas.lastPurchase, ...history].slice(0, 8);
    addLog(next, `${node.name} charted to rank ${rank + 1}/${node.max}.`, "level");
  });
}

export function startDreamWeaveAction(game, dreamId) {
  return mutateGame(game, next => {
    const dream = dreamWeaves.find(entry => entry.id === dreamId);
    if (!dream) return;
    if (!next.dreamObservatory) next.dreamObservatory = normalizeDreamObservatory();
    if (next.dreamObservatory.activeId === dream.id && next.dreamObservatory.remaining > 0) {
      next.dreamObservatory.activeId = "";
      next.dreamObservatory.remaining = 0;
      next.dreamObservatory.duration = 0;
      addLog(next, `${dream.name} was gently ended.`);
      return;
    }
    if (next.dreamObservatory.activeId && next.dreamObservatory.remaining > 0) {
      addLog(next, "Another dream is already running.");
      return;
    }
    if (next.player.level < dream.minLevel) {
      addLog(next, `${dream.name} requires level ${dream.minLevel}.`);
      return;
    }
    const cost = getDreamWeaveCost(next, dream.id);
    if (next.dreamObservatory.shards < cost) {
      addLog(next, `${dream.name} needs ${formatNumber(cost)} dream shards.`);
      return;
    }
    next.dreamObservatory.shards -= cost;
    next.dreamObservatory.spentShards = Math.max(0, Math.floor(Number(next.dreamObservatory.spentShards || 0))) + cost;
    next.dreamObservatory.activeId = dream.id;
    next.dreamObservatory.duration = getDreamWeaveDuration(next, dream);
    next.dreamObservatory.remaining = next.dreamObservatory.duration;
    next.dreamObservatory.started = Math.max(0, Math.floor(Number(next.dreamObservatory.started || 0))) + 1;
    addLog(next, `${dream.name} started for ${formatTime(next.dreamObservatory.duration)}.`, "level");
  });
}

export function buyGlyphPatternAction(game, patternId) {
  return mutateGame(game, next => {
    const pattern = glyphPatterns.find(entry => entry.id === patternId);
    if (!pattern) return;
    if (!next.glyphWorkshop) next.glyphWorkshop = normalizeGlyphWorkshop();
    const rank = getGlyphRank(next, pattern.id);
    if (rank >= pattern.max) {
      addLog(next, `${pattern.name} is already fully inscribed.`);
      return;
    }
    if (next.player.level < pattern.minLevel) {
      addLog(next, `${pattern.name} requires level ${pattern.minLevel}.`);
      return;
    }
    const cost = getGlyphPatternCost(next, pattern.id);
    if (next.glyphWorkshop.ink < cost) {
      addLog(next, `${pattern.name} needs ${formatNumber(cost)} glyph ink.`);
      return;
    }
    next.glyphWorkshop.ink -= cost;
    next.glyphWorkshop.spentInk = Math.max(0, Math.floor(Number(next.glyphWorkshop.spentInk || 0))) + cost;
    next.glyphWorkshop.patterns[pattern.id] = rank + 1;
    next.glyphWorkshop.inscribed = Math.max(0, Math.floor(Number(next.glyphWorkshop.inscribed || 0))) + 1;
    next.glyphWorkshop.lastInscription = {
      id: pattern.id,
      name: pattern.name,
      rank: rank + 1,
      bonus: formatGlyphBonus(pattern, rank + 1),
      at: Date.now()
    };
    const history = Array.isArray(next.glyphWorkshop.history) ? next.glyphWorkshop.history : [];
    next.glyphWorkshop.history = [next.glyphWorkshop.lastInscription, ...history].slice(0, 8);
    addLog(next, `${pattern.name} inscribed to rank ${rank + 1}/${pattern.max}.`, "level");
  });
}

export function restoreMuseumExhibitAction(game, exhibitId) {
  return mutateGame(game, next => {
    const exhibit = museumExhibits.find(entry => entry.id === exhibitId);
    if (!exhibit) return;
    if (!next.curioMuseum) next.curioMuseum = normalizeCurioMuseum();
    const rank = getMuseumExhibitRank(next, exhibit.id);
    if (rank >= exhibit.max) {
      addLog(next, `${exhibit.name} is already fully restored.`);
      return;
    }
    if (next.player.level < exhibit.minLevel) {
      addLog(next, `${exhibit.name} requires level ${exhibit.minLevel}.`);
      return;
    }
    const cost = getMuseumExhibitCost(next, exhibit.id);
    if (next.curioMuseum.shards < cost) {
      addLog(next, `${exhibit.name} needs ${formatNumber(cost)} curio shards.`);
      return;
    }
    next.curioMuseum.shards -= cost;
    next.curioMuseum.spentShards = Math.max(0, Math.floor(Number(next.curioMuseum.spentShards || 0))) + cost;
    next.curioMuseum.exhibits[exhibit.id] = rank + 1;
    next.curioMuseum.restored = Math.max(0, Math.floor(Number(next.curioMuseum.restored || 0))) + 1;
    next.curioMuseum.lastRestoration = {
      id: exhibit.id,
      name: exhibit.name,
      rank: rank + 1,
      bonus: formatMuseumBonus(exhibit, rank + 1),
      at: Date.now()
    };
    const history = Array.isArray(next.curioMuseum.history) ? next.curioMuseum.history : [];
    next.curioMuseum.history = [next.curioMuseum.lastRestoration, ...history].slice(0, 8);
    addLog(next, `${exhibit.name} restored to rank ${rank + 1}/${exhibit.max}.`, "level");
  });
}

export function startFestivalEventAction(game, eventId) {
  return mutateGame(game, next => {
    const event = festivalEvents.find(entry => entry.id === eventId);
    if (!event) return;
    if (!next.festivalBoard) next.festivalBoard = normalizeFestivalBoard();
    if (next.festivalBoard.activeId === event.id && next.festivalBoard.remaining > 0) {
      next.festivalBoard.activeId = "";
      next.festivalBoard.remaining = 0;
      next.festivalBoard.duration = 0;
      addLog(next, `${event.name} packed up early.`);
      return;
    }
    if (next.festivalBoard.activeId && next.festivalBoard.remaining > 0) {
      addLog(next, "Another festival event is already running.");
      return;
    }
    if (next.player.level < event.minLevel) {
      addLog(next, `${event.name} requires level ${event.minLevel}.`);
      return;
    }
    const cost = getFestivalEventCost(next, event.id);
    if (next.festivalBoard.tickets < cost) {
      addLog(next, `${event.name} needs ${formatNumber(cost)} festival tickets.`);
      return;
    }
    next.festivalBoard.tickets -= cost;
    next.festivalBoard.spentTickets = Math.max(0, Math.floor(Number(next.festivalBoard.spentTickets || 0))) + cost;
    next.festivalBoard.activeId = event.id;
    next.festivalBoard.duration = getFestivalEventDuration(next, event);
    next.festivalBoard.remaining = next.festivalBoard.duration;
    next.festivalBoard.started = Math.max(0, Math.floor(Number(next.festivalBoard.started || 0))) + 1;
    addLog(next, `${event.name} started for ${formatTime(next.festivalBoard.duration)}.`, "level");
  });
}

export function buyAuraStyleAction(game, auraId) {
  return mutateGame(game, next => {
    const aura = auraStyles.find(entry => entry.id === auraId);
    if (!aura) return;
    if (!next.auraStudio) next.auraStudio = normalizeAuraStudio();
    const rank = getAuraRank(next, aura.id);
    if (rank >= aura.max) {
      addLog(next, `${aura.name} is already fully attuned.`);
      return;
    }
    if (next.player.level < aura.minLevel) {
      addLog(next, `${aura.name} requires level ${aura.minLevel}.`);
      return;
    }
    const cost = getAuraStyleCost(next, aura.id);
    if (next.auraStudio.essence < cost) {
      addLog(next, `${aura.name} needs ${formatNumber(cost)} glow essence.`);
      return;
    }
    next.auraStudio.essence -= cost;
    next.auraStudio.spentEssence = Math.max(0, Math.floor(Number(next.auraStudio.spentEssence || 0))) + cost;
    next.auraStudio.styles[aura.id] = rank + 1;
    next.auraStudio.attuned = Math.max(0, Math.floor(Number(next.auraStudio.attuned || 0))) + 1;
    if (!next.auraStudio.activeId) next.auraStudio.activeId = aura.id;
    next.auraStudio.lastAttunement = {
      id: aura.id,
      name: aura.name,
      rank: rank + 1,
      bonus: formatAuraBonus(aura.bonus, (rank + 1) * (aura.value || 0)),
      at: Date.now()
    };
    const history = Array.isArray(next.auraStudio.history) ? next.auraStudio.history : [];
    next.auraStudio.history = [next.auraStudio.lastAttunement, ...history].slice(0, 8);
    addLog(next, `${aura.name} attuned to rank ${rank + 1}/${aura.max}.`, "level");
  });
}

export function setActiveAuraAction(game, auraId) {
  return mutateGame(game, next => {
    if (!next.auraStudio) next.auraStudio = normalizeAuraStudio();
    if (!auraId) {
      next.auraStudio.activeId = "";
      addLog(next, "Aura cleared.");
      return;
    }
    const aura = auraStyles.find(entry => entry.id === auraId);
    if (!aura) return;
    if (getAuraRank(next, aura.id) <= 0) {
      addLog(next, `${aura.name} must be attuned first.`);
      return;
    }
    next.auraStudio.activeId = aura.id;
    addLog(next, `${aura.name} aura equipped.`, "level");
  });
}

export function buyBattleRhythmAction(game, rhythmId) {
  return mutateGame(game, next => {
    const rhythm = battleRhythms.find(entry => entry.id === rhythmId);
    if (!rhythm) return;
    if (!next.battleRhythm) next.battleRhythm = normalizeBattleRhythm();
    const rank = getBattleRhythmRank(next, rhythm.id);
    if (rank >= rhythm.max) {
      addLog(next, `${rhythm.name} is already fully tuned.`);
      return;
    }
    if (next.player.level < rhythm.minLevel) {
      addLog(next, `${rhythm.name} requires level ${rhythm.minLevel}.`);
      return;
    }
    const cost = getBattleRhythmCost(next, rhythm.id);
    if (next.battleRhythm.sparks < cost) {
      addLog(next, `${rhythm.name} needs ${formatNumber(cost)} rhythm sparks.`);
      return;
    }
    next.battleRhythm.sparks -= cost;
    next.battleRhythm.spentSparks = Math.max(0, Math.floor(Number(next.battleRhythm.spentSparks || 0))) + cost;
    next.battleRhythm.rhythms[rhythm.id] = rank + 1;
    next.battleRhythm.tuned = Math.max(0, Math.floor(Number(next.battleRhythm.tuned || 0))) + 1;
    if (!next.battleRhythm.activeId) next.battleRhythm.activeId = rhythm.id;
    next.battleRhythm.lastTune = {
      id: rhythm.id,
      name: rhythm.name,
      rank: rank + 1,
      bonus: formatRhythmBonus(rhythm.bonus, (rank + 1) * (rhythm.value || 0)),
      at: Date.now()
    };
    const history = Array.isArray(next.battleRhythm.history) ? next.battleRhythm.history : [];
    next.battleRhythm.history = [next.battleRhythm.lastTune, ...history].slice(0, 8);
    addLog(next, `${rhythm.name} tuned to rank ${rank + 1}/${rhythm.max}.`, "level");
  });
}

export function buyMomentumPerkAction(game, perkId) {
  return mutateGame(game, next => {
    const perk = momentumPerks.find(entry => entry.id === perkId);
    if (!perk) return;
    if (!next.combatMomentum) next.combatMomentum = normalizeCombatMomentum();
    const rank = getMomentumPerkRank(next, perk.id);
    if (rank >= perk.max) {
      addLog(next, `${perk.name} is already fully charged.`);
      return;
    }
    if (next.player.level < perk.minLevel) {
      addLog(next, `${perk.name} requires level ${perk.minLevel}.`);
      return;
    }
    const cost = getMomentumPerkCost(next, perk.id);
    if (next.combatMomentum.charge < cost) {
      addLog(next, `${perk.name} needs ${formatNumber(cost)} momentum charge.`);
      return;
    }
    next.combatMomentum.charge -= cost;
    next.combatMomentum.spentCharge = Math.max(0, Math.floor(Number(next.combatMomentum.spentCharge || 0))) + cost;
    next.combatMomentum.perks[perk.id] = rank + 1;
    next.combatMomentum.purchases = Math.max(0, Math.floor(Number(next.combatMomentum.purchases || 0))) + 1;
    next.combatMomentum.lastPurchase = {
      id: perk.id,
      name: perk.name,
      rank: rank + 1,
      bonus: formatMomentumBonus(perk.bonus, (rank + 1) * (perk.value || 0)),
      at: Date.now()
    };
    const history = Array.isArray(next.combatMomentum.history) ? next.combatMomentum.history : [];
    next.combatMomentum.history = [next.combatMomentum.lastPurchase, ...history].slice(0, 8);
    addLog(next, `${perk.name} charged to rank ${rank + 1}/${perk.max}.`, "level");
  });
}

export function setActiveRhythmAction(game, rhythmId) {
  return mutateGame(game, next => {
    if (!next.battleRhythm) next.battleRhythm = normalizeBattleRhythm();
    if (!rhythmId) {
      next.battleRhythm.activeId = "";
      addLog(next, "Battle rhythm cleared.");
      return;
    }
    const rhythm = battleRhythms.find(entry => entry.id === rhythmId);
    if (!rhythm) return;
    if (getBattleRhythmRank(next, rhythm.id) <= 0) {
      addLog(next, `${rhythm.name} must be tuned first.`);
      return;
    }
    next.battleRhythm.activeId = rhythm.id;
    addLog(next, `${rhythm.name} is now your active rhythm.`, "level");
  });
}

export function castSpellAction(game, spellId) {
  return mutateGame(game, next => {
    castSpellDirect(next, spellId, true);
  });
}

export function castRuneAction(game, runeId) {
  return mutateGame(game, next => {
    castRuneDirect(next, runeId, true);
  });
}

export function loadRunePouchAction(game, source = "all") {
  return mutateGame(game, next => {
    if (!next.runePouch) next.runePouch = normalizeRunePouch();
    const capacity = getRunePouchCapacity(next);
    let free = Math.max(0, capacity - getRunePouchUsed(next));
    if (free <= 0) {
      addLog(next, "Rune pouch is full.");
      return;
    }

    let moved = 0;
    const loadItem = (itemId, qty) => {
      const amount = Math.min(Math.max(0, Math.floor(Number(qty || 0))), free);
      if (amount <= 0) return 0;
      next.runePouch.runes[itemId] = Math.max(0, Math.floor(Number(next.runePouch.runes[itemId] || 0))) + amount;
      free -= amount;
      moved += amount;
      return amount;
    };

    if (source === "all" || source === "backpack") {
      next.inventory.forEach(entry => {
        if (!entry || !items[entry.id]?.rune || free <= 0) return;
        const movedQty = loadItem(entry.id, entry.qty);
        entry.qty -= movedQty;
      });
      next.inventory = next.inventory.map(entry => (entry && entry.qty > 0 ? entry : null));
    }

    if (source === "all" || source === "depot") {
      Object.entries({ ...(next.depot?.items || {}) }).forEach(([itemId, qty]) => {
        if (!items[itemId]?.rune || free <= 0) return;
        const movedQty = loadItem(itemId, qty);
        next.depot.items[itemId] = Math.max(0, Math.floor(Number(next.depot.items[itemId] || 0)) - movedQty);
        if (next.depot.items[itemId] <= 0) delete next.depot.items[itemId];
      });
    }

    if (moved <= 0) {
      addLog(next, "No runes found for the pouch.");
      return;
    }
    next.runePouch.loaded = Math.max(0, Number(next.runePouch.loaded || 0)) + moved;
    addLog(next, `Loaded ${moved} rune${moved === 1 ? "" : "s"} into the pouch.`, "loot");
  });
}

export function withdrawRunePouchAction(game, itemId = "", qty = 1) {
  return mutateGame(game, next => {
    if (!next.runePouch) next.runePouch = normalizeRunePouch();
    const runeItemIds = runes.map(rune => rune.itemId);
    const targetId = itemId && runeItemIds.includes(itemId)
      ? itemId
      : runeItemIds.find(id => (next.runePouch?.runes?.[id] || 0) > 0);
    if (!targetId) {
      addLog(next, "Rune pouch is empty.");
      return;
    }
    const available = Math.max(0, Math.floor(Number(next.runePouch.runes[targetId] || 0)));
    const amount = Math.min(available, Math.max(1, Math.floor(Number(qty || 1))));
    if (amount <= 0) return;
    if (!addInventory(next, targetId, amount, false, { forceBackpack: true })) return;
    next.runePouch.runes[targetId] = available - amount;
    if (next.runePouch.runes[targetId] <= 0) delete next.runePouch.runes[targetId];
    next.runePouch.withdrawn = Math.max(0, Number(next.runePouch.withdrawn || 0)) + amount;
    addLog(next, `Withdrew ${amount} ${items[targetId]?.name || "rune"} from the pouch.`, "loot");
  });
}

export function upgradeRunePouchAction(game) {
  return mutateGame(game, next => {
    if (!next.runePouch) next.runePouch = normalizeRunePouch();
    if (next.runePouch.level >= 5) return;
    const cost = getRunePouchUpgradeCost(next);
    if (!canPayHouseCost(next, cost)) {
      addLog(next, "Rune pouch upgrade needs more gold or rune materials.");
      return;
    }
    payHouseCost(next, cost);
    next.runePouch.level += 1;
    addLog(next, `Rune pouch upgraded to tier ${next.runePouch.level}.`, "level");
  });
}

export function loadSupplyBeltAction(game, source = "all") {
  return mutateGame(game, next => {
    if (!next.supplyBelt) next.supplyBelt = normalizeSupplyBelt();
    const capacity = getSupplyBeltCapacity(next);
    let free = Math.max(0, capacity - getSupplyBeltUsed(next));
    if (free <= 0) {
      addLog(next, "Supply belt is full.");
      return;
    }
    let moved = 0;
    const loadItem = (itemId, qty) => {
      if (!isSupplyBeltItem(itemId) || free <= 0) return 0;
      const amount = Math.min(free, Math.max(0, Math.floor(Number(qty) || 0)));
      if (amount <= 0) return 0;
      next.supplyBelt.items[itemId] = Math.max(0, Math.floor(Number(next.supplyBelt.items[itemId] || 0))) + amount;
      free -= amount;
      moved += amount;
      return amount;
    };

    if (source === "all" || source === "backpack") {
      next.inventory.forEach(entry => {
        if (!entry || !isSupplyBeltItem(entry.id) || free <= 0) return;
        const movedQty = loadItem(entry.id, entry.qty);
        entry.qty -= movedQty;
      });
      next.inventory = next.inventory.map(entry => (entry && entry.qty > 0 ? entry : null));
    }

    if (source === "all" || source === "depot") {
      Object.entries({ ...(next.depot?.items || {}) }).forEach(([itemId, qty]) => {
        if (!isSupplyBeltItem(itemId) || free <= 0) return;
        const movedQty = loadItem(itemId, qty);
        next.depot.items[itemId] = Math.max(0, Math.floor(Number(next.depot.items[itemId] || 0)) - movedQty);
        if (next.depot.items[itemId] <= 0) delete next.depot.items[itemId];
      });
    }

    if (moved <= 0) {
      addLog(next, "No belt supplies found.");
      return;
    }
    next.supplyBelt.loaded = Math.max(0, Number(next.supplyBelt.loaded || 0)) + moved;
    addLog(next, `Loaded ${moved} supply item${moved === 1 ? "" : "s"} into the belt.`, "loot");
  });
}

export function withdrawSupplyBeltAction(game, itemId = "", qty = 1) {
  return mutateGame(game, next => {
    if (!next.supplyBelt) next.supplyBelt = normalizeSupplyBelt();
    const targetId = itemId && isSupplyBeltItem(itemId)
      ? itemId
      : SUPPLY_BELT_ITEM_IDS.find(id => (next.supplyBelt?.items?.[id] || 0) > 0);
    if (!targetId) {
      addLog(next, "Supply belt is empty.");
      return;
    }
    const available = Math.max(0, Math.floor(Number(next.supplyBelt.items[targetId] || 0)));
    const amount = Math.min(available, Math.max(1, Math.floor(Number(qty || 1))));
    if (amount <= 0) return;
    if (!addInventory(next, targetId, amount, false, { forceBackpack: true })) return;
    next.supplyBelt.items[targetId] = available - amount;
    if (next.supplyBelt.items[targetId] <= 0) delete next.supplyBelt.items[targetId];
    next.supplyBelt.withdrawn = Math.max(0, Number(next.supplyBelt.withdrawn || 0)) + amount;
    addLog(next, `Withdrew ${amount} ${items[targetId]?.name || "supply"} from the belt.`, "loot");
  });
}

export function upgradeSupplyBeltAction(game) {
  return mutateGame(game, next => {
    if (!next.supplyBelt) next.supplyBelt = normalizeSupplyBelt();
    if (next.supplyBelt.level >= 5) return;
    const cost = getSupplyBeltUpgradeCost(next);
    if (!canPayHouseCost(next, cost)) {
      addLog(next, "Supply belt upgrade needs more gold or field materials.");
      return;
    }
    payHouseCost(next, cost);
    next.supplyBelt.level += 1;
    addLog(next, `Supply belt upgraded to tier ${next.supplyBelt.level}.`, "level");
  });
}

export function buyTownUpgradeAction(game, upgradeId) {
  return mutateGame(game, next => {
    const upgrade = townUpgrades.find(entry => entry.id === upgradeId);
    if (!upgrade) return;
    const current = upgradeLevel(next, upgradeId);
    if (current >= upgrade.max) return;
    const cost = getTownUpgradeCost(next, upgradeId);
    if (next.player.gold < cost) {
      addLog(next, "Not enough gold.");
      return;
    }
    next.player.gold -= cost;
    next.upgrades[upgradeId] = current + 1;
    addLog(next, `${upgrade.name} upgraded to tier ${current + 1}.`, "level");
  });
}

export function buyMasteryAction(game, nodeId) {
  return mutateGame(game, next => {
    const node = masteryNodes.find(entry => entry.id === nodeId);
    if (!node) return;
    const rank = masteryRank(next, nodeId);
    if (rank >= node.max) return;
    const cost = getMasteryCost(next, nodeId);
    if (next.mastery.points < cost) {
      addLog(next, "Not enough mastery points.");
      return;
    }
    next.mastery.points -= cost;
    next.mastery.nodes[nodeId] = rank + 1;
    addLog(next, `${node.name} mastery is now rank ${rank + 1}.`, "level");
  });
}

export function buyCatalystAction(game, nodeId) {
  return mutateGame(game, next => {
    const node = catalystNodes.find(entry => entry.id === nodeId);
    if (!node) return;
    if (!next.catalysts) next.catalysts = normalizeCatalysts();
    const rank = catalystRank(next, node.id);
    if (rank >= node.max) return;
    if (next.player.level < node.minLevel) {
      addLog(next, `${node.name} requires level ${node.minLevel}.`);
      return;
    }
    const cost = getCatalystCost(next, node.id);
    if (!canPayItemCost(next, cost)) {
      addLog(next, `${node.name} needs more gold or materials.`);
      return;
    }
    payItemCost(next, cost);
    next.catalysts.nodes[node.id] = rank + 1;
    next.catalysts.spentGold = Math.max(0, Math.floor(Number(next.catalysts.spentGold || 0))) + cost.gold;
    if (!next.catalysts.spentItems) next.catalysts.spentItems = {};
    Object.entries(cost.items || {}).forEach(([id, qty]) => {
      next.catalysts.spentItems[id] = Math.max(0, Math.floor(Number(next.catalysts.spentItems[id] || 0))) + qty;
    });
    addLog(next, `${node.name} tuned to rank ${rank + 1}/${node.max}.`, "level");
  });
}

export function claimQuestRewardAction(game, questId) {
  return mutateGame(game, next => {
    const quest = questLines.find(entry => entry.id === questId);
    if (!quest || next.quests[questId] || !canClaimQuest(next, questId)) return;

    next.quests[questId] = true;
    const gold = applyGoldBonus(next, quest.rewards.gold || 0);
    const xp = applyXpBonus(next, quest.rewards.xp || 0);
    next.player.gold += gold;
    addPlayerXp(next, xp);
    if (quest.rewards.item) addInventory(next, quest.rewards.item[0], quest.rewards.item[1]);
    if (quest.rewards.relic) {
      next.relics.unlocked[quest.rewards.relic] = true;
    }
    if (quest.rewards.masteryPoints) {
      next.mastery.points += quest.rewards.masteryPoints;
    }
    addLog(next, `${quest.name} completed.`, "level");
  });
}

export function resetGame() {
  return freshState();
}

export function getArea(areaId) {
  return areas.find(area => area.id === areaId);
}

export function getMaxHp(game) {
  return (
    120 +
    game.player.level * 8 +
    game.skills.vitality.level * 4 +
    equipmentBonus(game, "hp") +
    mountBonus(game, "hp") +
    trophyBonus(game, "hp") +
    vocationBonus(game, "hp") +
    charmBonus(game, "hp") +
    outfitBonus(game, "hp") +
    templeBonus(game, "hp") +
    catalystBonus(game, "hp") +
    cardAlbumBonus(game, "hp") +
    researchBonus(game, "hp") +
    gardenBonus(game, "hp") +
    soulBonus(game, "hp") +
    treasureBonus(game, "hp") +
    chronicleBonus(game, "hp") +
    riftRankBonus(game, "hp") +
    constellationBonus(game, "hp") +
    dreamRankBonus(game, "hp") +
    glyphBonus(game, "hp") +
    museumBonus(game, "hp") +
    festivalBonus(game, "hp") +
    festivalRankBonus(game, "hp") +
    auraActiveBonus(game, "hp") +
    auraRankBonus(game, "hp") +
    rhythmActiveBonus(game, "hp") +
    rhythmRankBonus(game, "hp") +
    loadoutBonus(game, "hp") +
    skillFocusBonus(game, "hp") +
    upgradeLevel(game, "healing_shrine") * 18 +
    masteryRank(game, "rugged_training") * 12 +
    relicBonus(game, "hp") +
    enhancementBonus(game, "body") * 10 +
    enhancementBonus(game, "head") * 4 +
    enhancementBonus(game, "legs") * 4 +
    enhancementBonus(game, "feet") * 3
  );
}

export function getMaxMana(game) {
  return (
    56 +
    game.player.level * 5 +
    game.skills.magic.level * 7 +
    equipmentBonus(game, "mana") +
    vocationBonus(game, "mana") +
    charmBonus(game, "mana") +
    outfitBonus(game, "mana") +
    templeBonus(game, "mana") +
    cardAlbumBonus(game, "mana") +
    researchBonus(game, "mana") +
    gardenBonus(game, "mana") +
    soulBonus(game, "mana") +
    treasureBonus(game, "mana") +
    chronicleBonus(game, "mana") +
    riftRankBonus(game, "mana") +
    constellationBonus(game, "mana") +
    dreamRankBonus(game, "mana") +
    glyphBonus(game, "mana") +
    museumBonus(game, "mana") +
    festivalBonus(game, "mana") +
    festivalRankBonus(game, "mana") +
    auraActiveBonus(game, "mana") +
    auraRankBonus(game, "mana") +
    rhythmActiveBonus(game, "mana") +
    rhythmRankBonus(game, "mana") +
    loadoutBonus(game, "mana") +
    upgradeLevel(game, "arcane_library") * 18 +
    companionBonus(game, "mana")
  );
}

export function xpForNextLevel(game) {
  const level = game.player.level;
  return Math.floor(55 + level * level * 42 + level * 24);
}

export function skillXpForNext(level) {
  return Math.floor(38 + level * level * 3.1);
}

export function getCapacityText(game) {
  const used = game.inventory.reduce((sum, entry) => {
    if (!entry || !items[entry.id]) return sum;
    return sum + items[entry.id].weight * entry.qty;
  }, 0);
  const equipped = Object.values(game.equipment).reduce((sum, id) => {
    if (!id || !items[id]) return sum;
    return sum + (items[id].weight || 0);
  }, 0);
  const capacity = 120 + game.player.level * 8 + vocationBonus(game, "capacity") + forgeBonus(game, "capacity") + outfitBonus(game, "capacity") + mountBonus(game, "capacity") + trophyBonus(game, "capacity") + expeditionBonus(game, "capacity") + upgradeLevel(game, "reinforced_pack") * 35 + upgradeLevel(game, "vault_ledger") * 50;
  return `${Math.floor(used + equipped)}/${capacity}`;
}

export function getAttackCooldown(game) {
  const weapon = getEquippedItem(game, "weapon") || items.short_sword;
  const mode = attackModes[game.attackMode];
  const hasteMultiplier = game.buffs?.haste > 0 ? 0.78 : 1;
  const masteryMultiplier = 1 - masteryRank(game, "quick_hands") * 0.03;
  const prayerMultiplier = 1 - prayerBonus(game, "attackSpeed");
  const vocationMultiplier = 1 - vocationBonus(game, "attackSpeed");
  const charmMultiplier = 1 - charmBonus(game, "attackSpeed");
  const outfitMultiplier = 1 - outfitBonus(game, "attackSpeed");
  const mountMultiplier = 1 - mountBonus(game, "attackSpeed");
  const expeditionMultiplier = 1 - expeditionBonus(game, "attackSpeed");
  const rhythmMultiplier = 1 - rhythmActiveBonus(game, "attackSpeed") - rhythmRankBonus(game, "attackSpeed");
  const momentumMultiplier = 1 - momentumPerkBonus(game, "attackSpeed");
  const loadoutMultiplier = 1 - loadoutBonus(game, "attackSpeed");
  const prismMultiplier = 1 - prismBonus(game, "attackSpeed");
  return Math.max(0.5, (weapon.speed || 1.3) * mode.speed * hasteMultiplier * masteryMultiplier * prayerMultiplier * vocationMultiplier * charmMultiplier * outfitMultiplier * mountMultiplier * expeditionMultiplier * Math.max(0.58, rhythmMultiplier) * Math.max(0.68, momentumMultiplier) * Math.max(0.7, loadoutMultiplier) * Math.max(0.72, prismMultiplier));
}

export function getShopPrice(game, itemId) {
  const stock = shopStock.find(entry => entry.id === itemId);
  if (!stock) return 0;
  return Math.max(1, Math.floor(stock.price * (1 - worldBonus(game, "shopDiscount") - prayerBonus(game, "shopDiscount"))));
}

export function countInventory(game, id) {
  return game.inventory.reduce((sum, entry) => {
    if (!entry || entry.id !== id) return sum;
    return sum + entry.qty;
  }, 0);
}

export function countStoredItem(game, id) {
  return Math.max(0, Number(game.depot?.items?.[id] || 0));
}

export function countOwnedItem(game, id) {
  return countInventory(game, id) + countStoredItem(game, id);
}

export function getBankSummary(game) {
  const bank = normalizeBank(game.bank || {});
  const deathLossRate = 0.08 * Math.max(0.08, 1 - getTempleSummary(game).deathLossReduction);
  return {
    gold: bank.gold,
    carried: Math.max(0, Math.floor(Number(game.player?.gold || 0))),
    pendingInterest: Math.floor(bank.pendingInterest),
    deposited: bank.deposited,
    withdrawn: bank.withdrawn,
    interestCollected: bank.interestCollected,
    interestTicks: bank.interestTicks,
    protectedOnDeath: Math.floor(bank.gold),
    carriedDeathRisk: Math.floor(Math.max(0, Number(game.player?.gold || 0)) * deathLossRate),
    ratePerHour: getBankInterestRate(game) * 3600,
    interestCap: getBankInterestCap(game)
  };
}

export function getOfflineSummary(game) {
  const offline = normalizeOffline(game.offline || {});
  return {
    report: offline.lastReport,
    unread: offline.unread,
    hasReport: Boolean(offline.lastReport),
    reports: offline.reports,
    capSeconds: 21600,
    totalSeconds: offline.totalSeconds,
    totalKills: offline.totalKills,
    totalGold: offline.totalGold,
    totalTrainingSeconds: offline.totalTrainingSeconds,
    totalRestedXp: offline.totalRestedXp,
    totalBankInterest: offline.totalBankInterest,
    averageGoldPerHour: offline.totalSeconds > 0 ? (offline.totalGold / offline.totalSeconds) * 3600 : 0,
    averageKillsPerHour: offline.totalSeconds > 0 ? (offline.totalKills / offline.totalSeconds) * 3600 : 0
  };
}

export function countSupplyCharges(game, id) {
  return countSupplyBelt(game, id) + countInventory(game, id);
}

export function getSupplyBeltCapacity(game) {
  const level = Math.max(0, Math.min(5, Math.floor(Number(game.supplyBelt?.level || 0))));
  return 18 + level * 16 + upgradeLevel(game, "supply_depot") * 4 + masteryRank(game, "supply_efficiency") * 3;
}

export function getSupplyBeltUsed(game) {
  return Object.entries(game.supplyBelt?.items || {}).reduce((sum, [itemId, qty]) => {
    if (!isSupplyBeltItem(itemId)) return sum;
    return sum + Math.max(0, Math.floor(Number(qty) || 0));
  }, 0);
}

export function getSupplyBeltUpgradeCost(game) {
  const level = Math.max(0, Math.min(5, Math.floor(Number(game.supplyBelt?.level || 0))));
  const rawItems = {
    healing_herb: 4 + level * 3,
    blessed_cloth: level >= 1 ? level : 0,
    spider_silk: level >= 3 ? level - 2 : 0
  };
  return {
    gold: Math.floor(260 * 1.95 ** level),
    items: Object.fromEntries(Object.entries(rawItems).filter(([, qty]) => qty > 0))
  };
}

export function getSupplyBeltSummary(game) {
  const level = Math.max(0, Math.min(5, Math.floor(Number(game.supplyBelt?.level || 0))));
  const capacity = getSupplyBeltCapacity(game);
  const used = getSupplyBeltUsed(game);
  const upgradeCost = getSupplyBeltUpgradeCost(game);
  const rows = SUPPLY_BELT_ITEM_IDS.map(itemId => {
    const item = items[itemId];
    const beltCount = countSupplyBelt(game, itemId);
    const inventoryCount = countInventory(game, itemId);
    const depotCount = countStoredItem(game, itemId);
    return {
      id: itemId,
      item,
      rarity: itemRarity(itemId),
      beltCount,
      inventoryCount,
      depotCount,
      usableCount: beltCount + inventoryCount,
      totalCount: beltCount + inventoryCount + depotCount,
      type: item.use
    };
  });
  return {
    level,
    maxLevel: 5,
    capacity,
    used,
    openSlots: Math.max(0, capacity - used),
    loaded: Math.max(0, Math.floor(Number(game.supplyBelt?.loaded || 0))),
    withdrawn: Math.max(0, Math.floor(Number(game.supplyBelt?.withdrawn || 0))),
    consumed: Math.max(0, Math.floor(Number(game.supplyBelt?.consumed || 0))),
    rows,
    healthCharges: countSupplyCharges(game, "health_potion"),
    manaCharges: countSupplyCharges(game, "mana_potion"),
    foodCharges: countSupplyCharges(game, "ham") + countSupplyCharges(game, "raw_fish"),
    upgradeCost,
    canUpgrade: level < 5 && canPayHouseCost(game, upgradeCost),
    missing: level < 5 ? getCostMissing(game, upgradeCost) : []
  };
}

export function getStaminaSummary(game) {
  const current = Math.max(0, Math.min(STAMINA_MAX_SECONDS, Number(game.stamina?.current ?? STAMINA_MAX_SECONDS)));
  const tier = getStaminaTier(current);
  return {
    current,
    max: STAMINA_MAX_SECONDS,
    greenThreshold: STAMINA_GREEN_SECONDS,
    tiredThreshold: STAMINA_TIRED_SECONDS,
    percent: (current / STAMINA_MAX_SECONDS) * 100,
    tier,
    xpMultiplier: tier.xpMultiplier,
    spentSeconds: Math.max(0, Math.floor(Number(game.stamina?.spentSeconds || 0))),
    recoveredSeconds: Math.max(0, Math.floor(Number(game.stamina?.recoveredSeconds || 0))),
    greenKills: Math.max(0, Math.floor(Number(game.stamina?.greenKills || 0))),
    recoveryRate: getStaminaRecoveryRate(game)
  };
}

export function getDepotCapacity(game) {
  return DEPOT_BASE_SLOTS + upgradeLevel(game, "depot_chests") * 18 + upgradeLevel(game, "vault_ledger") * 6 + housingBonus(game, "depotCapacity") + trophyBonus(game, "depotCapacity");
}

export function getDepotSummary(game) {
  const rows = Object.entries(game.depot?.items || {})
    .filter(([id, qty]) => items[id] && qty > 0)
    .map(([id, qty]) => ({
      id,
      item: items[id],
      qty,
      rarity: itemRarity(id),
      category: getDepotCategory(id),
      value: (items[id].value || 0) * qty
    }))
    .sort((a, b) => {
      const categoryOrder = { Resource: 0, Trophy: 1, Rune: 2, Supply: 3, Equipment: 4, Misc: 5 };
      const rarityOrder = { legendary: 0, epic: 1, rare: 2, uncommon: 3, common: 4 };
      return (
        (categoryOrder[a.category] ?? 9) - (categoryOrder[b.category] ?? 9) ||
        (rarityOrder[a.rarity] ?? 9) - (rarityOrder[b.rarity] ?? 9) ||
        a.item.name.localeCompare(b.item.name)
      );
    });
  const used = rows.length;
  const quantity = rows.reduce((sum, row) => sum + row.qty, 0);
  const value = rows.reduce((sum, row) => sum + row.value, 0);

  return {
    rows,
    used,
    quantity,
    value,
    capacity: getDepotCapacity(game),
    autoStoreMaterials: Boolean(game.depot?.autoStoreMaterials),
    autoStoreEquipment: Boolean(game.depot?.autoStoreEquipment)
  };
}

export function getActivityProgress(game) {
  const activity = activities[game.activity.id];
  if (!activity) return { activity: null, percent: 0 };
  const seconds = effectiveActivitySeconds(game, activity);
  return {
    activity,
    seconds,
    percent: Math.min(100, (game.activity.progress / seconds) * 100)
  };
}

export function getTrainingSummary(game) {
  const activeDrill = trainingDrills.find(entry => entry.id === game.training?.activeId) || null;
  const staminaMax = getTrainingStaminaMax(game);
  const stamina = Math.max(0, Math.min(staminaMax, Number(game.training?.stamina || 0)));
  const seconds = activeDrill ? effectiveTrainingSeconds(game, activeDrill) : 0;
  const progress = activeDrill ? Math.min(seconds, Number(game.training?.progress || 0)) : 0;
  const running = Boolean(activeDrill && !game.hunting && stamina > 0);
  const pausedReason = !activeDrill ? "No drill" : game.hunting ? "Hunting" : stamina <= 0 ? "Stamina spent" : "Running";

  return {
    activeDrill,
    running,
    pausedReason,
    progress,
    seconds,
    percent: activeDrill ? Math.min(100, (progress / Math.max(1, seconds)) * 100) : 0,
    stamina,
    staminaMax,
    staminaPercent: Math.min(100, (stamina / Math.max(1, staminaMax)) * 100),
    totalSeconds: Math.max(0, Number(game.training?.totalSeconds || 0)),
    drillsCompleted: Math.max(0, Number(game.training?.drillsCompleted || 0))
  };
}

export function getTrainingDrillStatus(game, drillId) {
  const drill = trainingDrills.find(entry => entry.id === drillId);
  if (!drill) return { drill: null, locked: true, active: false, seconds: 0, percent: 0 };
  const seconds = effectiveTrainingSeconds(game, drill);
  const active = game.training?.activeId === drill.id;
  const skill = game.skills[drill.skill] || { level: 1 };
  return {
    drill,
    locked: game.player.level < drill.minLevel,
    active,
    seconds,
    progress: active ? Math.min(seconds, Number(game.training?.progress || 0)) : 0,
    percent: active ? Math.min(100, (Number(game.training?.progress || 0) / Math.max(1, seconds)) * 100) : 0,
    skillLevel: skill.level || 1,
    xpToNext: skillXpForNext(skill.level || 1)
  };
}

export function getTrainingStaminaMax(game) {
  return TRAINING_STAMINA_MAX + upgradeLevel(game, "trainer_contracts") * 1800 + Math.floor(campfireBonus(game, "trainingCap"));
}

export function getCraftingProgress(game) {
  const recipe = craftingRecipes.find(entry => entry.id === game.crafting.activeRecipeId);
  if (!recipe) return { recipe: null, percent: 0 };
  const seconds = effectiveRecipeSeconds(game, recipe);
  return {
    recipe,
    seconds,
    percent: Math.min(100, (game.crafting.progress / seconds) * 100)
  };
}

export function getAlchemyLabSummary(game) {
  const lab = normalizeAlchemyLab(game.alchemyLab);
  const activeBrew = alchemyBrews.find(entry => entry.id === lab.activeId) || null;
  const rows = alchemyBrews.map(brew => {
    const cost = getAlchemyBrewCost(game, brew.id);
    const locked = game.player.level < brew.minLevel || (game.skills.alchemy?.level || 0) < brew.skillLevel;
    const active = lab.activeId === brew.id && lab.remaining > 0;
    const busy = Boolean(lab.activeId && lab.remaining > 0 && !active);
    const canStart = !locked && !busy && !active && canPayItemCost(game, cost);
    return {
      ...brew,
      icon: items[brew.iconItem],
      cost,
      costText: formatAlchemyCost(cost),
      rewardText: formatAlchemyReward(brew.reward),
      durationText: formatTime(getAlchemyBrewDuration(game, brew)),
      active,
      busy,
      locked,
      canStart,
      missing: locked || active ? [] : getCostMissing(game, cost),
      percent: active ? Math.max(0, Math.min(100, ((lab.duration - lab.remaining) / Math.max(1, lab.duration)) * 100)) : 0
    };
  });
  return {
    rows,
    activeBrew,
    activeRow: rows.find(row => row.active) || null,
    readyCount: rows.filter(row => row.canStart).length,
    lockedCount: rows.filter(row => row.locked).length,
    completed: Math.max(0, Math.floor(Number(lab.completed || 0))),
    brews: Math.max(0, Math.floor(Number(lab.brews || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(lab.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(lab.spentGold || 0))),
    remaining: Math.max(0, Math.floor(Number(lab.remaining || 0))),
    duration: Math.max(0, Math.floor(Number(lab.duration || 0))),
    lastResult: lab.lastResult,
    history: Array.isArray(lab.history) ? lab.history : []
  };
}

export function getArenaTrialSummary(game) {
  const arena = normalizeArenaTrials(game.arenaTrials);
  const activeTrial = arenaTrials.find(entry => entry.id === arena.activeId) || null;
  const rows = arenaTrials.map(trial => {
    const rank = Math.max(0, Math.min(trial.max, Math.floor(Number(arena.completions?.[trial.id] || 0))));
    const cost = getArenaTrialCost(game, trial.id);
    const active = arena.activeId === trial.id && arena.remaining > 0;
    const busy = Boolean(arena.activeId && arena.remaining > 0 && !active);
    const locked = game.player.level < trial.minLevel;
    const maxed = rank >= trial.max;
    const canStart = !locked && !busy && !active && !maxed && canPayItemCost(game, cost);
    return {
      ...trial,
      icon: items[trial.iconItem],
      rank,
      cost,
      costText: formatArenaCost(cost),
      rewardText: formatArenaReward(trial.reward),
      active,
      busy,
      locked,
      maxed,
      canStart,
      missing: locked || active || maxed ? [] : getCostMissing(game, cost),
      durationText: formatTime(getArenaTrialDuration(game, trial)),
      bonusText: formatArenaBonus(trial, rank),
      nextBonusText: formatArenaBonus(trial, Math.min(trial.max, rank + 1)),
      percent: active
        ? Math.max(0, Math.min(100, ((arena.duration - arena.remaining) / Math.max(1, arena.duration)) * 100))
        : Math.min(100, (rank / Math.max(1, trial.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    activeTrial,
    activeRow: rows.find(row => row.active) || null,
    readyCount: rows.filter(row => row.canStart).length,
    maxedCount: rows.filter(row => row.maxed).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    victories: Math.max(0, Math.floor(Number(arena.victories || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(arena.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(arena.spentGold || 0))),
    remaining: Math.max(0, Math.floor(Number(arena.remaining || 0))),
    duration: Math.max(0, Math.floor(Number(arena.duration || 0))),
    lastResult: arena.lastResult,
    history: Array.isArray(arena.history) ? arena.history : []
  };
}

export function getCardAlbumSummary(game) {
  const album = normalizeCardAlbum(game.cardAlbum);
  const cost = getCardPackCost(game);
  const rows = cardAlbumCards.map(card => {
    const owned = album.owned?.[card.id] || { copies: 0, rank: 0 };
    const copiesCost = getCardCopiesCost(card, owned.rank);
    const dustCost = getCardDustCost(card, owned.rank);
    const maxed = owned.rank >= card.max;
    const canUpgrade = !maxed && owned.copies >= copiesCost && album.dust >= dustCost;
    const monster = monsters[card.monsterId];
    return {
      ...card,
      monster,
      icon: monster?.icon,
      copies: Math.max(0, Math.floor(Number(owned.copies || 0))),
      rank: Math.max(0, Math.floor(Number(owned.rank || 0))),
      copiesCost,
      dustCost,
      maxed,
      canUpgrade,
      owned: owned.rank > 0 || owned.copies > 0,
      bonusText: formatCardBonus(card, owned.rank),
      nextBonusText: formatCardBonus(card, Math.min(card.max, owned.rank + 1)),
      percent: Math.min(100, (owned.rank / Math.max(1, card.max)) * 100),
      copyPercent: maxed ? 100 : Math.min(100, (owned.copies / Math.max(1, copiesCost)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    cost,
    costText: formatCardPackCost(cost),
    canOpen: canPayItemCost(game, cost),
    readyCount: rows.filter(row => row.canUpgrade).length,
    ownedCount: rows.filter(row => row.owned).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    dust: Math.max(0, Math.floor(Number(album.dust || 0))),
    packsOpened: Math.max(0, Math.floor(Number(album.packsOpened || 0))),
    upgraded: Math.max(0, Math.floor(Number(album.upgraded || 0))),
    spentGold: Math.max(0, Math.floor(Number(album.spentGold || 0))),
    lastPack: Array.isArray(album.lastPack) ? album.lastPack : [],
    history: Array.isArray(album.history) ? album.history : []
  };
}

export function getResearchLabSummary(game) {
  const lab = normalizeResearchLab(game.researchLab);
  const activeProject = researchProjects.find(entry => entry.id === lab.activeId) || null;
  const rows = researchProjects.map(project => {
    const rank = Math.max(0, Math.min(project.max, Math.floor(Number(lab.ranks?.[project.id] || 0))));
    const cost = getResearchCost(game, project.id);
    const active = lab.activeId === project.id && lab.remaining > 0;
    const busy = Boolean(lab.activeId && lab.remaining > 0 && !active);
    const locked = game.player.level < project.minLevel;
    const maxed = rank >= project.max;
    const canStart = !locked && !busy && !active && !maxed && canPayItemCost(game, cost);
    return {
      ...project,
      icon: items[project.iconItem],
      rank,
      cost,
      costText: formatResearchCost(cost),
      rewardText: formatResearchReward(project.reward),
      durationText: formatTime(getResearchDuration(game, project)),
      active,
      busy,
      locked,
      maxed,
      canStart,
      missing: locked || active || maxed ? [] : getCostMissing(game, cost),
      bonusText: formatResearchBonus(project, rank),
      nextBonusText: formatResearchBonus(project, Math.min(project.max, rank + 1)),
      percent: active
        ? Math.max(0, Math.min(100, ((lab.duration - lab.remaining) / Math.max(1, lab.duration)) * 100))
        : Math.min(100, (rank / Math.max(1, project.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    activeProject,
    activeRow: rows.find(row => row.active) || null,
    readyCount: rows.filter(row => row.canStart).length,
    maxedCount: rows.filter(row => row.maxed).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    completed: Math.max(0, Math.floor(Number(lab.completed || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(lab.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(lab.spentGold || 0))),
    remaining: Math.max(0, Math.floor(Number(lab.remaining || 0))),
    duration: Math.max(0, Math.floor(Number(lab.duration || 0))),
    lastResult: lab.lastResult,
    history: Array.isArray(lab.history) ? lab.history : []
  };
}

export function getRelicGardenSummary(game) {
  const garden = normalizeRelicGarden(game.relicGarden);
  const plots = garden.plots.map((plot, index) => {
    const seed = gardenSeeds.find(entry => entry.id === plot.seedId) || null;
    const active = Boolean(seed && plot.remaining > 0);
    return {
      index,
      seed,
      active,
      empty: !active,
      remaining: active ? Math.max(0, Math.floor(Number(plot.remaining || 0))) : 0,
      duration: active ? Math.max(0, Math.floor(Number(plot.duration || 0))) : 0,
      percent: active ? Math.max(0, Math.min(100, ((plot.duration - plot.remaining) / Math.max(1, plot.duration)) * 100)) : 0
    };
  });
  const openPlots = plots.filter(plot => !plot.active).length;
  const seedRows = gardenSeeds.map(seed => {
    const rank = Math.max(0, Math.min(seed.max, Math.floor(Number(garden.ranks?.[seed.id] || 0))));
    const cost = getGardenSeedCost(game, seed.id);
    const locked = game.player.level < seed.minLevel;
    const maxed = rank >= seed.max;
    const growing = plots.some(plot => plot.seed?.id === seed.id && plot.active);
    const canPlant = openPlots > 0 && !locked && !maxed && canPayItemCost(game, cost);
    return {
      ...seed,
      icon: items[seed.iconItem],
      rank,
      cost,
      costText: formatGardenCost(cost),
      rewardText: formatGardenReward(seed.reward),
      durationText: formatTime(getGardenSeedDuration(game, seed)),
      locked,
      maxed,
      growing,
      canPlant,
      missing: locked || maxed ? [] : getCostMissing(game, cost),
      bonusText: formatGardenBonus(seed, rank),
      nextBonusText: formatGardenBonus(seed, Math.min(seed.max, rank + 1)),
      percent: Math.min(100, (rank / Math.max(1, seed.max)) * 100)
    };
  });
  const totalRanks = seedRows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = seedRows.reduce((sum, row) => sum + row.max, 0);
  return {
    plots,
    rows: seedRows,
    openPlots,
    activePlots: plots.length - openPlots,
    readyCount: seedRows.filter(row => row.canPlant).length,
    lockedCount: seedRows.filter(row => row.locked).length,
    maxedCount: seedRows.filter(row => row.maxed).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    harvests: Math.max(0, Math.floor(Number(garden.harvests || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(garden.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(garden.spentGold || 0))),
    lastHarvest: garden.lastHarvest,
    history: Array.isArray(garden.history) ? garden.history : []
  };
}

export function getSoulShrineSummary(game) {
  const shrine = normalizeSoulShrine(game.soulShrine);
  const rows = soulNodes.map(node => {
    const rank = Math.max(0, Math.min(node.max, Math.floor(Number(shrine.nodes?.[node.id] || 0))));
    const cost = getSoulNodeCost(game, node.id);
    const locked = game.player.level < node.minLevel;
    const maxed = rank >= node.max;
    const canBuy = !locked && !maxed && shrine.essence >= cost;
    return {
      ...node,
      icon: items[node.iconItem],
      rank,
      cost,
      costText: `${formatNumber(cost)} essence`,
      locked,
      maxed,
      canBuy,
      missing: Math.max(0, cost - shrine.essence),
      bonusText: formatSoulBonus(node, rank),
      nextBonusText: formatSoulBonus(node, Math.min(node.max, rank + 1)),
      percent: Math.min(100, (rank / Math.max(1, node.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    essence: Math.max(0, Math.floor(Number(shrine.essence || 0))),
    totalEssence: Math.max(0, Math.floor(Number(shrine.totalEssence || 0))),
    spentEssence: Math.max(0, Math.floor(Number(shrine.spentEssence || 0))),
    purchases: Math.max(0, Math.floor(Number(shrine.purchases || 0))),
    readyCount: rows.filter(row => row.canBuy).length,
    lockedCount: rows.filter(row => row.locked).length,
    maxedCount: rows.filter(row => row.maxed).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    strongest: rows.slice().sort((a, b) => b.rank - a.rank)[0] || null,
    lastPurchase: shrine.lastPurchase,
    history: Array.isArray(shrine.history) ? shrine.history : []
  };
}

export function getTreasureVaultSummary(game) {
  const vault = normalizeTreasureVault(game.treasureVault);
  const rows = treasureChests.map(chest => {
    const rank = Math.max(0, Math.min(chest.max, Math.floor(Number(vault.ranks?.[chest.id] || 0))));
    const cost = getTreasureChestCost(game, chest.id);
    const locked = game.player.level < chest.minLevel;
    const canOpen = !locked && vault.fragments >= cost;
    return {
      ...chest,
      icon: items[chest.iconItem],
      rank,
      cost,
      costText: `${formatNumber(cost)} fragments`,
      locked,
      canOpen,
      missing: Math.max(0, cost - vault.fragments),
      pity: Math.max(0, Math.floor(Number(vault.pity?.[chest.id] || 0))),
      rewardText: formatTreasureRewards(chest.rewards),
      bonusText: formatTreasureBonus(chest, rank),
      nextBonusText: formatTreasureBonus(chest, Math.min(chest.max, rank + 1)),
      percent: Math.min(100, (rank / Math.max(1, chest.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    fragments: Math.max(0, Math.floor(Number(vault.fragments || 0))),
    totalFragments: Math.max(0, Math.floor(Number(vault.totalFragments || 0))),
    spentFragments: Math.max(0, Math.floor(Number(vault.spentFragments || 0))),
    opened: Math.max(0, Math.floor(Number(vault.opened || 0))),
    readyCount: rows.filter(row => row.canOpen).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    lastReward: vault.lastReward,
    history: Array.isArray(vault.history) ? vault.history : []
  };
}

export function getChronicleLibrarySummary(game) {
  const library = normalizeChronicleLibrary(game.chronicleLibrary);
  const entries = chronicleEntries.map(entry => {
    const status = getChronicleEntryStatus(game, entry);
    const claimed = Boolean(library.claimed?.[entry.id]);
    return {
      ...entry,
      ...status,
      claimed,
      ready: status.complete && !claimed,
      rewardText: formatChronicleReward(entry.reward || {})
    };
  });
  const nodes = chronicleNodes.map(node => {
    const rank = getChronicleNodeRank({ ...game, chronicleLibrary: library }, node.id);
    const cost = getChronicleNodeCost({ ...game, chronicleLibrary: library }, node.id);
    const maxed = rank >= node.max;
    return {
      ...node,
      rank,
      cost,
      costText: `${formatNumber(cost)} pages`,
      maxed,
      canBuy: !maxed && library.pages >= cost,
      missing: Math.max(0, cost - library.pages),
      bonusText: formatChronicleBonus(node, rank),
      nextBonusText: formatChronicleBonus(node, Math.min(node.max, rank + 1)),
      percent: Math.min(100, (rank / Math.max(1, node.max)) * 100)
    };
  });
  const totalRanks = nodes.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = nodes.reduce((sum, row) => sum + row.max, 0);
  return {
    entries,
    nodes,
    pages: Math.max(0, Math.floor(Number(library.pages || 0))),
    totalPages: Math.max(0, Math.floor(Number(library.totalPages || 0))),
    spentPages: Math.max(0, Math.floor(Number(library.spentPages || 0))),
    claims: Math.max(0, Math.floor(Number(library.claims || 0))),
    purchases: Math.max(0, Math.floor(Number(library.purchases || 0))),
    readyCount: entries.filter(row => row.ready).length,
    claimedCount: entries.filter(row => row.claimed).length,
    totalEntries: entries.length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    lastEntry: library.lastEntry,
    history: Array.isArray(library.history) ? library.history : []
  };
}

export function getRiftGateSummary(game) {
  const rifts = normalizeRiftGates(game.riftGates);
  const activeRift = riftGates.find(entry => entry.id === rifts.activeId) || null;
  const rows = riftGates.map(rift => {
    const rank = Math.max(0, Math.min(rift.max, Math.floor(Number(rifts.completions?.[rift.id] || 0))));
    const cost = getRiftGateCost(game, rift.id);
    const active = rifts.activeId === rift.id && rifts.remaining > 0;
    const busy = Boolean(rifts.activeId && rifts.remaining > 0 && !active);
    const locked = game.player.level < rift.minLevel;
    const canOpen = !locked && !busy && !active && rifts.energy >= cost;
    return {
      ...rift,
      icon: items[rift.iconItem],
      rank,
      cost,
      costText: `${formatNumber(cost)} energy`,
      durationText: formatTime(getRiftGateDuration(game, rift)),
      rewardText: formatRiftReward(rift.reward || {}),
      active,
      busy,
      locked,
      canOpen,
      missing: Math.max(0, cost - rifts.energy),
      activeBonusText: formatRiftBonus(rift.bonus, rift.value),
      rankBonusText: formatRiftBonus(rift.rankBonus, rank * rift.rankValue),
      nextRankBonusText: formatRiftBonus(rift.rankBonus, Math.min(rift.max, rank + 1) * rift.rankValue),
      percent: active
        ? Math.max(0, Math.min(100, ((rifts.duration - rifts.remaining) / Math.max(1, rifts.duration)) * 100))
        : Math.min(100, (rank / Math.max(1, rift.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    activeRift,
    activeRow: rows.find(row => row.active) || null,
    energy: Math.max(0, Math.floor(Number(rifts.energy || 0))),
    totalEnergy: Math.max(0, Math.floor(Number(rifts.totalEnergy || 0))),
    spentEnergy: Math.max(0, Math.floor(Number(rifts.spentEnergy || 0))),
    opened: Math.max(0, Math.floor(Number(rifts.opened || 0))),
    completed: Math.max(0, Math.floor(Number(rifts.completed || 0))),
    readyCount: rows.filter(row => row.canOpen).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    remaining: Math.max(0, Math.floor(Number(rifts.remaining || 0))),
    duration: Math.max(0, Math.floor(Number(rifts.duration || 0))),
    lastResult: rifts.lastResult,
    history: Array.isArray(rifts.history) ? rifts.history : []
  };
}

export function getStarfallAtlasSummary(game) {
  const atlas = normalizeStarfallAtlas(game.starfallAtlas);
  const rows = constellationNodes.map(node => {
    const rank = Math.max(0, Math.min(node.max, Math.floor(Number(atlas.nodes?.[node.id] || 0))));
    const cost = getConstellationCost({ ...game, starfallAtlas: atlas }, node.id);
    const locked = game.player.level < node.minLevel;
    const maxed = rank >= node.max;
    const canBuy = !locked && !maxed && atlas.stardust >= cost;
    return {
      ...node,
      rank,
      cost,
      costText: `${formatNumber(cost)} stardust`,
      locked,
      maxed,
      canBuy,
      missing: Math.max(0, cost - atlas.stardust),
      bonusText: formatConstellationBonus(node, rank),
      nextBonusText: formatConstellationBonus(node, Math.min(node.max, rank + 1)),
      percent: Math.min(100, (rank / Math.max(1, node.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    stardust: Math.max(0, Math.floor(Number(atlas.stardust || 0))),
    totalStardust: Math.max(0, Math.floor(Number(atlas.totalStardust || 0))),
    spentStardust: Math.max(0, Math.floor(Number(atlas.spentStardust || 0))),
    purchases: Math.max(0, Math.floor(Number(atlas.purchases || 0))),
    readyCount: rows.filter(row => row.canBuy).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    strongest: rows.slice().sort((a, b) => b.rank - a.rank)[0] || null,
    lastPurchase: atlas.lastPurchase,
    history: Array.isArray(atlas.history) ? atlas.history : []
  };
}

export function getDreamObservatorySummary(game) {
  const observatory = normalizeDreamObservatory(game.dreamObservatory);
  const activeDream = dreamWeaves.find(entry => entry.id === observatory.activeId) || null;
  const rows = dreamWeaves.map(dream => {
    const rank = Math.max(0, Math.min(dream.max, Math.floor(Number(observatory.completions?.[dream.id] || 0))));
    const cost = getDreamWeaveCost({ ...game, dreamObservatory: observatory }, dream.id);
    const active = observatory.activeId === dream.id && observatory.remaining > 0;
    const busy = Boolean(observatory.activeId && observatory.remaining > 0 && !active);
    const locked = game.player.level < dream.minLevel;
    const canStart = !locked && !busy && !active && observatory.shards >= cost;
    return {
      ...dream,
      rank,
      cost,
      costText: `${formatNumber(cost)} shards`,
      durationText: formatTime(getDreamWeaveDuration(game, dream)),
      rewardText: formatDreamReward(dream.reward || {}),
      active,
      busy,
      locked,
      canStart,
      missing: Math.max(0, cost - observatory.shards),
      activeBonusText: formatDreamBonus(dream.bonus, dream.value),
      rankBonusText: formatDreamBonus(dream.rankBonus, rank * dream.rankValue),
      nextRankBonusText: formatDreamBonus(dream.rankBonus, Math.min(dream.max, rank + 1) * dream.rankValue),
      percent: active
        ? Math.max(0, Math.min(100, ((observatory.duration - observatory.remaining) / Math.max(1, observatory.duration)) * 100))
        : Math.min(100, (rank / Math.max(1, dream.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    activeDream,
    activeRow: rows.find(row => row.active) || null,
    shards: Math.max(0, Math.floor(Number(observatory.shards || 0))),
    totalShards: Math.max(0, Math.floor(Number(observatory.totalShards || 0))),
    spentShards: Math.max(0, Math.floor(Number(observatory.spentShards || 0))),
    started: Math.max(0, Math.floor(Number(observatory.started || 0))),
    completed: Math.max(0, Math.floor(Number(observatory.completed || 0))),
    readyCount: rows.filter(row => row.canStart).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    remaining: Math.max(0, Math.floor(Number(observatory.remaining || 0))),
    duration: Math.max(0, Math.floor(Number(observatory.duration || 0))),
    lastResult: observatory.lastResult,
    history: Array.isArray(observatory.history) ? observatory.history : []
  };
}

export function getGlyphWorkshopSummary(game) {
  const workshop = normalizeGlyphWorkshop(game.glyphWorkshop);
  const rows = glyphPatterns.map(pattern => {
    const rank = Math.max(0, Math.min(pattern.max, Math.floor(Number(workshop.patterns?.[pattern.id] || 0))));
    const cost = getGlyphPatternCost({ ...game, glyphWorkshop: workshop }, pattern.id);
    const locked = game.player.level < pattern.minLevel;
    const maxed = rank >= pattern.max;
    const canBuy = !locked && !maxed && workshop.ink >= cost;
    return {
      ...pattern,
      rank,
      cost,
      costText: `${formatNumber(cost)} ink`,
      locked,
      maxed,
      canBuy,
      missing: Math.max(0, cost - workshop.ink),
      bonusText: formatGlyphBonus(pattern, rank),
      nextBonusText: formatGlyphBonus(pattern, Math.min(pattern.max, rank + 1)),
      percent: Math.min(100, (rank / Math.max(1, pattern.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    ink: Math.max(0, Math.floor(Number(workshop.ink || 0))),
    totalInk: Math.max(0, Math.floor(Number(workshop.totalInk || 0))),
    spentInk: Math.max(0, Math.floor(Number(workshop.spentInk || 0))),
    inscribed: Math.max(0, Math.floor(Number(workshop.inscribed || 0))),
    readyCount: rows.filter(row => row.canBuy).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    strongest: rows.slice().sort((a, b) => b.rank - a.rank)[0] || null,
    lastInscription: workshop.lastInscription,
    history: Array.isArray(workshop.history) ? workshop.history : []
  };
}

export function getCurioMuseumSummary(game) {
  const museum = normalizeCurioMuseum(game.curioMuseum);
  const rows = museumExhibits.map(exhibit => {
    const rank = Math.max(0, Math.min(exhibit.max, Math.floor(Number(museum.exhibits?.[exhibit.id] || 0))));
    const cost = getMuseumExhibitCost({ ...game, curioMuseum: museum }, exhibit.id);
    const locked = game.player.level < exhibit.minLevel;
    const maxed = rank >= exhibit.max;
    const canRestore = !locked && !maxed && museum.shards >= cost;
    return {
      ...exhibit,
      rank,
      cost,
      costText: `${formatNumber(cost)} shards`,
      locked,
      maxed,
      canRestore,
      missing: Math.max(0, cost - museum.shards),
      bonusText: formatMuseumBonus(exhibit, rank),
      nextBonusText: formatMuseumBonus(exhibit, Math.min(exhibit.max, rank + 1)),
      percent: Math.min(100, (rank / Math.max(1, exhibit.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    shards: Math.max(0, Math.floor(Number(museum.shards || 0))),
    totalShards: Math.max(0, Math.floor(Number(museum.totalShards || 0))),
    spentShards: Math.max(0, Math.floor(Number(museum.spentShards || 0))),
    restored: Math.max(0, Math.floor(Number(museum.restored || 0))),
    readyCount: rows.filter(row => row.canRestore).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    strongest: rows.slice().sort((a, b) => b.rank - a.rank)[0] || null,
    lastRestoration: museum.lastRestoration,
    history: Array.isArray(museum.history) ? museum.history : []
  };
}

export function getFestivalBoardSummary(game) {
  const board = normalizeFestivalBoard(game.festivalBoard);
  const activeEvent = festivalEvents.find(event => event.id === board.activeId);
  const rows = festivalEvents.map(event => {
    const rank = Math.max(0, Math.min(event.max, Math.floor(Number(board.completions?.[event.id] || 0))));
    const cost = getFestivalEventCost({ ...game, festivalBoard: board }, event.id);
    const duration = getFestivalEventDuration({ ...game, festivalBoard: board }, event);
    const locked = game.player.level < event.minLevel;
    const active = board.activeId === event.id && board.remaining > 0;
    const busy = Boolean(board.activeId && board.remaining > 0 && !active);
    const maxed = rank >= event.max;
    const canStart = !locked && !busy && !maxed && !active && board.tickets >= cost;
    return {
      ...event,
      rank,
      cost,
      costText: `${formatNumber(cost)} tickets`,
      duration,
      durationText: formatTime(duration),
      remaining: active ? Math.max(0, Math.floor(Number(board.remaining || 0))) : 0,
      active,
      busy,
      locked,
      maxed,
      canStart,
      missing: Math.max(0, cost - board.tickets),
      activeBonusText: formatFestivalBonus(event.bonus, event.value || 0),
      rankBonusText: formatFestivalBonus(event.rankBonus, rank * (event.rankValue || 0)),
      nextRankBonusText: formatFestivalBonus(event.rankBonus, Math.min(event.max, rank + 1) * (event.rankValue || 0)),
      rewardText: formatFestivalReward(event.reward || {}),
      percent: active
        ? Math.max(0, Math.min(100, ((duration - Math.max(0, board.remaining)) / Math.max(1, duration)) * 100))
        : Math.min(100, (rank / Math.max(1, event.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    tickets: Math.max(0, Math.floor(Number(board.tickets || 0))),
    totalTickets: Math.max(0, Math.floor(Number(board.totalTickets || 0))),
    spentTickets: Math.max(0, Math.floor(Number(board.spentTickets || 0))),
    activeRow: activeEvent ? rows.find(row => row.id === activeEvent.id) || null : null,
    remaining: Math.max(0, Math.floor(Number(board.remaining || 0))),
    duration: Math.max(0, Math.floor(Number(board.duration || 0))),
    started: Math.max(0, Math.floor(Number(board.started || 0))),
    completed: Math.max(0, Math.floor(Number(board.completed || 0))),
    readyCount: rows.filter(row => row.canStart).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    lastResult: board.lastResult,
    history: Array.isArray(board.history) ? board.history : []
  };
}

export function getAuraStudioSummary(game) {
  const studio = normalizeAuraStudio(game.auraStudio);
  const rows = auraStyles.map(aura => {
    const rank = Math.max(0, Math.min(aura.max, Math.floor(Number(studio.styles?.[aura.id] || 0))));
    const cost = getAuraStyleCost({ ...game, auraStudio: studio }, aura.id);
    const locked = game.player.level < aura.minLevel;
    const owned = rank > 0;
    const active = studio.activeId === aura.id && owned;
    const maxed = rank >= aura.max;
    const canBuy = !locked && !maxed && studio.essence >= cost;
    return {
      ...aura,
      rank,
      cost,
      costText: `${formatNumber(cost)} essence`,
      locked,
      owned,
      active,
      maxed,
      canBuy,
      canEquip: owned && !active,
      missing: Math.max(0, cost - studio.essence),
      rankBonusText: formatAuraBonus(aura.bonus, rank * (aura.value || 0)),
      nextRankBonusText: formatAuraBonus(aura.bonus, Math.min(aura.max, rank + 1) * (aura.value || 0)),
      activeBonusText: formatAuraBonus(aura.activeBonus, aura.activeValue || 0),
      percent: Math.min(100, (rank / Math.max(1, aura.max)) * 100)
    };
  });
  const activeRow = rows.find(row => row.active) || null;
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    activeRow,
    essence: Math.max(0, Math.floor(Number(studio.essence || 0))),
    totalEssence: Math.max(0, Math.floor(Number(studio.totalEssence || 0))),
    spentEssence: Math.max(0, Math.floor(Number(studio.spentEssence || 0))),
    ownedCount: rows.filter(row => row.owned).length,
    readyCount: rows.filter(row => row.canBuy).length,
    lockedCount: rows.filter(row => row.locked).length,
    attuned: Math.max(0, Math.floor(Number(studio.attuned || 0))),
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    lastAttunement: studio.lastAttunement,
    history: Array.isArray(studio.history) ? studio.history : []
  };
}

export function getBattleRhythmSummary(game) {
  const rhythmState = normalizeBattleRhythm(game.battleRhythm);
  const rows = battleRhythms.map(rhythm => {
    const rank = Math.max(0, Math.min(rhythm.max, Math.floor(Number(rhythmState.rhythms?.[rhythm.id] || 0))));
    const cost = getBattleRhythmCost({ ...game, battleRhythm: rhythmState }, rhythm.id);
    const locked = game.player.level < rhythm.minLevel;
    const owned = rank > 0;
    const active = rhythmState.activeId === rhythm.id && owned;
    const maxed = rank >= rhythm.max;
    const canBuy = !locked && !maxed && rhythmState.sparks >= cost;
    return {
      ...rhythm,
      rank,
      cost,
      costText: `${formatNumber(cost)} sparks`,
      locked,
      owned,
      active,
      maxed,
      canBuy,
      canEquip: owned && !active,
      missing: Math.max(0, cost - rhythmState.sparks),
      rankBonusText: formatRhythmBonus(rhythm.bonus, rank * (rhythm.value || 0)),
      nextRankBonusText: formatRhythmBonus(rhythm.bonus, Math.min(rhythm.max, rank + 1) * (rhythm.value || 0)),
      activeBonusText: formatRhythmBonus(rhythm.activeBonus, rhythm.activeValue || 0),
      percent: Math.min(100, (rank / Math.max(1, rhythm.max)) * 100)
    };
  });
  const activeRow = rows.find(row => row.active) || null;
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    activeRow,
    sparks: Math.max(0, Math.floor(Number(rhythmState.sparks || 0))),
    totalSparks: Math.max(0, Math.floor(Number(rhythmState.totalSparks || 0))),
    spentSparks: Math.max(0, Math.floor(Number(rhythmState.spentSparks || 0))),
    ownedCount: rows.filter(row => row.owned).length,
    readyCount: rows.filter(row => row.canBuy).length,
    lockedCount: rows.filter(row => row.locked).length,
    tuned: Math.max(0, Math.floor(Number(rhythmState.tuned || 0))),
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    lastTune: rhythmState.lastTune,
    history: Array.isArray(rhythmState.history) ? rhythmState.history : []
  };
}

export function getCombatMomentumSummary(game) {
  const momentum = normalizeCombatMomentum(game.combatMomentum);
  const currentTier = getMomentumTier(momentum.streak);
  const nextTier = MOMENTUM_TIERS.find(tier => tier.kills > momentum.streak) || null;
  const rows = momentumPerks.map(perk => {
    const rank = Math.max(0, Math.min(perk.max, Math.floor(Number(momentum.perks?.[perk.id] || 0))));
    const cost = getMomentumPerkCost({ ...game, combatMomentum: momentum }, perk.id);
    const locked = game.player.level < perk.minLevel;
    const maxed = rank >= perk.max;
    const canBuy = !locked && !maxed && momentum.charge >= cost;
    return {
      ...perk,
      rank,
      cost,
      costText: `${formatNumber(cost)} charge`,
      locked,
      maxed,
      canBuy,
      missing: Math.max(0, cost - momentum.charge),
      rankBonusText: formatMomentumBonus(perk.bonus, rank * (perk.value || 0)),
      nextRankBonusText: formatMomentumBonus(perk.bonus, Math.min(perk.max, rank + 1) * (perk.value || 0)),
      percent: Math.min(100, (rank / Math.max(1, perk.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    charge: Math.max(0, Math.floor(Number(momentum.charge || 0))),
    totalCharge: Math.max(0, Math.floor(Number(momentum.totalCharge || 0))),
    spentCharge: Math.max(0, Math.floor(Number(momentum.spentCharge || 0))),
    streak: Math.max(0, Math.floor(Number(momentum.streak || 0))),
    bestStreak: Math.max(0, Math.floor(Number(momentum.bestStreak || 0))),
    bestCharge: Math.max(0, Math.floor(Number(momentum.bestCharge || 0))),
    kills: Math.max(0, Math.floor(Number(momentum.kills || 0))),
    currentTier,
    nextTier,
    nextTierRemaining: nextTier ? Math.max(0, nextTier.kills - momentum.streak) : 0,
    readyCount: rows.filter(row => row.canBuy).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    tierPercent: nextTier ? Math.min(100, (momentum.streak / Math.max(1, nextTier.kills)) * 100) : 100,
    lastPurchase: momentum.lastPurchase,
    history: Array.isArray(momentum.history) ? momentum.history : []
  };
}

export function getBestiaryBonus(game, monsterId) {
  const kills = game.bestiary[monsterId] || 0;
  return Math.min(20, Math.floor(kills / 25) * 2 + upgradeLevel(game, "bestiary_lodge"));
}

export function getBestiaryTierStatus(game, monsterId) {
  const kills = Math.max(0, Number(game.bestiary?.[monsterId] || 0));
  return BESTIARY_KILL_TIERS.map(tier => {
    const key = bestiaryTierKey(monsterId, tier.id);
    return {
      ...tier,
      claimed: Boolean(game.charms?.claimed?.[key]),
      ready: kills >= tier.kills,
      percent: Math.min(100, (kills / tier.kills) * 100)
    };
  });
}

export function getBestiarySummary(game) {
  const monsterIds = Object.keys(monsters);
  const tierStatuses = monsterIds.flatMap(monsterId => getBestiaryTierStatus(game, monsterId));
  const studied = monsterIds.filter(monsterId => (game.bestiary?.[monsterId] || 0) > 0).length;
  const mastered = monsterIds.filter(monsterId => {
    const kills = game.bestiary?.[monsterId] || 0;
    return kills >= BESTIARY_KILL_TIERS[BESTIARY_KILL_TIERS.length - 1].kills;
  }).length;
  const charmRanks = Object.values(game.charms?.nodes || {}).reduce((sum, value) => sum + Math.max(0, Number(value || 0)), 0);
  return {
    points: Math.max(0, Number(game.charms?.points || 0)),
    totalKills: monsterIds.reduce((sum, monsterId) => sum + Math.max(0, Number(game.bestiary?.[monsterId] || 0)), 0),
    studied,
    mastered,
    totalCreatures: monsterIds.length,
    earnedTiers: tierStatuses.filter(status => status.claimed).length,
    claimable: tierStatuses.filter(status => status.ready && !status.claimed).length,
    maxTiers: monsterIds.length * BESTIARY_KILL_TIERS.length,
    charmRanks,
    maxCharmRanks: charmNodes.reduce((sum, node) => sum + node.max, 0)
  };
}

export function getCharmNodeCost(game, nodeId) {
  const node = charmNodes.find(entry => entry.id === nodeId);
  if (!node) return 0;
  const rank = Math.max(0, Number(game.charms?.nodes?.[node.id] || 0));
  if (rank >= node.max) return 0;
  return node.baseCost + rank * node.costStep;
}

export function getTownUpgradeCost(game, upgradeId) {
  const upgrade = townUpgrades.find(entry => entry.id === upgradeId);
  if (!upgrade) return 0;
  return Math.floor(upgrade.baseCost * upgrade.costScale ** upgradeLevel(game, upgradeId));
}

export function getMasteryCost(game, nodeId) {
  return masteryRank(game, nodeId) + 1;
}

export function getCatalystCost(game, nodeId) {
  const node = catalystNodes.find(entry => entry.id === nodeId);
  if (!node) return { gold: 0, items: {} };
  const rank = catalystRank(game, node.id);
  const itemCost = {};
  Object.entries(node.items || {}).forEach(([id, qty]) => {
    const amount = Math.max(0, Math.floor(Number(qty || 0)));
    if (amount > 0) itemCost[id] = Math.max(1, Math.ceil(amount * (1 + rank * 0.55)));
  });
  return {
    gold: Math.floor(node.baseCost * node.costScale ** rank),
    items: itemCost
  };
}

export function getQuestStatus(game, questId) {
  const quest = questLines.find(entry => entry.id === questId);
  if (!quest) return { quest: null, complete: false, claimed: false, lines: [] };
  const lines = questRequirementLines(game, quest);
  return {
    quest,
    complete: lines.every(line => line.done),
    claimed: Boolean(game.quests[questId]),
    lines
  };
}

export function getContractStatus(game, contractId) {
  const contract = hunterContracts.find(entry => entry.id === contractId);
  if (!contract) return { contract: null, locked: true, active: false, complete: false, progress: 0, completions: 0, percent: 0 };
  const progress = Math.max(0, Number(game.contracts?.progress?.[contract.id] || 0));
  return {
    contract,
    locked: game.player.level < contract.minLevel,
    active: game.contracts?.activeId === contract.id,
    complete: progress >= contract.target,
    progress,
    completions: Math.max(0, Number(game.contracts?.completions?.[contract.id] || 0)),
    percent: Math.min(100, (progress / contract.target) * 100)
  };
}

export function getPrayerCost(game, prayerId) {
  const prayer = prayers.find(entry => entry.id === prayerId);
  if (!prayer) return 0;
  return Math.max(1, Math.floor(prayer.cost * (1 - upgradeLevel(game, "temple_donations") * 0.05)));
}

export function getTempleBlessingCost(game, blessingId) {
  const blessing = templeBlessings.find(entry => entry.id === blessingId);
  if (!blessing) return 0;
  const levelScale = 1 + Math.max(0, game.player.level - blessing.minLevel) * 0.018;
  const discount = upgradeLevel(game, "temple_donations") * 0.04;
  return Math.max(1, Math.floor(blessing.baseCost * levelScale * (1 - discount)));
}

export function getAmuletChargeCost(game) {
  const summary = getTempleSummary(game);
  const discount = upgradeLevel(game, "temple_donations") * 0.04;
  return Math.max(1, Math.floor((620 + game.player.level * 36 + summary.amuletCharges * 180) * (1 - discount)));
}

export function getTempleSummary(game) {
  const owned = templeBlessings.filter(blessing => Boolean(game.temple?.blessings?.[blessing.id]));
  const blessingLossReduction = owned.reduce((sum, blessing) => sum + (blessing.deathLoss || 0), 0);
  const amuletCharges = Math.max(0, Math.floor(Number(game.temple?.amuletCharges || 0)));
  const amuletMax = 3 + upgradeLevel(game, "temple_donations");
  const protectedLossReduction = amuletCharges > 0 ? 0.35 : 0;
  return {
    owned,
    count: owned.length,
    total: templeBlessings.length,
    amuletCharges: Math.min(amuletCharges, amuletMax),
    amuletMax,
    offerings: Math.max(0, Math.floor(Number(game.temple?.offerings || 0))),
    deathsProtected: Math.max(0, Math.floor(Number(game.temple?.deathsProtected || 0))),
    deathLossReduction: Math.min(0.92, blessingLossReduction + protectedLossReduction),
    blessingLossReduction,
    protectedLossReduction,
    nextBlessing: templeBlessings.find(blessing => !game.temple?.blessings?.[blessing.id]) || null
  };
}

export function getForgeOrderCost(game, orderId) {
  const order = forgeOrders.find(entry => entry.id === orderId);
  if (!order) return { gold: 0, dust: 0, cores: 0 };
  const rank = Math.max(0, Number(game.forge?.orders?.[order.id] || 0));
  const scale = (order.growth?.gold || 1.58) ** rank;
  return {
    gold: Math.floor(order.cost.gold * scale),
    dust: Math.max(0, Math.floor(order.cost.dust + (order.growth?.dust || 0) * rank)),
    cores: Math.max(0, Math.floor((order.cost.cores || 0) + Math.floor(rank / Math.max(1, order.growth?.coresEvery || 3))))
  };
}

export function getForgeSummary(game) {
  const dust = getForgeDust(game);
  const cores = getForgeCores(game);
  const orders = forgeOrders.map(order => {
    const rank = Math.max(0, Number(game.forge?.orders?.[order.id] || 0));
    const cost = getForgeOrderCost(game, order.id);
    const locked = game.player.level < order.minLevel;
    const maxed = rank >= order.max;
    return {
      ...order,
      rank,
      cost,
      locked,
      maxed,
      affordable: !locked && !maxed && game.player.gold >= cost.gold && dust >= cost.dust && cores >= cost.cores
    };
  });
  const enhancementRows = enhancementSlots.map(slot => {
    const itemId = game.equipment?.[slot];
    const item = itemId ? items[itemId] : null;
    const level = game.enhancements?.[slot] || 0;
    const cost = getEnhancementCost(game, slot);
    return {
      slot,
      itemId,
      item,
      level,
      cost,
      maxed: level >= 10,
      affordable:
        Boolean(item) &&
        level < 10 &&
        game.player.gold >= cost.gold &&
        countOwnedItem(game, "iron_ore") >= cost.iron &&
        countOwnedItem(game, "demon_essence") >= cost.essence &&
        dust >= cost.dust &&
        cores >= cost.cores
    };
  });
  const backpackRows = game.inventory
    .map((entry, index) => {
      if (!entry || !items[entry.id]?.slot) return null;
      return { source: "inventory", index, itemId: entry.id, item: items[entry.id], qty: entry.qty, value: getForgeSalvageValue(entry.id, entry.qty), rarity: itemRarity(entry.id) };
    })
    .filter(Boolean);
  const depotRows = Object.entries(game.depot?.items || {})
    .filter(([itemId, qty]) => items[itemId]?.slot && qty > 0)
    .map(([itemId, qty]) => ({ source: "depot", itemId, item: items[itemId], qty, value: getForgeSalvageValue(itemId, qty), rarity: itemRarity(itemId) }));
  const totalEnhancementLevel = enhancementSlots.reduce((sum, slot) => sum + Math.max(0, Number(game.enhancements?.[slot] || 0)), 0);
  const totalOrderRanks = orders.reduce((sum, order) => sum + order.rank, 0);
  const maxOrderRanks = orders.reduce((sum, order) => sum + order.max, 0);
  const readyOrders = orders.filter(order => order.affordable).length;
  const readyEnhancements = enhancementRows.filter(row => row.affordable).length;

  return {
    dust,
    cores,
    orders,
    totalOrderRanks,
    maxOrderRanks,
    enhancementRows,
    totalEnhancementLevel,
    readyOrders,
    readyEnhancements,
    salvageRows: [...backpackRows, ...depotRows].sort((a, b) => {
      const rarityOrder = { legendary: 0, epic: 1, rare: 2, uncommon: 3, common: 4 };
      return (rarityOrder[a.rarity] ?? 9) - (rarityOrder[b.rarity] ?? 9) || b.qty - a.qty || a.item.name.localeCompare(b.item.name);
    }),
    backpackEquipment: backpackRows.length,
    depotEquipment: depotRows.length,
    salvaged: Math.max(0, Number(game.forge?.salvaged || 0)),
    reforges: Math.max(0, Number(game.forge?.reforges || 0)),
    investedGold: Math.max(0, Number(game.forge?.investedGold || 0)),
    bonuses: forgeOrders.reduce((acc, order) => {
      acc[order.bonus] = (acc[order.bonus] || 0) + (game.forge?.orders?.[order.id] || 0) * order.value;
      return acc;
    }, {})
  };
}

export function getForgeSalvageValue(itemId, qty = 1) {
  const item = items[itemId];
  if (!item?.slot) return null;
  const amount = Math.max(1, Math.floor(Number(qty || 1)));
  const rarity = itemRarity(itemId);
  const table = {
    common: { dust: 3, cores: 0 },
    uncommon: { dust: 7, cores: 0 },
    rare: { dust: 14, cores: 1 },
    epic: { dust: 28, cores: 2 },
    legendary: { dust: 54, cores: 4 }
  };
  const base = table[rarity] || table.common;
  const valueDust = Math.floor((item.value || 0) / 180);
  return {
    itemId,
    rarity,
    qty: amount,
    dust: Math.max(1, (base.dust + valueDust) * amount),
    cores: base.cores * amount
  };
}

export function getHousingSummary(game) {
  const deed = getHouseDeed(game);
  const restedMax = getRestedXpMax(game);
  const restedXp = Math.max(0, Math.min(restedMax, Math.floor(Number(game.housing?.restedXp || 0))));
  const furniture = houseFurnishings.map(furnishing => {
    const rank = Math.max(0, Math.floor(Number(game.housing?.furniture?.[furnishing.id] || 0)));
    const cost = getHouseFurnitureCost(game, furnishing.id);
    return {
      ...furnishing,
      rank,
      cost,
      maxed: rank >= furnishing.max,
      locked: !deed,
      affordable: Boolean(deed && rank < furnishing.max && canPayHouseCost(game, cost))
    };
  });
  const deeds = houseDeeds.map(entry => {
    const cost = getHouseDeedCost(game, entry.id);
    return {
      ...entry,
      cost,
      owned: deed?.id === entry.id,
      locked: game.player.level < entry.minLevel,
      affordable: game.player.level >= entry.minLevel && game.player.gold >= cost && deed?.id !== entry.id
    };
  });
  const totalFurnitureRanks = furniture.reduce((sum, row) => sum + row.rank, 0);
  const maxFurnitureRanks = furniture.reduce((sum, row) => sum + row.max, 0);
  const nextDeed = houseDeeds.find(entry => !deed || (entry.price > deed.price && game.player.level < entry.minLevel)) || houseDeeds.find(entry => !deed || entry.price > deed.price) || null;

  return {
    deed,
    deeds,
    furniture,
    totalFurnitureRanks,
    maxFurnitureRanks,
    readyFurniture: furniture.filter(row => row.affordable).length,
    restedXp,
    restedMax,
    restedPercent: Math.min(100, (restedXp / Math.max(1, restedMax)) * 100),
    restGain: deed ? getHousingRestGain(game) : 0,
    restedSpent: Math.max(0, Math.floor(Number(game.housing?.restedSpent || 0))),
    visits: Math.max(0, Math.floor(Number(game.housing?.visits || 0))),
    investedGold: Math.max(0, Math.floor(Number(game.housing?.investedGold || 0))),
    nextDeed,
    bonuses: {
      xp: housingBonus(game, "xp"),
      loot: housingBonus(game, "loot"),
      craftSpeed: housingBonus(game, "craftSpeed"),
      depotCapacity: housingBonus(game, "depotCapacity"),
      manaRegen: housingBonus(game, "manaRegen"),
      foodDuration: housingBonus(game, "foodDuration"),
      restedXp: housingBonus(game, "restedXp"),
      deathRecovery: housingBonus(game, "deathRecovery")
    }
  };
}

export function getHouseDeedCost(game, deedId) {
  const deed = houseDeeds.find(entry => entry.id === deedId);
  if (!deed) return 0;
  const current = getHouseDeed(game);
  if (!current) return deed.price;
  if (current.id === deed.id) return 0;
  const tradeIn = Math.floor(current.price * 0.42);
  return Math.max(Math.floor(deed.price * 0.35), deed.price - tradeIn);
}

export function getHouseFurnitureCost(game, furnishingId) {
  const furnishing = houseFurnishings.find(entry => entry.id === furnishingId);
  if (!furnishing) return { gold: 0, items: {} };
  const rank = Math.max(0, Math.floor(Number(game.housing?.furniture?.[furnishing.id] || 0)));
  const itemsCost = Object.fromEntries(
    Object.entries(furnishing.cost.items || {}).map(([id, qty]) => {
      const growth = furnishing.growth?.items?.[id] || 0;
      return [id, Math.max(0, Math.floor(qty + growth * rank))];
    })
  );
  Object.entries(furnishing.growth?.items || {}).forEach(([id, qty]) => {
    if (itemsCost[id] !== undefined) return;
    itemsCost[id] = Math.max(0, Math.floor(qty * Math.max(0, rank)));
  });
  return {
    gold: Math.floor(furnishing.cost.gold * (furnishing.growth?.gold || 1.6) ** rank),
    items: itemsCost
  };
}

export function getTrophyStatus(game, trophyId) {
  const trophy = trophyCases.find(entry => entry.id === trophyId);
  if (!trophy) {
    return { trophy: null, mounted: false, ready: false, locked: true, requirementsMet: false, hasHouse: false, hasSlot: false, lines: [], cost: { gold: 0, items: {} } };
  }
  const mounted = Boolean(game.trophies?.mounted?.[trophy.id]);
  const cost = getTrophyCost(trophy);
  const lines = trophyRequirementLines(game, trophy);
  const hasHouse = Boolean(getHouseDeed(game));
  const slotMax = getTrophySlotMax(game);
  const mountedCount = getMountedTrophyCount(game);
  const hasSlot = mounted || mountedCount < slotMax;
  const locked = game.player.level < trophy.minLevel;
  const requirementsMet = lines.every(line => line.done);
  const missing = getCostMissing(game, cost);
  return {
    ...trophy,
    trophy,
    mounted,
    cost,
    lines,
    missing,
    hasHouse,
    hasSlot,
    locked,
    requirementsMet,
    affordable: hasHouse && hasSlot && !mounted && !locked && requirementsMet && canPayHouseCost(game, cost),
    ready: hasHouse && hasSlot && !mounted && !locked && requirementsMet && canPayHouseCost(game, cost),
    percent: lines.length ? Math.round((lines.filter(line => line.done).length / lines.length) * 100) : 100
  };
}

export function getTrophySummary(game) {
  const normalized = normalizeTrophies(game.trophies);
  const scoped = { ...game, trophies: normalized };
  const rows = trophyCases.map(trophy => getTrophyStatus(scoped, trophy.id));
  const mountedCount = rows.filter(row => row.mounted).length;
  const slotMax = getTrophySlotMax(scoped);
  const bonusKeys = ["xp", "gold", "loot", "damage", "armor", "spellPower", "craftSpeed", "capacity", "hp", "manaRegen", "deathRecovery", "depotCapacity"];
  const bonuses = Object.fromEntries(bonusKeys.map(key => [key, trophyBonus(scoped, key)]).filter(([, value]) => value));
  return {
    rows,
    mountedCount,
    total: rows.length,
    slotMax,
    openSlots: Math.max(0, slotMax - mountedCount),
    readyCount: rows.filter(row => row.ready).length,
    unlockedCount: rows.filter(row => row.hasHouse && !row.locked && row.requirementsMet).length,
    spentGold: Math.max(0, Math.floor(Number(normalized.spentGold || 0))),
    bonuses
  };
}

export function getImbuementCost(game, imbuementId) {
  const imbuement = imbuements.find(entry => entry.id === imbuementId);
  if (!imbuement) return { gold: 0, items: {} };
  return {
    gold: Math.max(0, Math.floor(Number(imbuement.cost?.gold || 0))),
    items: Object.fromEntries(
      Object.entries(imbuement.cost?.items || {}).map(([id, qty]) => [id, Math.max(0, Math.floor(Number(qty || 0)))])
    )
  };
}

export function getImbuementStatus(game, imbuementId) {
  const imbuement = imbuements.find(entry => entry.id === imbuementId);
  if (!imbuement) return { imbuement: null, active: false, ready: false, locked: true, remaining: 0, percent: 0, missing: [] };
  const cost = getImbuementCost(game, imbuement.id);
  const remaining = Math.max(0, Math.ceil(Number(game.imbuements?.active?.[imbuement.id] || 0)));
  const missing = [
    ...(game.player.gold >= cost.gold ? [] : [{ id: "gold", name: "Gold", have: game.player.gold, need: cost.gold }]),
    ...Object.entries(cost.items || {})
      .map(([id, qty]) => ({ id, name: items[id]?.name || id, have: countOwnedItem(game, id), need: qty }))
      .filter(row => row.have < row.need)
  ];
  const locked = game.player.level < imbuement.minLevel;
  const active = remaining > 0;
  const ready = !locked && !active && missing.length === 0;
  return {
    ...imbuement,
    imbuement,
    cost,
    active,
    ready,
    locked,
    remaining,
    percent: active ? Math.max(0, Math.min(100, (remaining / Math.max(1, imbuement.duration)) * 100)) : 0,
    casts: Math.max(0, Math.floor(Number(game.imbuements?.casts?.[imbuement.id] || 0))),
    missing
  };
}

export function getImbuementSummary(game) {
  const rows = imbuements.map(imbuement => getImbuementStatus(game, imbuement.id));
  const activeRows = rows.filter(row => row.active);
  const bonuses = {};
  activeRows.forEach(row => {
    Object.entries(row.bonuses || {}).forEach(([key, value]) => {
      bonuses[key] = (bonuses[key] || 0) + value;
    });
  });
  return {
    rows,
    activeRows,
    activeCount: activeRows.length,
    readyCount: rows.filter(row => row.ready).length,
    total: rows.length,
    casts: Object.values(game.imbuements?.casts || {}).reduce((sum, value) => sum + Math.max(0, Math.floor(Number(value || 0))), 0),
    totalSeconds: Math.max(0, Math.floor(Number(game.imbuements?.totalSeconds || 0))),
    completed: Math.max(0, Math.floor(Number(game.imbuements?.completed || 0))),
    spentGold: Math.max(0, Math.floor(Number(game.imbuements?.spentGold || 0))),
    bonuses
  };
}

export function getMarketOrderStatus(game, orderId) {
  const order = marketOrders.find(entry => entry.id === orderId);
  if (!order) return { order: null, locked: true, fulfilled: false, ready: false, owned: 0, price: 0 };
  const owned = countOwnedItem(game, order.itemId);
  const price = getMarketOrderPrice(game, order);
  const fulfilled = Boolean(game.market?.fulfilled?.[order.id]);
  const locked = game.player.level < order.minLevel;
  const ready = !locked && !fulfilled && (order.type === "buy" ? owned >= order.qty : game.player.gold >= price);
  return {
    ...order,
    order,
    item: items[order.itemId],
    icon: items[order.iconItem || order.itemId],
    owned,
    price,
    fulfilled,
    locked,
    ready
  };
}

export function getMarketSummary(game) {
  const activeIds = normalizeMarket(game.market).activeIds;
  const rows = activeIds.map(id => getMarketOrderStatus(game, id)).filter(row => row.order);
  const buyRows = rows.filter(row => row.type === "buy");
  const sellRows = rows.filter(row => row.type === "sell");
  return {
    rows,
    buyRows,
    sellRows,
    readyCount: rows.filter(row => row.ready).length,
    fulfilledCount: rows.filter(row => row.fulfilled).length,
    remaining: Math.max(0, Math.floor(Number(game.market?.remaining || 0))),
    rotationIndex: Math.max(0, Math.floor(Number(game.market?.rotationIndex || 0))),
    deals: Math.max(0, Math.floor(Number(game.market?.deals || 0))),
    rotations: Math.max(0, Math.floor(Number(game.market?.rotations || 0))),
    goldEarned: Math.max(0, Math.floor(Number(game.market?.goldEarned || 0))),
    goldSpent: Math.max(0, Math.floor(Number(game.market?.goldSpent || 0))),
    itemsSold: Math.max(0, Math.floor(Number(game.market?.itemsSold || 0))),
    itemsBought: Math.max(0, Math.floor(Number(game.market?.itemsBought || 0))),
    total: rows.length
  };
}

export function getNoticeOrderStatus(game, noticeId) {
  const notice = noticeOrders.find(entry => entry.id === noticeId);
  if (!notice) return { notice: null, locked: true, offered: false, claimed: false, ready: false, progress: 0, target: 0, percent: 0 };
  const board = normalizeNoticeBoard(game.noticeBoard);
  const progress = getNoticeStatValue(game, notice.stat);
  const target = Math.max(1, Math.floor(Number(notice.target || 1)));
  const offered = board.activeIds.includes(notice.id);
  const claimed = Boolean(board.claimed?.[notice.id]);
  const locked = game.player.level < notice.minLevel;
  const ready = offered && !locked && !claimed && progress >= target;
  return {
    ...notice,
    notice,
    icon: items[notice.iconItem],
    offered,
    claimed,
    locked,
    ready,
    progress,
    target,
    percent: Math.min(100, (progress / target) * 100),
    progressText: `${formatNoticeStatValue(notice.stat, progress)}/${formatNoticeStatValue(notice.stat, target)}`,
    remainingText: formatNoticeStatValue(notice.stat, Math.max(0, target - progress)),
    rewardText: formatNoticeReward(notice.reward)
  };
}

export function getNoticeBoardSummary(game) {
  const board = normalizeNoticeBoard(game.noticeBoard);
  const rows = board.activeIds.map(id => getNoticeOrderStatus(game, id)).filter(row => row.notice);
  return {
    rows,
    readyCount: rows.filter(row => row.ready).length,
    claimedCount: rows.filter(row => row.claimed).length,
    lockedCount: rows.filter(row => row.locked).length,
    remaining: Math.max(0, Math.floor(Number(board.remaining || 0))),
    rotationIndex: Math.max(0, Math.floor(Number(board.rotationIndex || 0))),
    rotations: Math.max(0, Math.floor(Number(board.rotations || 0))),
    completions: Math.max(0, Math.floor(Number(board.completions || 0))),
    writs: Math.max(0, Math.floor(Number(board.writs || 0))),
    goldEarned: Math.max(0, Math.floor(Number(board.goldEarned || 0))),
    xpEarned: Math.max(0, Math.floor(Number(board.xpEarned || 0))),
    total: rows.length
  };
}

export function getBountyMissionStatus(game, missionId) {
  const mission = bountyMissions.find(entry => entry.id === missionId);
  if (!mission) return { mission: null, locked: true, offered: false, claimed: false, ready: false, progress: 0, target: 0, percent: 0 };
  const board = normalizeBountyBoard(game.bountyBoard);
  const progress = getBountyStatValue(game, mission.stat);
  const target = Math.max(1, Math.floor(Number(mission.target || 1)));
  const offered = board.activeIds.includes(mission.id);
  const claimed = Boolean(board.claimed?.[mission.id]);
  const locked = game.player.level < mission.minLevel;
  const ready = offered && !locked && !claimed && progress >= target;
  return {
    ...mission,
    mission,
    offered,
    claimed,
    locked,
    ready,
    progress,
    target,
    percent: Math.min(100, (progress / target) * 100),
    progressText: `${formatBountyStatValue(mission.stat, progress)}/${formatBountyStatValue(mission.stat, target)}`,
    remainingText: formatBountyStatValue(mission.stat, Math.max(0, target - progress)),
    rewardText: formatBountyReward(mission.reward)
  };
}

export function getBountyBoardSummary(game) {
  const board = normalizeBountyBoard(game.bountyBoard);
  const rows = board.activeIds.map(id => getBountyMissionStatus(game, id)).filter(row => row.mission);
  const perks = bountyPerks.map(perk => {
    const rank = getBountyPerkRank({ ...game, bountyBoard: board }, perk.id);
    const cost = getBountyPerkCost({ ...game, bountyBoard: board }, perk.id);
    const locked = game.player.level < perk.minLevel;
    const maxed = rank >= perk.max;
    return {
      ...perk,
      rank,
      cost,
      costText: `${formatNumber(cost)} medals`,
      locked,
      maxed,
      canBuy: !locked && !maxed && board.medals >= cost,
      missing: Math.max(0, cost - board.medals),
      bonusText: formatBountyBonus(perk.bonus, rank * (perk.value || 0)),
      nextBonusText: formatBountyBonus(perk.bonus, Math.min(perk.max, rank + 1) * (perk.value || 0)),
      percent: Math.min(100, (rank / Math.max(1, perk.max)) * 100)
    };
  });
  const totalRanks = perks.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = perks.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    perks,
    readyCount: rows.filter(row => row.ready).length,
    claimedCount: rows.filter(row => row.claimed).length,
    lockedCount: rows.filter(row => row.locked).length,
    perkReadyCount: perks.filter(row => row.canBuy).length,
    medals: Math.max(0, Math.floor(Number(board.medals || 0))),
    totalMedals: Math.max(0, Math.floor(Number(board.totalMedals || 0))),
    spentMedals: Math.max(0, Math.floor(Number(board.spentMedals || 0))),
    remaining: Math.max(0, Math.floor(Number(board.remaining || 0))),
    rotationIndex: Math.max(0, Math.floor(Number(board.rotationIndex || 0))),
    rotations: Math.max(0, Math.floor(Number(board.rotations || 0))),
    completions: Math.max(0, Math.floor(Number(board.completions || 0))),
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    featured: rows.find(row => row.ready) || rows.find(row => !row.claimed && !row.locked) || rows[0] || null,
    nextPerk: perks.find(row => row.canBuy) || perks.find(row => !row.maxed && !row.locked) || perks[0] || null,
    lastClaim: board.lastClaim,
    lastPurchase: board.lastPurchase,
    history: Array.isArray(board.history) ? board.history : [],
    total: rows.length
  };
}

export function getSeasonSummary(game) {
  const season = normalizeSeason(game.season);
  const points = getSeasonPoints(game);
  const rows = seasonTrack.map(tier => ({
    ...tier,
    icon: items[tier.iconItem],
    claimed: Boolean(season.claimed?.[tier.id]),
    ready: points >= tier.points && !season.claimed?.[tier.id],
    percent: Math.min(100, (points / Math.max(1, tier.points)) * 100),
    rewardText: formatSeasonReward(tier.reward)
  }));
  const nextTier = rows.find(row => !row.claimed);
  return {
    rows,
    points,
    nextTier,
    readyCount: rows.filter(row => row.ready).length,
    claimedCount: rows.filter(row => row.claimed).length,
    total: rows.length,
    xpEarned: Math.max(0, Math.floor(Number(season.xpEarned || 0))),
    goldEarned: Math.max(0, Math.floor(Number(season.goldEarned || 0))),
    percent: nextTier ? Math.min(100, (points / Math.max(1, nextTier.points)) * 100) : 100
  };
}

export function getMilestoneBoardSummary(game) {
  const board = normalizeMilestoneBoard(game.milestoneBoard);
  const rows = milestoneMissions.map(milestone => {
    const progress = getMilestoneProgress(game, milestone.stat);
    const claimed = Boolean(board.claimed?.[milestone.id]);
    const ready = progress >= milestone.target && !claimed;
    return {
      ...milestone,
      progress,
      claimed,
      ready,
      remaining: Math.max(0, milestone.target - progress),
      percent: Math.min(100, (progress / Math.max(1, milestone.target)) * 100),
      rewardText: formatMilestoneReward(milestone.reward)
    };
  });
  const nextRow = rows.find(row => !row.claimed) || null;
  return {
    rows,
    nextRow,
    readyCount: rows.filter(row => row.ready).length,
    claimedCount: rows.filter(row => row.claimed).length,
    total: rows.length,
    xpEarned: Math.max(0, Math.floor(Number(board.xpEarned || 0))),
    goldEarned: Math.max(0, Math.floor(Number(board.goldEarned || 0))),
    momentumEarned: Math.max(0, Math.floor(Number(board.momentumEarned || 0))),
    sparksEarned: Math.max(0, Math.floor(Number(board.sparksEarned || 0))),
    percent: Math.min(100, (rows.filter(row => row.claimed).length / Math.max(1, rows.length)) * 100),
    lastClaim: board.lastClaim,
    history: Array.isArray(board.history) ? board.history : []
  };
}

export function getLoadoutStudioSummary(game) {
  const studio = normalizeLoadoutStudio(game.loadoutStudio);
  const rows = loadoutPresets.map(loadout => {
    const locked = game.player.level < loadout.minLevel;
    const active = studio.activeId === loadout.id && !locked;
    return {
      ...loadout,
      locked,
      active,
      canEquip: !locked && !active,
      bonusText: formatLoadoutBonuses(loadout.bonuses),
      modeLabel: attackModes[loadout.attackMode]?.label || loadout.attackMode
    };
  });
  const activeRow = rows.find(row => row.active) || rows.find(row => !row.locked) || rows[0] || null;
  return {
    rows,
    activeRow,
    readyCount: rows.filter(row => row.canEquip).length,
    lockedCount: rows.filter(row => row.locked).length,
    unlockedCount: rows.filter(row => !row.locked).length,
    swaps: Math.max(0, Math.floor(Number(studio.swaps || 0))),
    lastSwap: studio.lastSwap,
    history: Array.isArray(studio.history) ? studio.history : []
  };
}

export function getSkillFocusSummary(game) {
  const studio = normalizeSkillFocusStudio(game.skillFocusStudio);
  const rows = skillFocuses.map(focus => {
    const locked = game.player.level < focus.minLevel;
    const active = studio.activeId === focus.id && !locked;
    return {
      ...focus,
      locked,
      active,
      canEquip: !locked && !active,
      skillLabel: formatFocusSkill(focus.skill, game),
      bonusText: formatFocusBonus(focus),
      xpText: `${Math.round((focus.skillXp || 0) * 100)}% skill XP`,
      trainingText: `${Math.round((focus.trainingSpeed || 0) * 100)}% faster drills`
    };
  });
  const activeRow = rows.find(row => row.active) || rows.find(row => !row.locked) || rows[0] || null;
  return {
    rows,
    activeRow,
    readyCount: rows.filter(row => row.canEquip).length,
    lockedCount: rows.filter(row => row.locked).length,
    unlockedCount: rows.filter(row => !row.locked).length,
    swaps: Math.max(0, Math.floor(Number(studio.swaps || 0))),
    trainedXp: Math.max(0, Math.floor(Number(studio.trainedXp || 0))),
    lastSwap: studio.lastSwap,
    history: Array.isArray(studio.history) ? studio.history : []
  };
}

export function getCampfireWorkshopSummary(game) {
  const workshop = normalizeCampfireWorkshop(game.campfireWorkshop);
  const rows = campfireNodes.map(node => {
    const rank = Math.max(0, Math.min(node.max, Math.floor(Number(workshop.nodes?.[node.id] || 0))));
    const cost = getCampfireNodeCost({ ...game, campfireWorkshop: workshop }, node.id);
    const locked = game.player.level < node.minLevel;
    const maxed = rank >= node.max;
    const canBuy = !locked && !maxed && workshop.embers >= cost;
    return {
      ...node,
      rank,
      cost,
      costText: `${formatNumber(cost)} embers`,
      locked,
      maxed,
      canBuy,
      missing: Math.max(0, cost - workshop.embers),
      bonusText: formatCampfireBonus(node.bonus, rank * (node.value || 0)),
      nextBonusText: formatCampfireBonus(node.bonus, Math.min(node.max, rank + 1) * (node.value || 0)),
      percent: Math.min(100, (rank / Math.max(1, node.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    embers: Math.floor(Math.max(0, Number(workshop.embers || 0))),
    totalEmbers: Math.floor(Math.max(0, Number(workshop.totalEmbers || 0))),
    spentEmbers: Math.floor(Math.max(0, Number(workshop.spentEmbers || 0))),
    restSeconds: Math.max(0, Math.floor(Number(workshop.restSeconds || 0))),
    readyCount: rows.filter(row => row.canBuy).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    lastPurchase: workshop.lastPurchase,
    history: Array.isArray(workshop.history) ? workshop.history : []
  };
}

export function getPrismLabSummary(game) {
  const lab = normalizePrismLab(game.prismLab);
  const rows = prismNodes.map(node => {
    const rank = getPrismNodeRank({ ...game, prismLab: lab }, node.id);
    const cost = getPrismNodeCost({ ...game, prismLab: lab }, node.id);
    const locked = game.player.level < node.minLevel;
    const maxed = rank >= node.max;
    return {
      ...node,
      rank,
      cost,
      costText: `${formatNumber(cost)} shards`,
      locked,
      maxed,
      canBuy: !locked && !maxed && lab.shards >= cost,
      missing: Math.max(0, cost - lab.shards),
      bonusText: formatPrismBonus(node.bonus, rank * (node.value || 0)),
      nextBonusText: formatPrismBonus(node.bonus, Math.min(node.max, rank + 1) * (node.value || 0)),
      percent: Math.min(100, (rank / Math.max(1, node.max)) * 100)
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    shards: Math.floor(Math.max(0, Number(lab.shards || 0))),
    totalShards: Math.floor(Math.max(0, Number(lab.totalShards || 0))),
    spentShards: Math.floor(Math.max(0, Number(lab.spentShards || 0))),
    readyCount: rows.filter(row => row.canBuy).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    featured: rows.find(row => row.canBuy) || rows.find(row => row.rank > 0 && !row.maxed) || rows[0] || null,
    lastPurchase: lab.lastPurchase,
    history: Array.isArray(lab.history) ? lab.history : []
  };
}

export function getDailyRewardSummary(game, now = new Date()) {
  const daily = normalizeDailyRewards(game.dailyRewards);
  const todayKey = getLocalDayKey(now);
  const yesterdayKey = getLocalDayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
  const claimedToday = daily.lastClaimDay === todayKey;
  const nextStreak = claimedToday
    ? Math.max(0, daily.streak)
    : daily.lastClaimDay === yesterdayKey
      ? Math.max(0, daily.streak) + 1
      : 1;
  const activeStreak = claimedToday ? Math.max(0, daily.streak) : nextStreak;
  const rewardIndex = Math.max(0, (activeStreak || 1) - 1) % dailyRewardTrack.length;
  const current = dailyRewardTrack[rewardIndex] || null;
  const rows = dailyRewardTrack.map((reward, index) => {
    const cycleDay = index + 1;
    const claimedInCycle = claimedToday
      ? cycleDay <= (((Math.max(1, daily.streak) - 1) % dailyRewardTrack.length) + 1)
      : cycleDay < (((Math.max(1, nextStreak) - 1) % dailyRewardTrack.length) + 1);
    return {
      ...reward,
      icon: items[reward.iconItem],
      cycleDay,
      current: current?.id === reward.id,
      claimedInCycle,
      rewardText: formatSeasonReward(reward.reward)
    };
  });
  return {
    rows,
    current,
    todayKey,
    canClaim: !claimedToday,
    claimedToday,
    streak: Math.max(0, daily.streak),
    nextStreak,
    totalClaims: Math.max(0, Math.floor(Number(daily.totalClaims || 0))),
    xpEarned: Math.max(0, Math.floor(Number(daily.xpEarned || 0))),
    goldEarned: Math.max(0, Math.floor(Number(daily.goldEarned || 0))),
    rewardText: current ? formatSeasonReward(current.reward) : ""
  };
}

export function getBoostLabSummary(game) {
  const boosts = normalizeBoosts(game.boosts);
  const writs = Math.max(0, Math.floor(Number(game.noticeBoard?.writs || 0)));
  const rows = boostLab.map(boost => {
    const remaining = Math.max(0, Math.floor(Number(boosts.active?.[boost.id] || 0)));
    const cost = boost.cost || {};
    const goldCost = Math.max(0, Math.floor(Number(cost.gold || 0)));
    const writCost = Math.max(0, Math.floor(Number(cost.writs || 0)));
    const canStart = remaining <= 0 && game.player.gold >= goldCost && writs >= writCost;
    const missing = [];
    if (game.player.gold < goldCost) missing.push({ id: "gold", name: "Gold", have: game.player.gold, need: goldCost });
    if (writs < writCost) missing.push({ id: "writs", name: "Writs", have: writs, need: writCost });
    return {
      ...boost,
      icon: items[boost.iconItem],
      active: remaining > 0,
      activeRemaining: remaining,
      remaining,
      ready: canStart,
      canStart,
      missing,
      casts: Math.max(0, Math.floor(Number(boosts.casts?.[boost.id] || 0))),
      percent: remaining > 0 ? Math.max(0, Math.min(100, (remaining / Math.max(1, boost.duration || 1)) * 100)) : 0,
      costText: formatBoostCost(boost.cost),
      effectText: boost.effect || formatBoostBonus(boost)
    };
  });
  const activeRows = rows.filter(row => row.active);
  const nextReady = rows.find(row => row.canStart) || rows.find(row => !row.active);
  return {
    rows,
    activeRows,
    nextReady,
    activeCount: activeRows.length,
    readyCount: rows.filter(row => row.canStart).length,
    total: rows.length,
    casts: Object.values(boosts.casts || {}).reduce((sum, value) => sum + Math.max(0, Math.floor(Number(value || 0))), 0),
    spentGold: Math.max(0, Math.floor(Number(boosts.spentGold || 0))),
    spentWrits: Math.max(0, Math.floor(Number(boosts.spentWrits || 0))),
    writs
  };
}

export function getCatalystSummary(game) {
  const catalysts = normalizeCatalysts(game.catalysts);
  const rows = catalystNodes.map(node => {
    const rank = Math.max(0, Math.min(node.max, Math.floor(Number(catalysts.nodes?.[node.id] || 0))));
    const cost = getCatalystCost(game, node.id);
    const locked = game.player.level < node.minLevel;
    const maxed = rank >= node.max;
    const canBuy = !locked && !maxed && canPayItemCost(game, cost);
    const missing = maxed ? [] : getCostMissing(game, cost);
    const value = catalystNodeValue(node, rank);
    return {
      ...node,
      icon: items[node.iconItem],
      rank,
      cost,
      costText: formatCatalystCost(cost),
      locked,
      maxed,
      canBuy,
      missing,
      value,
      percent: Math.min(100, (rank / Math.max(1, node.max)) * 100),
      nextValue: maxed ? value : catalystNodeValue(node, rank + 1),
      effectText: node.effect
    };
  });
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  return {
    rows,
    readyCount: rows.filter(row => row.canBuy).length,
    maxedCount: rows.filter(row => row.maxed).length,
    lockedCount: rows.filter(row => row.locked).length,
    totalRanks,
    maxRanks,
    percent: Math.min(100, (totalRanks / Math.max(1, maxRanks)) * 100),
    spentGold: Math.max(0, Math.floor(Number(catalysts.spentGold || 0))),
    spentItems: catalysts.spentItems || {},
    strongest: rows.slice().sort((a, b) => b.rank - a.rank)[0] || null
  };
}

export function getFortuneWheelSummary(game) {
  const wheel = normalizeFortuneWheel(game.fortuneWheel);
  const totalWeight = fortuneWheelSegments.reduce((sum, segment) => sum + Math.max(0, Number(segment.weight || 0)), 0);
  const rows = fortuneWheelSegments.map((segment, index) => ({
    ...segment,
    index,
    icon: items[segment.iconItem],
    tier: getFortuneTier(segment),
    rewardText: formatFortuneReward(segment.reward),
    chance: totalWeight > 0 ? (segment.weight / totalWeight) * 100 : 0
  }));
  const lastSegment = rows.find(row => row.id === wheel.lastReward?.id) || null;
  return {
    rows,
    ready: Math.max(0, Number(wheel.cooldown || 0)) <= 0,
    cooldown: Math.max(0, Math.floor(Number(wheel.cooldown || 0))),
    spins: Math.max(0, Math.floor(Number(wheel.spins || 0))),
    streak: Math.max(0, Math.floor(Number(wheel.streak || 0))),
    bestTier: Math.max(0, Math.floor(Number(wheel.bestTier || 0))),
    lastReward: wheel.lastReward,
    lastSegment,
    history: Array.isArray(wheel.history) ? wheel.history : [],
    totalWeight
  };
}

export function getPreyCardStatus(game, cardId) {
  const card = preyCards.find(entry => entry.id === cardId);
  if (!card) return { card: null, locked: true, active: false, ready: false, cost: 0, remaining: 0, percent: 0 };
  const activeSlot = (game.prey?.active || []).find(slot => slot.cardId === card.id && slot.remaining > 0);
  const cost = getPreyCost(game, card);
  const locked = game.player.level < card.minLevel;
  const active = Boolean(activeSlot);
  const offered = Boolean(game.prey?.offerIds?.includes(card.id));
  const ready = offered && !locked && !active && game.player.gold >= cost && getOpenPreySlots(game) > 0;
  return {
    ...card,
    card,
    cost,
    locked,
    active,
    offered,
    ready,
    remaining: Math.max(0, Math.ceil(Number(activeSlot?.remaining || 0))),
    percent: active ? Math.max(0, Math.min(100, (Number(activeSlot.remaining || 0) / Math.max(1, card.duration)) * 100)) : 0,
    monsters: card.monsterIds.map(id => ({ id, ...(monsters[id] || { name: id, icon: "" }) }))
  };
}

export function getPreySummary(game) {
  const normalized = normalizePrey(game.prey);
  const offers = normalized.offerIds.map(id => getPreyCardStatus(game, id)).filter(row => row.card);
  const activeRows = normalized.active
    .map((slot, index) => {
      const card = preyCards.find(entry => entry.id === slot.cardId);
      return {
        index,
        slot,
        card,
        status: card ? getPreyCardStatus(game, card.id) : null
      };
    })
    .filter(row => row.card && row.slot.remaining > 0);
  return {
    offers,
    activeRows,
    activeCount: activeRows.length,
    openSlots: PREY_SLOT_COUNT - activeRows.length,
    slotCount: PREY_SLOT_COUNT,
    readyCount: offers.filter(row => row.ready).length,
    remaining: Math.max(0, Math.floor(Number(game.prey?.remaining || 0))),
    rotationIndex: Math.max(0, Math.floor(Number(game.prey?.rotationIndex || 0))),
    activations: Math.max(0, Math.floor(Number(game.prey?.activations || 0))),
    rotations: Math.max(0, Math.floor(Number(game.prey?.rotations || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(game.prey?.totalSeconds || 0))),
    completed: Math.max(0, Math.floor(Number(game.prey?.completed || 0))),
    spentGold: Math.max(0, Math.floor(Number(game.prey?.spentGold || 0))),
    totalCards: preyCards.length
  };
}

export function getOutfitCost(game, outfitId) {
  const outfit = outfitSets.find(entry => entry.id === outfitId);
  if (!outfit) return 0;
  const rank = Math.max(0, Math.floor(Number(game.outfits?.owned?.[outfit.id]?.rank || 0)));
  const tailorDiscount = Math.min(0.14, upgradeLevel(game, "merchant_stall") * 0.018);
  return Math.max(1, Math.floor(outfit.baseCost * outfit.costScale ** rank * (1 - tailorDiscount)));
}

export function getOutfitStatus(game, outfitId) {
  const outfit = outfitSets.find(entry => entry.id === outfitId);
  if (!outfit) return { outfit: null, owned: false, rank: 0, max: 0, cost: 0, locked: true, ready: false, equipped: false, percent: 0 };
  const rank = Math.max(0, Math.min(outfit.max, Math.floor(Number(game.outfits?.owned?.[outfit.id]?.rank || 0))));
  const locked = game.player.level < outfit.minLevel;
  const cost = getOutfitCost(game, outfit.id);
  return {
    ...outfit,
    outfit,
    owned: rank > 0,
    rank,
    max: outfit.max,
    cost,
    locked,
    ready: !locked && rank < outfit.max && game.player.gold >= cost,
    equipped: game.outfits?.equippedId === outfit.id,
    percent: Math.max(0, Math.min(100, (rank / Math.max(1, outfit.max)) * 100))
  };
}

export function getOutfitSummary(game) {
  const normalized = normalizeOutfits(game.outfits);
  const rows = outfitSets.map(outfit => getOutfitStatus({ ...game, outfits: normalized }, outfit.id));
  const equipped = rows.find(row => row.equipped) || rows.find(row => row.owned) || rows[0] || null;
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  const bonusKeys = ["xp", "gold", "loot", "damage", "armor", "spellPower", "attackSpeed", "craftSpeed", "capacity", "hp", "mana"];
  const bonuses = Object.fromEntries(bonusKeys.map(key => [key, outfitBonus({ ...game, outfits: normalized }, key)]).filter(([, value]) => value));
  return {
    rows,
    equipped,
    ownedCount: rows.filter(row => row.owned).length,
    total: rows.length,
    totalRanks,
    maxRanks,
    readyCount: rows.filter(row => row.ready).length,
    spentGold: Math.max(0, Math.floor(Number(normalized.spentGold || 0))),
    changes: Math.max(0, Math.floor(Number(normalized.changes || 0))),
    bonuses
  };
}

export function getExpeditionStatus(game, routeId) {
  const route = expeditionRoutes.find(entry => entry.id === routeId);
  if (!route) return { route: null, locked: true, ready: false, active: false, completions: 0, rank: 0, percent: 0, cost: 0 };
  const completions = Math.max(0, Math.floor(Number(game.expeditions?.completions?.[route.id] || 0)));
  const active = game.expeditions?.activeId === route.id;
  const remaining = active ? Math.max(0, Math.ceil(Number(game.expeditions?.remaining || 0))) : 0;
  const cost = getExpeditionCost(game, route);
  const locked = game.player.level < route.minLevel;
  return {
    ...route,
    route,
    completions,
    rank: Math.min(route.max, completions),
    active,
    remaining,
    duration: getExpeditionDuration(game, route),
    percent: active ? Math.max(0, Math.min(100, ((getExpeditionDuration(game, route) - remaining) / Math.max(1, getExpeditionDuration(game, route))) * 100)) : Math.max(0, Math.min(100, (Math.min(route.max, completions) / Math.max(1, route.max)) * 100)),
    cost,
    locked,
    ready: !locked && !game.expeditions?.activeId && game.player.gold >= cost
  };
}

export function getExpeditionSummary(game) {
  const normalized = normalizeExpeditions(game.expeditions);
  const scoped = { ...game, expeditions: normalized };
  const rows = expeditionRoutes.map(route => getExpeditionStatus(scoped, route.id));
  const active = rows.find(row => row.active) || null;
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  const bonusKeys = ["xp", "gold", "loot", "damage", "armor", "spellPower", "attackSpeed", "craftSpeed", "capacity"];
  const bonuses = Object.fromEntries(bonusKeys.map(key => [key, expeditionBonus(scoped, key)]).filter(([, value]) => value));
  return {
    rows,
    active,
    activeId: normalized.activeId,
    remaining: Math.max(0, Math.ceil(Number(normalized.remaining || 0))),
    readyCount: rows.filter(row => row.ready).length,
    unlockedCount: rows.filter(row => !row.locked).length,
    total: rows.length,
    totalRanks,
    maxRanks,
    totalRuns: Math.max(0, Math.floor(Number(normalized.totalRuns || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(normalized.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(normalized.spentGold || 0))),
    earnedGold: Math.max(0, Math.floor(Number(normalized.earnedGold || 0))),
    bonuses
  };
}

export function getMountCost(game, mountId) {
  const mount = mountStable.find(entry => entry.id === mountId);
  if (!mount) return 0;
  const rank = Math.max(0, Math.floor(Number(game.mounts?.owned?.[mount.id]?.rank || 0)));
  const stableDiscount = Math.min(0.16, upgradeLevel(game, "scout_maps") * 0.018 + upgradeLevel(game, "merchant_stall") * 0.012);
  return Math.max(1, Math.floor(mount.baseCost * mount.costScale ** rank * (1 - stableDiscount)));
}

export function getMountStatus(game, mountId) {
  const mount = mountStable.find(entry => entry.id === mountId);
  if (!mount) return { mount: null, owned: false, rank: 0, max: 0, cost: 0, locked: true, ready: false, equipped: false, percent: 0 };
  const rank = Math.max(0, Math.min(mount.max, Math.floor(Number(game.mounts?.owned?.[mount.id]?.rank || 0))));
  const cost = getMountCost(game, mount.id);
  const locked = game.player.level < mount.minLevel;
  return {
    ...mount,
    mount,
    owned: rank > 0,
    rank,
    max: mount.max,
    cost,
    locked,
    ready: !locked && rank < mount.max && game.player.gold >= cost,
    equipped: game.mounts?.equippedId === mount.id,
    percent: Math.max(0, Math.min(100, (rank / Math.max(1, mount.max)) * 100))
  };
}

export function getMountSummary(game) {
  const normalized = normalizeMounts(game.mounts);
  const scoped = { ...game, mounts: normalized };
  const rows = mountStable.map(mount => getMountStatus(scoped, mount.id));
  const equipped = rows.find(row => row.equipped) || rows.find(row => row.owned) || rows[0] || null;
  const totalRanks = rows.reduce((sum, row) => sum + row.rank, 0);
  const maxRanks = rows.reduce((sum, row) => sum + row.max, 0);
  const bonusKeys = ["xp", "gold", "loot", "damage", "armor", "spellPower", "attackSpeed", "craftSpeed", "capacity", "hp", "routeSpeed"];
  const bonuses = Object.fromEntries(bonusKeys.map(key => [key, mountBonus(scoped, key)]).filter(([, value]) => value));
  return {
    rows,
    equipped,
    ownedCount: rows.filter(row => row.owned).length,
    total: rows.length,
    totalRanks,
    maxRanks,
    readyCount: rows.filter(row => row.ready).length,
    spentGold: Math.max(0, Math.floor(Number(normalized.spentGold || 0))),
    swaps: Math.max(0, Math.floor(Number(normalized.swaps || 0))),
    bonuses
  };
}

export function getActivePrayer(game) {
  return prayers.find(prayer => prayer.id === game.prayer?.activeId) || null;
}

export function getCompanionCost(game, companionId) {
  const companion = companions.find(entry => entry.id === companionId);
  if (!companion) return 0;
  const level = game.companions?.owned?.[companionId]?.level || 0;
  return Math.floor(companion.cost * 1.85 ** level);
}

export function getHirelingCost(game, hirelingId) {
  const hireling = hirelingContracts.find(entry => entry.id === hirelingId);
  if (!hireling) return { gold: 0, items: {} };
  const level = Math.max(0, Math.floor(Number(game.hirelings?.workers?.[hirelingId] || 0)));
  const itemsCost = {};
  Object.entries(hireling.cost.items || {}).forEach(([itemId, qty]) => {
    itemsCost[itemId] = Math.max(0, Math.floor(qty + (hireling.growth?.items?.[itemId] || 0) * level));
  });
  Object.entries(hireling.growth?.items || {}).forEach(([itemId, qty]) => {
    if (itemsCost[itemId] === undefined) itemsCost[itemId] = Math.max(0, Math.floor(qty * level));
  });
  return {
    gold: Math.floor((hireling.cost.gold || 0) * (hireling.growth?.gold || 1.6) ** level),
    items: itemsCost
  };
}

export function getHirelingSummary(game) {
  const normalized = normalizeHirelings(game.hirelings);
  const scoped = { ...game, hirelings: normalized };
  const rows = hirelingContracts.map(hireling => {
    const level = Math.max(0, Math.floor(Number(normalized.workers[hireling.id] || 0)));
    const remaining = Math.max(0, Math.floor(Number(normalized.remaining[hireling.id] || 0)));
    const duration = getHirelingDuration(scoped, hireling, level || 1);
    const cost = getHirelingCost(scoped, hireling.id);
    const locked = scoped.player.level < hireling.minLevel;
    const maxed = level >= hireling.max;
    return {
      ...hireling,
      hireling,
      level,
      owned: level > 0,
      maxed,
      locked,
      cost,
      canUpgrade: !locked && !maxed && canPayItemCost(scoped, cost),
      remaining: level ? remaining || duration : 0,
      duration,
      percent: level ? Math.max(0, Math.min(100, ((duration - (remaining || duration)) / Math.max(1, duration)) * 100)) : 0,
      rewardText: describeHirelingRewards(hireling)
    };
  });
  const totalLevels = rows.reduce((sum, row) => sum + row.level, 0);
  const ownedCount = rows.filter(row => row.owned).length;
  const activeRows = rows.filter(row => row.owned);
  const nextReady = activeRows.reduce((best, row) => (!best || row.remaining < best.remaining ? row : best), null);
  return {
    rows,
    ownedCount,
    total: rows.length,
    totalLevels,
    maxLevels: rows.reduce((sum, row) => sum + row.max, 0),
    readyCount: rows.filter(row => row.canUpgrade).length,
    nextReady,
    parcels: Math.max(0, Math.floor(Number(normalized.parcels || 0))),
    itemsDelivered: Math.max(0, Math.floor(Number(normalized.itemsDelivered || 0))),
    goldDelivered: Math.max(0, Math.floor(Number(normalized.goldDelivered || 0))),
    spentGold: Math.max(0, Math.floor(Number(normalized.spentGold || 0)))
  };
}

export function getEnhancementCost(game, slot) {
  const level = game.enhancements?.[slot] || 0;
  return {
    gold: Math.floor(80 * 1.72 ** level),
    iron: Math.max(2, 3 + level * 2),
    essence: level >= 5 ? 1 + Math.floor((level - 5) / 2) : 0,
    dust: level >= 2 ? 5 + level * 4 : 0,
    cores: level >= 6 ? 1 + Math.floor((level - 6) / 2) : 0
  };
}

export function getWorldEvent(game) {
  return worldEvents.find(event => event.id === game.world?.eventId) || worldEvents[0];
}

export function getDungeonStatus(game, dungeonId) {
  const dungeon = dungeons.find(entry => entry.id === dungeonId);
  if (!dungeon) return { dungeon: null, locked: true, active: false, waveText: "" };
  return {
    dungeon,
    locked: game.player.level < dungeon.minLevel,
    active: game.dungeons.activeId === dungeon.id,
    completions: game.dungeons.completions[dungeon.id] || 0,
    waveText: game.dungeons.activeId === dungeon.id ? `${game.dungeons.wave + 1}/${dungeon.waves.length}` : `${dungeon.waves.length} waves`
  };
}

export function getAchievementStatus(game, achievementId) {
  const achievement = achievements.find(entry => entry.id === achievementId);
  if (!achievement) return { achievement: null, complete: false, lines: [], percent: 0 };
  const lines = questRequirementLines(game, achievement);
  const complete = lines.every(line => line.done);
  return {
    achievement,
    complete,
    lines,
    percent: lines.length ? Math.round((lines.filter(line => line.done).length / lines.length) * 100) : 0
  };
}

export function getRenownSummary(game) {
  const summary = achievements.reduce(
    (acc, achievement) => {
      const status = getAchievementStatus(game, achievement.id);
      if (!status.complete) return acc;
      acc.completed += 1;
      acc.renown += achievement.renown || 0;
      if (achievement.bonus) {
        acc.bonuses[achievement.bonus] = (acc.bonuses[achievement.bonus] || 0) + (achievement.value || 0);
      }
      return acc;
    },
    { completed: 0, total: achievements.length, renown: 0, bonuses: {} }
  );
  summary.rank = getRenownRank(summary.renown);
  return summary;
}

export function getVocationSummary(game) {
  const vocation = vocations.find(entry => entry.id === game.vocation?.id) || null;
  const rank = Math.max(0, Math.min(VOCATION_MAX_RANK, Number(game.vocation?.rank || 0)));
  const marks = Math.max(0, Number(game.vocation?.marks || 0));
  const promoted = Boolean(vocation && game.vocation?.promoted);
  const displayName = vocation ? (promoted ? vocation.promotedName : vocation.name) : "No Vocation";
  const bonuses = vocation ? getVocationBonusRows(game, vocation) : [];

  return {
    vocation,
    displayName,
    rank,
    marks,
    promoted,
    maxRank: VOCATION_MAX_RANK,
    bonuses,
    rankCost: vocation ? getVocationRankCost(game) : null,
    promotionCost: vocation ? getVocationPromotionCost(game) : null
  };
}

export function getVocationRankCost(game) {
  const rank = Math.max(1, Number(game.vocation?.rank || 1));
  return {
    gold: Math.floor(220 * rank ** 2.12),
    marks: 10 + rank * 6
  };
}

export function getVocationPromotionCost(game) {
  const vocation = vocations.find(entry => entry.id === game.vocation?.id);
  return {
    gold: vocation?.promotionCost || 0,
    marks: vocation?.promotionMarks || 0
  };
}

export function canClaimQuest(game, questId) {
  const status = getQuestStatus(game, questId);
  return Boolean(status.quest && status.complete && !status.claimed);
}

export function hasRelic(game, relicId) {
  return Boolean(game.relics?.unlocked?.[relicId]);
}

export function canCraftRecipe(game, recipeId) {
  const recipe = craftingRecipes.find(entry => entry.id === recipeId);
  if (!recipe) return false;
  if ((game.skills[recipe.skill]?.level || 0) < recipe.level) return false;
  if (game.player.gold < getRecipeCost(game, recipe)) return false;
  return recipe.inputs.every(([id, qty]) => countOwnedItem(game, id) >= qty);
}

export function canCastSpell(game, spellId) {
  const spell = spells.find(entry => entry.id === spellId);
  if (!spell) return false;
  if (game.player.level < spell.minLevel) return false;
  if (game.cooldowns.spell > 0) return false;
  if (game.player.mana < spellManaCost(game, spell)) return false;
  if (spell.type === "damage" && !game.enemy) return false;
  return true;
}

export function canCastRune(game, runeId) {
  const rune = runes.find(entry => entry.id === runeId);
  if (!rune) return false;
  if (game.player.level < rune.minLevel) return false;
  if ((game.cooldowns.rune || 0) > 0) return false;
  if (countRuneCharges(game, rune.itemId) <= 0) return false;
  if (game.player.mana < runeManaCost(game, rune)) return false;
  if ((rune.type === "damage" || rune.type === "snare") && !game.enemy) return false;
  return true;
}

export function getRuneStatus(game, runeId) {
  const rune = runes.find(entry => entry.id === runeId);
  if (!rune) return { rune: null, count: 0, pouchCount: 0, inventoryCount: 0, mana: 0, cooldown: 0, ready: false, locked: true };
  const pouchCount = countRunePouch(game, rune.itemId);
  const inventoryCount = countInventory(game, rune.itemId);
  return {
    rune,
    count: pouchCount + inventoryCount,
    pouchCount,
    inventoryCount,
    mana: runeManaCost(game, rune),
    cooldown: getRuneCooldown(game, rune),
    ready: canCastRune(game, runeId),
    locked: game.player.level < rune.minLevel
  };
}

export function getRunePouchCapacity(game) {
  const level = Math.max(0, Math.min(5, Math.floor(Number(game.runePouch?.level || 0))));
  return 40 + level * 35 + upgradeLevel(game, "rune_table") * 8 + masteryRank(game, "rune_lore") * 4;
}

export function getRunePouchUsed(game) {
  return Object.entries(game.runePouch?.runes || {}).reduce((sum, [itemId, qty]) => {
    if (!items[itemId]?.rune) return sum;
    return sum + Math.max(0, Math.floor(Number(qty) || 0));
  }, 0);
}

export function getRunePouchUpgradeCost(game) {
  const level = Math.max(0, Math.min(5, Math.floor(Number(game.runePouch?.level || 0))));
  const rawItems = {
    blank_rune: 6 + level * 4,
    crystal_shard: level >= 1 ? level : 0,
    warlock_rune: level >= 3 ? level - 2 : 0
  };
  return {
    gold: Math.floor(420 * 2.05 ** level),
    items: Object.fromEntries(Object.entries(rawItems).filter(([, qty]) => qty > 0))
  };
}

export function getRunePouchSummary(game) {
  const level = Math.max(0, Math.min(5, Math.floor(Number(game.runePouch?.level || 0))));
  const capacity = getRunePouchCapacity(game);
  const used = getRunePouchUsed(game);
  const upgradeCost = getRunePouchUpgradeCost(game);
  const rows = runes.map(rune => {
    const item = items[rune.itemId];
    const status = getRuneStatus(game, rune.id);
    const depotCount = countStoredItem(game, rune.itemId);
    return {
      id: rune.id,
      itemId: rune.itemId,
      rune,
      item,
      rarity: itemRarity(rune.itemId),
      status,
      pouchCount: status.pouchCount,
      inventoryCount: status.inventoryCount,
      depotCount,
      totalCount: status.count + depotCount
    };
  });
  return {
    level,
    maxLevel: 5,
    capacity,
    used,
    openSlots: Math.max(0, capacity - used),
    loaded: Math.max(0, Math.floor(Number(game.runePouch?.loaded || 0))),
    withdrawn: Math.max(0, Math.floor(Number(game.runePouch?.withdrawn || 0))),
    casts: Math.max(0, Math.floor(Number(game.runePouch?.casts || 0))),
    rows,
    upgradeCost,
    canUpgrade: level < 5 && canPayHouseCost(game, upgradeCost),
    missing: level < 5 ? getCostMissing(game, upgradeCost) : []
  };
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

export function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const sec = seconds % 60;
  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m ${sec}s`;
  return `${sec}s`;
}

function mutateGame(game, mutator) {
  const next = cloneGame(game);
  mutator(next);
  clampVitals(next);
  return next;
}

function processCombatSecond(game, muteLog) {
  reduceCooldowns(game, 1);
  reduceBuffs(game, 1);
  updateStamina(game, 1);
  reduceBossCooldowns(game, 1);
  reduceWorldEvent(game, 1, muteLog);
  reducePrayer(game, 1, muteLog);
  reduceBoosts(game, 1, muteLog);
  reduceFortuneWheel(game, 1);
  reduceMarket(game, 1, muteLog);
  reduceNoticeBoard(game, 1, muteLog);
  reduceBountyBoard(game, 1, muteLog);
  reducePrey(game, 1, muteLog);
  reduceExpedition(game, 1, muteLog);
  accrueBankInterest(game, 1);
  processHirelings(game, 1, muteLog);
  processImbuements(game, 1, muteLog);
  applyFoodRegen(game);
  passiveRegen(game);
  processActivity(game, muteLog);
  processCrafting(game, muteLog);
  processAlchemyLab(game, 1, muteLog);
  processArenaTrials(game, 1, muteLog);
  processResearchLab(game, 1, muteLog);
  processRelicGarden(game, 1, muteLog);
  processRiftGates(game, 1, muteLog);
  processDreamObservatory(game, 1, muteLog);
  processFestivalBoard(game, 1, muteLog);
  processTraining(game, muteLog);
  processHousingSecond(game);
  processCampfireSecond(game, 1);
  processRestock(game, muteLog);

  if (game.flags.autoEat && game.foodSeconds <= 0 && hpRatio(game) < 0.8) {
    const foodId = countSupplyCharges(game, "ham") > 0 ? "ham" : countSupplyCharges(game, "raw_fish") > 0 ? "raw_fish" : null;
    if (foodId) useFood(game, foodId, false, muteLog);
  }

  if (game.flags.autoHeal && hpRatio(game) < 0.45) {
    castHeal(game, false, muteLog);
  }

  if (!game.hunting) {
    clampVitals(game);
    return;
  }

  if (!game.enemy) tryAutoDungeon(game, muteLog);
  if (!game.enemy) tryAutoBoss(game, muteLog);
  if (!game.enemy) spawnEnemy(game, muteLog);
  processAutoSpell(game, muteLog);
  processAutoRune(game, muteLog);
  if (game.enemy && game.cooldowns.attack <= 0) playerAttack(game, muteLog);
  if (game.enemy && game.cooldowns.monster <= 0) monsterAttack(game, muteLog);
  if (game.player.hp <= 0) applyDeath(game, muteLog);

  clampVitals(game);
}

function reduceCooldowns(game, seconds) {
  Object.keys(game.cooldowns).forEach(key => {
    game.cooldowns[key] = Math.max(0, game.cooldowns[key] - seconds);
  });
}

function reduceBuffs(game, seconds) {
  Object.keys(game.buffs || {}).forEach(key => {
    game.buffs[key] = Math.max(0, game.buffs[key] - seconds);
  });
}

function reduceBossCooldowns(game, seconds) {
  Object.values(game.bosses || {}).forEach(progress => {
    progress.cooldown = Math.max(0, progress.cooldown - seconds);
  });
}

function reduceWorldEvent(game, seconds, muteLog) {
  game.world.remaining = Math.max(0, (game.world.remaining || 0) - seconds);
  if (game.world.remaining <= 0) {
    rotateWorldEvent(game, muteLog);
  }
}

function reducePrayer(game, seconds, muteLog) {
  if (!game.prayer?.activeId) return;
  game.prayer.remaining = Math.max(0, (game.prayer.remaining || 0) - seconds);
  if (game.prayer.remaining > 0) return;
  const prayer = getActivePrayer(game);
  game.prayer.activeId = "";
  game.prayer.remaining = 0;
  if (prayer) addLog(game, `${prayer.name} fades.`, "plain", muteLog);
}

function reduceBoosts(game, seconds, muteLog) {
  if (!game.boosts) game.boosts = normalizeBoosts();
  Object.keys(game.boosts.active || {}).forEach(boostId => {
    const before = Math.max(0, Math.floor(Number(game.boosts.active[boostId] || 0)));
    if (before <= 0) return;
    const after = Math.max(0, before - seconds);
    game.boosts.active[boostId] = after;
    if (after <= 0) {
      const boost = boostLab.find(entry => entry.id === boostId);
      if (boost) addLog(game, `${boost.name} fades.`, "plain", muteLog);
    }
  });
}

function reduceFortuneWheel(game, seconds) {
  if (!game.fortuneWheel) game.fortuneWheel = normalizeFortuneWheel();
  game.fortuneWheel.cooldown = Math.max(0, Math.floor(Number(game.fortuneWheel.cooldown || 0)) - seconds);
}

function reduceMarket(game, seconds, muteLog) {
  if (!game.market) game.market = normalizeMarket();
  game.market.remaining = Math.max(0, Number(game.market.remaining || 0) - seconds);
  if (game.market.remaining <= 0) rotateMarket(game, muteLog);
}

function rotateMarket(game, muteLog, manual = false) {
  if (!game.market) game.market = normalizeMarket();
  game.market.rotationIndex = Math.max(0, Math.floor(Number(game.market.rotationIndex || 0))) + 1;
  game.market.remaining = MARKET_ROTATION_SECONDS;
  game.market.activeIds = getMarketRotationIds(game.market.rotationIndex);
  game.market.fulfilled = {};
  game.market.rotations = Math.max(0, Number(game.market.rotations || 0)) + 1;
  addLog(game, manual ? "Market routes refreshed by hand." : "Market routes refreshed.", "level", muteLog);
}

function reduceNoticeBoard(game, seconds, muteLog) {
  if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
  game.noticeBoard.remaining = Math.max(0, Number(game.noticeBoard.remaining || 0) - seconds);
  if (game.noticeBoard.remaining <= 0) rotateNoticeBoard(game, muteLog);
}

function rotateNoticeBoard(game, muteLog, manual = false) {
  if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
  game.noticeBoard.rotationIndex = Math.max(0, Math.floor(Number(game.noticeBoard.rotationIndex || 0))) + 1;
  game.noticeBoard.remaining = NOTICE_ROTATION_SECONDS;
  game.noticeBoard.activeIds = getNoticeRotationIds(game.noticeBoard.rotationIndex);
  game.noticeBoard.claimed = {};
  game.noticeBoard.rotations = Math.max(0, Number(game.noticeBoard.rotations || 0)) + 1;
  addLog(game, manual ? "Notice board refreshed by hand." : "New notices were pinned to the board.", "level", muteLog);
}

function reduceBountyBoard(game, seconds, muteLog) {
  if (!game.bountyBoard) game.bountyBoard = normalizeBountyBoard();
  game.bountyBoard.remaining = Math.max(0, Number(game.bountyBoard.remaining || 0) - seconds);
  if (game.bountyBoard.remaining <= 0) rotateBountyBoard(game, muteLog);
}

function rotateBountyBoard(game, muteLog, manual = false) {
  if (!game.bountyBoard) game.bountyBoard = normalizeBountyBoard();
  game.bountyBoard.rotationIndex = Math.max(0, Math.floor(Number(game.bountyBoard.rotationIndex || 0))) + 1;
  game.bountyBoard.remaining = BOUNTY_ROTATION_SECONDS;
  game.bountyBoard.activeIds = getBountyRotationIds(game.bountyBoard.rotationIndex);
  game.bountyBoard.claimed = {};
  game.bountyBoard.rotations = Math.max(0, Number(game.bountyBoard.rotations || 0)) + 1;
  addLog(game, manual ? "Bounty board refreshed by hand." : "New bounties flashed onto the board.", "level", muteLog);
}

function reducePrey(game, seconds, muteLog) {
  if (!game.prey) game.prey = normalizePrey();
  game.prey.remaining = Math.max(0, Number(game.prey.remaining || 0) - seconds);
  if (game.prey.remaining <= 0) rotatePrey(game, muteLog);
  let activeCount = 0;
  game.prey.active.forEach(slot => {
    if (!slot.cardId || slot.remaining <= 0) return;
    activeCount += 1;
    slot.remaining = Math.max(0, Number(slot.remaining || 0) - seconds);
    if (slot.remaining <= 0) {
      const card = preyCards.find(entry => entry.id === slot.cardId);
      slot.remaining = 0;
      game.prey.completed = Math.max(0, Number(game.prey.completed || 0)) + 1;
      if (card) addLog(game, `${card.name} prey expired.`, "plain", muteLog);
    }
  });
  if (activeCount > 0) {
    game.prey.totalSeconds = Math.max(0, Number(game.prey.totalSeconds || 0)) + seconds * activeCount;
  }
}

function rotatePrey(game, muteLog, manual = false) {
  if (!game.prey) game.prey = normalizePrey();
  game.prey.rotationIndex = Math.max(0, Math.floor(Number(game.prey.rotationIndex || 0))) + 1;
  game.prey.remaining = PREY_ROTATION_SECONDS;
  game.prey.offerIds = getPreyRotationIds(game.prey.rotationIndex);
  game.prey.rotations = Math.max(0, Number(game.prey.rotations || 0)) + 1;
  addLog(game, manual ? "Prey board refreshed by hand." : "Prey board refreshed.", "level", muteLog);
}

function reduceExpedition(game, seconds, muteLog) {
  if (!game.expeditions) game.expeditions = normalizeExpeditions();
  if (!game.expeditions.activeId) return;
  game.expeditions.remaining = Math.max(0, Number(game.expeditions.remaining || 0) - seconds);
  game.expeditions.totalSeconds = Math.max(0, Math.floor(Number(game.expeditions.totalSeconds || 0))) + seconds;
  if (game.expeditions.remaining > 0) return;
  completeExpedition(game, muteLog);
}

function completeExpedition(game, muteLog) {
  const route = expeditionRoutes.find(entry => entry.id === game.expeditions?.activeId);
  if (!route) {
    game.expeditions.activeId = "";
    game.expeditions.remaining = 0;
    return;
  }
  const xp = applyXpBonus(game, route.xp);
  const gold = applyGoldBonus(game, randomInt(route.gold[0], route.gold[1]));
  addPlayerXp(game, xp, muteLog);
  game.player.gold += gold;
  game.expeditions.earnedGold = Math.max(0, Math.floor(Number(game.expeditions.earnedGold || 0))) + gold;
  game.expeditions.totalRuns = Math.max(0, Math.floor(Number(game.expeditions.totalRuns || 0))) + 1;
  game.expeditions.completions[route.id] = Math.max(0, Math.floor(Number(game.expeditions.completions?.[route.id] || 0))) + 1;
  const delivered = [];
  (route.items || []).forEach(([itemId, qty]) => {
    if (deliverMarketItem(game, itemId, qty)) delivered.push(`${qty} ${items[itemId]?.name || itemId}`);
  });
  game.expeditions.activeId = "";
  game.expeditions.remaining = 0;
  addLog(game, `${route.name} returned. +${xp} XP, ${gold} gold.`, "loot", muteLog);
  if (delivered.length) addLog(game, `Expedition cargo: ${delivered.join(", ")}.`, "loot", muteLog);
}

function processImbuements(game, seconds, muteLog) {
  if (!game.imbuements) game.imbuements = normalizeImbuements();
  const active = game.imbuements.active || {};
  let activeCount = 0;
  imbuements.forEach(imbuement => {
    const before = Math.max(0, Number(active[imbuement.id] || 0));
    if (before <= 0) {
      active[imbuement.id] = 0;
      return;
    }
    activeCount += 1;
    const after = Math.max(0, before - seconds);
    active[imbuement.id] = after;
    if (after <= 0) {
      game.imbuements.completed = Math.max(0, Number(game.imbuements.completed || 0)) + 1;
      addLog(game, `${imbuement.name} fades.`, "plain", muteLog);
    }
  });
  if (activeCount > 0) {
    game.imbuements.totalSeconds = Math.max(0, Number(game.imbuements.totalSeconds || 0)) + seconds * activeCount;
  }
}

function rotateWorldEvent(game, muteLog) {
  const currentIndex = Math.max(0, worldEvents.findIndex(event => event.id === game.world.eventId));
  const next = worldEvents[(currentIndex + 1) % worldEvents.length];
  game.world.eventId = next.id;
  game.world.remaining = next.duration;
  addLog(game, `World event: ${next.name}.`, "level", muteLog);
}

function applyFoodRegen(game) {
  if (game.foodSeconds <= 0) return;
  game.foodSeconds = Math.max(0, game.foodSeconds - 1);
  game.player.hp += 3 + Math.floor(game.skills.vitality.level / 8);
  game.player.mana += 1 + Math.floor(game.skills.magic.level / 5);
}

function passiveRegen(game) {
  game.player.mana += 1 + (worldBonus(game, "manaRegen") || 0) + (prayerBonus(game, "manaRegen") || 0) + housingBonus(game, "manaRegen") + trophyBonus(game, "manaRegen") + imbuementBonus(game, "manaRegen") + (!game.hunting ? campfireBonus(game, "manaRegen") : 0);
  if (!game.hunting) game.player.hp += 2 + upgradeLevel(game, "healing_shrine");
}

function updateStamina(game, seconds) {
  if (!game.stamina) game.stamina = normalizeStamina();
  const current = Math.max(0, Math.min(STAMINA_MAX_SECONDS, Number(game.stamina.current ?? STAMINA_MAX_SECONDS)));
  if (game.hunting) {
    const spent = Math.min(current, seconds);
    game.stamina.current = Math.max(0, current - seconds);
    game.stamina.spentSeconds = Math.max(0, Number(game.stamina.spentSeconds || 0)) + spent;
    return;
  }
  const recovery = getStaminaRecoveryRate(game) * seconds;
  const recovered = Math.min(STAMINA_MAX_SECONDS - current, recovery);
  game.stamina.current = Math.min(STAMINA_MAX_SECONDS, current + recovery);
  if (recovered > 0) {
    game.stamina.recoveredSeconds = Math.max(0, Number(game.stamina.recoveredSeconds || 0)) + recovered;
  }
}

function getStaminaRecoveryRate(game) {
  return 0.5 + (getHouseDeed(game) ? 0.25 : 0) + upgradeLevel(game, "supply_depot") * 0.03 + masteryRank(game, "rugged_training") * 0.02;
}

function getStaminaTier(current) {
  if (current >= STAMINA_GREEN_SECONDS) {
    return { id: "green", label: "Fresh", xpMultiplier: 1.2, effect: "Kill XP +20%" };
  }
  if (current >= STAMINA_TIRED_SECONDS) {
    return { id: "normal", label: "Steady", xpMultiplier: 1, effect: "Normal kill XP" };
  }
  if (current > 0) {
    return { id: "tired", label: "Tired", xpMultiplier: 0.5, effect: "Kill XP -50%" };
  }
  return { id: "empty", label: "Exhausted", xpMultiplier: 0.25, effect: "Kill XP -75%" };
}

function tryAutoBoss(game, muteLog) {
  const bossId = game.automation?.autoBossId;
  const boss = bosses[bossId];
  const progress = game.bosses?.[bossId];
  if (!boss || !progress) return;
  if (game.player.level < boss.minLevel || progress.cooldown > 0) return;
  game.enemy = createEnemyFromBase(boss, bossId, true);
  game.cooldowns.monster = Math.max(1, boss.speed);
  addLog(game, `${boss.name} ambushes your hunt.`, "level", muteLog);
}

function tryAutoDungeon(game, muteLog) {
  const dungeonId = game.automation?.autoDungeonId;
  const dungeon = dungeons.find(entry => entry.id === dungeonId);
  if (!dungeon || game.player.level < dungeon.minLevel || game.dungeons.activeId) return;
  game.dungeons.activeId = dungeon.id;
  game.dungeons.wave = 0;
  spawnDungeonWave(game);
  addLog(game, `${dungeon.name} auto-started.`, "level", muteLog);
}

function processAutoSpell(game, muteLog) {
  const spellId = game.automation?.autoSpellId;
  const spell = spells.find(entry => entry.id === spellId);
  if (!spell || !canCastSpell(game, spellId)) return;
  if (spell.type === "heal" && hpRatio(game) > 0.62) return;
  if (spell.type === "buff" && game.buffs?.[spell.buff] > 4) return;
  castSpellDirect(game, spellId, false, muteLog);
}

function processAutoRune(game, muteLog) {
  const runeId = game.automation?.autoRuneId;
  const rune = runes.find(entry => entry.id === runeId);
  if (!rune || !canCastRune(game, runeId)) return;
  if (rune.type === "heal" && hpRatio(game) > 0.56) return;
  if (rune.type === "snare" && game.cooldowns.monster > 1.5) return;
  castRuneDirect(game, runeId, false, muteLog);
}

function processRestock(game, muteLog) {
  if (!game.automation?.autoRestock || game.cooldowns.restock > 0) return;
  game.cooldowns.restock = 20;
  const autoRune = runes.find(entry => entry.id === game.automation.autoRuneId);
  const targets = [
    ["health_potion", Math.max(0, Number(game.automation.potionTarget || 0))],
    ["mana_potion", Math.max(0, Number(game.automation.manaTarget || 0))],
    ["ham", Math.max(0, Number(game.automation.foodTarget || 0))]
  ];
  if (autoRune?.itemId) targets.push([autoRune.itemId, Math.max(0, Number(game.automation.autoRuneTarget || 0))]);

  targets.forEach(([id, target]) => {
    const stock = shopStock.find(entry => entry.id === id);
    const price = getShopPrice(game, id);
    const bundleQty = Math.max(1, Math.floor(Number(stock?.qty || 0)));
    if (!stock || price <= 0 || target <= 0) return;

    let current = isSupplyBeltItem(id) ? countSupplyCharges(game, id) : countOwnedItem(game, id);
    let bought = 0;
    while (current < target && game.player.gold >= price) {
      if (!addInventory(game, id, bundleQty, muteLog)) break;
      game.player.gold -= price;
      bought += bundleQty;
      current += bundleQty;
    }

    if (bought > 0) addLog(game, `Restocked ${bought} ${items[id].name}.`, "loot", muteLog);
  });
}

function playerAttack(game, muteLog) {
  const enemy = game.enemy;
  const mode = attackModes[game.attackMode];
  const weapon = getEquippedItem(game, "weapon") || items.short_sword;
  const bestiaryBonus = 1 + getBestiaryBonus(game, enemy.id) / 100;
  const rageBonus = game.buffs?.bloodRage > 0 ? 1.16 : 1;
  const masteryBonus = 1 + masteryRank(game, "precise_strikes") * 0.04;
  const relicDamage = 1 + relicBonus(game, "damage");
  const companionDamage = 1 + companionBonus(game, "damage");
  const enhancementDamage = 1 + enhancementBonus(game, "weapon") * 0.04;
  const forgeDamage = 1 + forgeBonus(game, "damage") + renownBonus(game, "damage") + imbuementBonus(game, "damage") + outfitBonus(game, "damage") + mountBonus(game, "damage") + trophyBonus(game, "damage") + expeditionBonus(game, "damage") + boostBonus(game, "damage") + catalystBonus(game, "damage") + arenaBonus(game, "damage") + cardAlbumBonus(game, "damage") + researchBonus(game, "damage") + gardenBonus(game, "damage") + soulBonus(game, "damage") + treasureBonus(game, "damage") + chronicleBonus(game, "damage") + riftBonus(game, "damage") + riftRankBonus(game, "damage") + constellationBonus(game, "damage") + dreamBonus(game, "damage") + dreamRankBonus(game, "damage") + glyphBonus(game, "damage") + museumBonus(game, "damage") + festivalBonus(game, "damage") + festivalRankBonus(game, "damage") + auraActiveBonus(game, "damage") + auraRankBonus(game, "damage") + rhythmActiveBonus(game, "damage") + rhythmRankBonus(game, "damage") + prismBonus(game, "damage") + bountyBonus(game, "damage");
  const momentumDamage = 1 + momentumStreakBonus(game, "damage") + momentumPerkBonus(game, "damage") + loadoutBonus(game, "damage") + skillFocusBonus(game, "damage");
  const prayerDamage = 1 + prayerBonus(game, "damage");
  const vocationDamage = 1 + vocationBonus(game, "damage");
  const charmDamage = 1 + charmBonus(game, "damage");
  const preyDamage = 1 + preyBonus(game, enemy, "damage");
  const maxHit = Math.max(
    3,
    Math.floor(
      (weapon.attack + game.skills.sword.level * 0.9 + game.player.level * 0.65) *
        mode.damage *
        bestiaryBonus *
        rageBonus *
        masteryBonus *
        relicDamage *
        companionDamage *
        enhancementDamage *
        forgeDamage *
        momentumDamage *
        prayerDamage *
        vocationDamage *
        charmDamage *
        preyDamage
    )
  );
  const accuracy = Math.min(0.92, 0.62 + game.skills.sword.level * 0.012 + game.player.level * 0.004);
  game.cooldowns.attack = getAttackCooldown(game);

  if (Math.random() > accuracy) {
    addSkillXp(game, "sword", 2, muteLog);
    addLog(game, `You miss the ${enemy.name}.`, "plain", muteLog);
    return;
  }

  const rolled = randomInt(Math.floor(maxHit * 0.25), maxHit);
  const damage = Math.max(0, rolled - enemy.armor);
  enemy.hp = Math.max(0, enemy.hp - damage);
  const leech = Math.floor(damage * imbuementBonus(game, "lifeLeech"));
  if (leech > 0) game.player.hp = Math.min(getMaxHp(game), game.player.hp + leech);
  addSkillXp(game, "sword", 4 + Math.floor(damage / 3), muteLog);
  addLog(game, leech > 0 ? `You hit ${enemy.name} for ${damage} and leech ${leech} HP.` : `You hit ${enemy.name} for ${damage}.`, "hit", muteLog);

  if (enemy.hp <= 0) killEnemy(game, enemy, muteLog);
}

function monsterAttack(game, muteLog) {
  const enemy = game.enemy;
  const mode = attackModes[game.attackMode];
  const armor =
    totalArmor(game) *
    mode.armor *
    (game.buffs?.stoneSkin > 0 ? 1.28 : 1) *
    (game.buffs?.bloodRage > 0 ? 0.86 : 1) *
    (1 + masteryRank(game, "iron_skin") * 0.05) *
    (1 + vocationBonus(game, "armor") + charmBonus(game, "armor") + forgeBonus(game, "armor") + imbuementBonus(game, "armor") + outfitBonus(game, "armor") + mountBonus(game, "armor") + trophyBonus(game, "armor") + expeditionBonus(game, "armor") + catalystBonus(game, "armor") + arenaBonus(game, "armor") + cardAlbumBonus(game, "armor") + gardenBonus(game, "armor") + soulBonus(game, "armor") + treasureBonus(game, "armor") + chronicleBonus(game, "armor") + riftRankBonus(game, "armor") + constellationBonus(game, "armor") + dreamRankBonus(game, "armor") + glyphBonus(game, "armor") + museumBonus(game, "armor") + festivalBonus(game, "armor") + festivalRankBonus(game, "armor") + auraActiveBonus(game, "armor") + auraRankBonus(game, "armor") + rhythmActiveBonus(game, "armor") + rhythmRankBonus(game, "armor") + momentumPerkBonus(game, "armor") + loadoutBonus(game, "armor") + skillFocusBonus(game, "armor") + preyBonus(game, enemy, "defense"));
  const shield = getEquippedItem(game, "shield");
  const blockChance = Math.min(0.48, 0.1 + game.skills.shielding.level * 0.009 + (shield ? shield.defense * 0.01 : 0));
  game.cooldowns.monster = enemy.speed;

  if (Math.random() < blockChance) {
    addSkillXp(game, "shielding", 4, muteLog);
    addLog(game, `You block ${enemy.name}.`, "plain", muteLog);
    return;
  }

  const raw = randomInt(Math.max(1, Math.floor(enemy.attack * 0.35)), enemy.attack);
  const eventDamage = 1 + worldBonus(game, "monsterDamage") + prayerBonus(game, "monsterDamage") + templeBonus(game, "monsterDamage");
  const damage = Math.max(0, Math.floor(raw * eventDamage) - Math.floor(armor * 0.6));
  game.player.hp = Math.max(0, game.player.hp - damage);
  addSkillXp(game, "shielding", 2 + Math.floor(damage / 2), muteLog);
  addSkillXp(game, "vitality", 1 + Math.floor(damage / 5), muteLog);
  addLog(game, `${enemy.name} hits you for ${damage}.`, "hit", muteLog);
}

function killEnemy(game, enemy, muteLog) {
  game.totals.kills += 1;
  updateCombatMomentum(game, enemy, muteLog);
  awardGuildMarks(game, enemy, muteLog);
  game.bestiary[enemy.id] = (game.bestiary[enemy.id] || 0) + 1;
  awardBestiaryCharmPoints(game, enemy.id, muteLog);
  updateTasks(game, enemy.id, muteLog);
  updateContracts(game, enemy.id, muteLog);
  awardSoulEssence(game, enemy, muteLog);
  awardTreasureFragments(game, enemy, muteLog);
  awardRiftEnergy(game, enemy, muteLog);
  awardStardust(game, enemy, muteLog);
  awardDreamShards(game, enemy, muteLog);
  awardGlyphInk(game, enemy, muteLog);
  awardCurioShards(game, enemy, muteLog);
  awardFestivalTickets(game, enemy, muteLog);
  awardGlowEssence(game, enemy, muteLog);
  awardRhythmSparks(game, enemy, muteLog);
  awardPrismShards(game, enemy, muteLog);
  if (enemy.eliteId) {
    game.elites[enemy.eliteId] = (game.elites[enemy.eliteId] || 0) + 1;
    game.totals.elites = (game.totals.elites || 0) + 1;
  }
  if (enemy.bossId && game.bosses[enemy.bossId]) {
    const boss = bosses[enemy.bossId];
    game.bosses[enemy.bossId].kills += 1;
    game.bosses[enemy.bossId].cooldown = Math.floor(boss.cooldown * Math.max(0.55, 1 - upgradeLevel(game, "scout_maps") * 0.08));
  }
  if (enemy.dungeonId) advanceDungeon(game, muteLog);
  const stamina = getStaminaSummary(game);
  if (stamina.tier.id === "green") {
    game.stamina.greenKills = Math.max(0, Number(game.stamina.greenKills || 0)) + 1;
  }
  const boostedXp = applyXpBonus(game, Math.floor(enemy.xp * (1 + preyBonus(game, enemy, "xp")) * stamina.xpMultiplier));
  addPlayerXp(game, boostedXp + consumeHousingRestedXp(game, boostedXp), muteLog);
  addSkillXp(game, "vitality", 2, muteLog);

  const gold = randomInt(enemy.gold[0], enemy.gold[1]);
  if (gold > 0) {
    const boostedGold = applyGoldBonus(game, gold);
    game.player.gold += boostedGold;
    game.totals.goldLooted += boostedGold;
  }

  const drops = [];
  enemy.loot.forEach(([id, chance, min, max]) => {
    const boostedChance = Math.min(
      0.96,
        chance *
        (enemy.lootMultiplier || 1) *
        lootChanceMultiplier(game) *
        (1 + preyBonus(game, enemy, "loot"))
    );
    if (Math.random() <= boostedChance) {
      const qty = randomInt(min, max);
      if (addInventory(game, id, qty, muteLog)) {
        drops.push(`${qty} ${items[id].name}`);
        game.totals.loot[id] = (game.totals.loot[id] || 0) + qty;
      }
    }
  });

  addLog(game, `${enemy.name} dies. +${boostedXp} XP, ${gold} gold (${stamina.tier.label}).`, "loot", muteLog);
  if (drops.length) addLog(game, `Loot: ${drops.join(", ")}.`, "loot", muteLog);

  game.enemy = null;
  game.cooldowns.monster = 1;
}

function spawnEnemy(game, muteLog) {
  if (game.dungeons.activeId) {
    spawnDungeonWave(game, muteLog);
    return;
  }
  const area = getArea(game.activeAreaId);
  const monsterId = area.monsters[randomInt(0, area.monsters.length - 1)];
  const base = monsters[monsterId];
  game.enemy = maybeEliteEnemy(game, createEnemyFromBase(base, monsterId));
  game.cooldowns.monster = Math.max(1, game.cooldowns.monster || 1);
  addLog(game, `${game.enemy.name} appears.`, game.enemy.eliteId ? "level" : "plain", muteLog);
}

function spawnDungeonWave(game, muteLog) {
  const dungeon = dungeons.find(entry => entry.id === game.dungeons.activeId);
  if (!dungeon) return;
  const monsterId = dungeon.waves[game.dungeons.wave];
  const base = monsters[monsterId];
  if (!base) return;
  game.enemy = createEnemyFromBase(base, monsterId);
  game.enemy.dungeonId = dungeon.id;
  game.enemy.name = `${base.name} (${game.dungeons.wave + 1}/${dungeon.waves.length})`;
  game.cooldowns.monster = Math.max(1, base.speed);
  addLog(game, `${dungeon.name} wave ${game.dungeons.wave + 1}: ${base.name}.`, "plain", muteLog);
}

function advanceDungeon(game, muteLog) {
  const dungeon = dungeons.find(entry => entry.id === game.dungeons.activeId);
  if (!dungeon) return;
  game.dungeons.wave += 1;
  if (game.dungeons.wave < dungeon.waves.length) return;

  const dungeonRewardBonus = 1 + upgradeLevel(game, "war_room") * 0.1 + masteryRank(game, "dungeon_cartography") * 0.05;
  const gold = applyGoldBonus(game, Math.floor(dungeon.gold * dungeonRewardBonus));
  const xp = applyXpBonus(game, Math.floor(dungeon.xp * dungeonRewardBonus));
  const drops = [];
  game.player.gold += gold;
  game.totals.goldLooted += gold;
  addPlayerXp(game, xp, muteLog);
  if (dungeon.reward && addInventory(game, dungeon.reward[0], dungeon.reward[1], muteLog)) {
    drops.push(`${dungeon.reward[1]} ${items[dungeon.reward[0]].name}`);
    game.totals.loot[dungeon.reward[0]] = (game.totals.loot[dungeon.reward[0]] || 0) + dungeon.reward[1];
  }
  (dungeon.loot || []).forEach(([id, chance, min, max]) => {
    const boostedChance = Math.min(0.96, chance * lootChanceMultiplier(game));
    if (Math.random() > boostedChance) return;
    const qty = randomInt(min, max);
    if (!addInventory(game, id, qty, muteLog)) return;
    drops.push(`${qty} ${items[id].name}`);
    game.totals.loot[id] = (game.totals.loot[id] || 0) + qty;
  });
  game.dungeons.completions[dungeon.id] = (game.dungeons.completions[dungeon.id] || 0) + 1;
  addLog(game, `${dungeon.name} cleared. +${xp} XP, ${gold} gold.`, "level", muteLog);
  if (drops.length) addLog(game, `Dungeon loot: ${drops.join(", ")}.`, "loot", muteLog);
  game.dungeons.activeId = "";
  game.dungeons.wave = 0;
  game.enemy = null;
}

function createEnemyFromBase(base, id, isBoss = false) {
  return {
    id,
    bossId: isBoss ? id : null,
    name: base.name,
    icon: base.icon,
    hp: base.hp,
    maxHp: base.hp,
    attack: base.attack,
    armor: base.armor,
    speed: base.speed,
    xp: base.xp,
    gold: base.gold,
    loot: base.loot
  };
}

function maybeEliteEnemy(game, enemy) {
  const chance = Math.min(0.18, 0.045 + masteryRank(game, "treasure_sense") * 0.003 + masteryRank(game, "elite_tracker") * 0.005 + upgradeLevel(game, "bestiary_lodge") * 0.004);
  if (Math.random() > chance) return enemy;
  const affix = eliteAffixes[randomInt(0, eliteAffixes.length - 1)];
  if (!affix) return enemy;
  const hp = Math.floor(enemy.hp * affix.hp);
  return {
    ...enemy,
    eliteId: affix.id,
    name: `${affix.name} ${enemy.name}`,
    hp,
    maxHp: hp,
    attack: Math.floor(enemy.attack * affix.attack),
    armor: Math.floor(enemy.armor * affix.armor),
    xp: Math.floor(enemy.xp * affix.xp),
    gold: [Math.floor(enemy.gold[0] * affix.gold), Math.floor(enemy.gold[1] * affix.gold)],
    lootMultiplier: affix.loot
  };
}

function applyDeath(game, muteLog) {
  const temple = getTempleSummary(game);
  const protectedByAmulet = temple.amuletCharges > 0;
  const lossReduction = temple.deathLossReduction;
  const lostGold = Math.floor(game.player.gold * 0.08 * Math.max(0.08, 1 - lossReduction));
  game.player.gold -= lostGold;
  const recovery = templeBonus(game, "deathRecovery") + housingBonus(game, "deathRecovery") + trophyBonus(game, "deathRecovery") + imbuementBonus(game, "deathRecovery");
  game.player.hp = Math.floor(getMaxHp(game) * Math.min(0.86, 0.55 + recovery));
  game.player.mana = Math.floor(getMaxMana(game) * Math.min(0.72, 0.35 + recovery * 0.8));
  game.hunting = false;
  game.enemy = null;
  game.cooldowns.attack = 0;
  game.cooldowns.monster = 1;
  game.totals.deaths += 1;
  breakCombatMomentum(game, muteLog);
  if (protectedByAmulet) {
    game.temple.amuletCharges = Math.max(0, game.temple.amuletCharges - 1);
    game.temple.deathsProtected = Math.max(0, Number(game.temple.deathsProtected || 0)) + 1;
  } else if (temple.count > 0) {
    templeBlessings.forEach(blessing => {
      game.temple.blessings[blessing.id] = false;
    });
  }
  const suffix = protectedByAmulet ? " Amulet protected your blessings." : temple.count > 0 ? " Blessings faded." : "";
  addLog(game, `You wake up at the depot. Lost ${lostGold} gold.${suffix}`, "hit", muteLog);
}

function castHeal(game, userInitiated, muteLog) {
  const manaCost = 22;
  if (game.cooldowns.spell > 0 || game.player.mana < manaCost) {
    if (userInitiated) addLog(game, "Light Heal is not ready.");
    return false;
  }

  const amount = Math.floor((28 + game.skills.magic.level * 7 + game.player.level * 2) * healingPowerMultiplier(game));
  game.player.mana -= manaCost;
  game.player.hp = Math.min(getMaxHp(game), game.player.hp + amount);
  game.cooldowns.spell = 8;
  addSkillXp(game, "magic", 8, muteLog);
  addLog(game, `Light Heal restores ${amount} HP.`, "heal", muteLog);
  return true;
}

function castSpellDirect(game, spellId, userInitiated, muteLog) {
  const spell = spells.find(entry => entry.id === spellId);
  if (!spell) return false;
  if (game.player.level < spell.minLevel) {
    if (userInitiated) addLog(game, `${spell.name} requires level ${spell.minLevel}.`);
    return false;
  }
  if (game.cooldowns.spell > 0) {
    if (userInitiated) addLog(game, "Spell cooldown is active.");
    return false;
  }

  const manaCost = spellManaCost(game, spell);
  if (game.player.mana < manaCost) {
    if (userInitiated) addLog(game, "Not enough mana.");
    return false;
  }
  if (spell.type === "damage" && !game.enemy) {
    if (userInitiated) addLog(game, `${spell.name} needs a target.`);
    return false;
  }

  game.player.mana -= manaCost;
  game.cooldowns.spell = spell.cooldown;
  addSkillXp(game, "magic", 12 + manaCost, muteLog);

  if (spell.type === "damage") {
    const damage = Math.floor((spell.power + game.skills.magic.level * 9 + game.player.level * 2) * spellPowerMultiplier(game) * (1 + preyBonus(game, game.enemy, "damage")));
    game.enemy.hp = Math.max(0, game.enemy.hp - damage);
    addLog(game, `${spell.name} hits ${game.enemy.name} for ${damage}.`, "hit", muteLog);
    if (game.enemy.hp <= 0) killEnemy(game, game.enemy, muteLog);
    return true;
  }

  if (spell.type === "heal") {
    const amount = Math.floor((spell.power + game.skills.magic.level * 10 + game.player.level * 4) * healingPowerMultiplier(game));
    game.player.hp = Math.min(getMaxHp(game), game.player.hp + amount);
    addLog(game, `${spell.name} restores ${amount} HP.`, "heal", muteLog);
    return true;
  }

  game.buffs[spell.buff] = Math.max(game.buffs[spell.buff] || 0, spell.duration);
  addLog(game, `${spell.name} is active for ${spell.duration}s.`, "heal", muteLog);
  return true;
}

function castRuneDirect(game, runeId, userInitiated, muteLog) {
  const rune = runes.find(entry => entry.id === runeId);
  if (!rune) return false;
  const item = items[rune.itemId];
  if (game.player.level < rune.minLevel) {
    if (userInitiated) addLog(game, `${rune.name} requires level ${rune.minLevel}.`);
    return false;
  }
  if ((game.cooldowns.rune || 0) > 0) {
    if (userInitiated) addLog(game, "Rune cooldown is active.");
    return false;
  }
  if (countRuneCharges(game, rune.itemId) <= 0) {
    if (userInitiated) addLog(game, `${item?.name || rune.name} not found.`);
    return false;
  }

  const manaCost = runeManaCost(game, rune);
  if (game.player.mana < manaCost) {
    if (userInitiated) addLog(game, "Not enough mana.");
    return false;
  }
  if ((rune.type === "damage" || rune.type === "snare") && !game.enemy) {
    if (userInitiated) addLog(game, `${rune.name} needs a target.`);
    return false;
  }

  if (!removeRuneCharge(game, rune.itemId)) return false;
  game.player.mana -= manaCost;
  game.cooldowns.rune = getRuneCooldown(game, rune);
  game.totals.runesCast = (game.totals.runesCast || 0) + 1;
  addSkillXp(game, "magic", 9 + manaCost, muteLog);

  if (rune.type === "damage") {
    const damage = Math.floor((rune.power + game.skills.magic.level * 7 + game.player.level * 2.4) * runePowerMultiplier(game) * (1 + preyBonus(game, game.enemy, "damage")));
    game.enemy.hp = Math.max(0, game.enemy.hp - damage);
    addLog(game, `${rune.name} strikes ${game.enemy.name} for ${damage}.`, "hit", muteLog);
    if (game.enemy.hp <= 0) killEnemy(game, game.enemy, muteLog);
    return true;
  }

  if (rune.type === "heal") {
    const amount = Math.floor((rune.power + game.skills.magic.level * 8 + game.player.level * 3) * healingPowerMultiplier(game));
    game.player.hp = Math.min(getMaxHp(game), game.player.hp + amount);
    addLog(game, `${rune.name} restores ${amount} HP.`, "heal", muteLog);
    return true;
  }

  const delay = Math.max(1, rune.power + masteryRank(game, "rune_lore") * 0.25);
  game.cooldowns.monster = Math.max(game.cooldowns.monster, delay);
  addLog(game, `${rune.name} slows ${game.enemy.name}.`, "heal", muteLog);
  return true;
}

function usePotion(game, id, userInitiated) {
  if (game.cooldowns.potion > 0) {
    if (userInitiated) addLog(game, "Potion cooldown is active.");
    return false;
  }
  if (!removeSupplyCharge(game, id)) {
    if (userInitiated) addLog(game, `${items[id].name} not found.`);
    return false;
  }

  if (items[id].use === "health") {
    const amount = Math.floor(items[id].heal * supplyHealingMultiplier(game));
    game.player.hp = Math.min(getMaxHp(game), game.player.hp + amount);
    addLog(game, `${items[id].name} restores ${amount} HP.`, "heal");
  }
  if (items[id].use === "mana") {
    const amount = items[id].mana;
    game.player.mana = Math.min(getMaxMana(game), game.player.mana + amount);
    addLog(game, `${items[id].name} restores ${amount} mana.`, "heal");
  }
  game.cooldowns.potion = Math.max(4, 12 - upgradeLevel(game, "supply_depot") - masteryRank(game, "supply_efficiency"));
  return true;
}

function useFood(game, id, userInitiated, muteLog) {
  if (game.cooldowns.food > 0) {
    if (userInitiated) addLog(game, "Food cooldown is active.");
    return false;
  }
  if (!removeSupplyCharge(game, id)) {
    if (userInitiated) addLog(game, "No food found.");
    return false;
  }
  game.foodSeconds += Math.floor(items[id].foodSeconds * (1 + housingBonus(game, "foodDuration")));
  game.cooldowns.food = Math.max(1, 3 - Math.floor((upgradeLevel(game, "supply_depot") + masteryRank(game, "supply_efficiency")) / 3));
  addLog(game, `You eat ${items[id].name}.`, "heal", muteLog);
  return true;
}

function equipFromInventory(game, index) {
  const entry = game.inventory[index];
  const item = items[entry.id];
  const current = game.equipment[item.slot];
  game.equipment[item.slot] = entry.id;
  game.inventory[index] = current ? { id: current, qty: 1 } : null;
  addLog(game, `Equipped ${item.name}.`);
}

function addInventory(game, id, qty, muteLog, options = {}) {
  const item = items[id];
  if (!item) return false;

  if (!options.forceBackpack && shouldAutoStore(game, id) && addDepotItem(game, id, qty, true)) {
    return true;
  }

  if (item.stackable) {
    const existing = game.inventory.find(entry => entry && entry.id === id);
    if (existing) {
      existing.qty += qty;
      return true;
    }
  }

  for (let i = 0; i < game.inventory.length; i += 1) {
    if (!game.inventory[i]) {
      game.inventory[i] = { id, qty };
      return true;
    }
  }

  addLog(game, "Your backpack is full.", "plain", muteLog);
  return false;
}

function processActivity(game, muteLog) {
  const activity = activities[game.activity.id];
  if (!activity) return;

  game.activity.progress += 1;
  if (game.activity.progress < effectiveActivitySeconds(game, activity)) return;
  game.activity.progress = 0;

  if (activity.input && !removeOwnedItem(game, activity.input[0], activity.input[1])) {
    addLog(game, `${activity.name} needs ${activity.input[1]} ${items[activity.input[0]].name}.`, "plain", muteLog);
    game.activity = { id: null, progress: 0 };
    return;
  }

  const [itemId, min, max] = activity.reward;
  const qty = randomInt(min, max);
  if (!addInventory(game, itemId, qty, muteLog)) return;
  addSkillXp(game, activity.skill, activity.xp + qty, muteLog);
  addLog(game, `${activity.name}: gained ${qty} ${items[itemId].name}.`, "loot", muteLog);
}

function processTraining(game, muteLog) {
  if (!game.training) return;
  const staminaMax = getTrainingStaminaMax(game);
  game.training.stamina = Math.max(0, Math.min(staminaMax, Number(game.training.stamina || 0)));

  const drill = trainingDrills.find(entry => entry.id === game.training.activeId);
  if (!drill) {
    game.training.activeId = "";
    game.training.progress = 0;
    recoverTrainingStamina(game, game.hunting ? 0.5 : 1.25);
    return;
  }

  if (game.player.level < drill.minLevel) {
    game.training.activeId = "";
    game.training.progress = 0;
    return;
  }

  if (game.hunting) {
    recoverTrainingStamina(game, 0.5);
    return;
  }

  if (game.training.stamina <= 0) {
    game.training.activeId = "";
    game.training.progress = 0;
    addLog(game, "Rested training stamina is spent.", "plain", muteLog);
    return;
  }

  game.training.stamina = Math.max(0, game.training.stamina - 1);
  game.training.progress += 1;
  game.training.totalSeconds = Math.max(0, Number(game.training.totalSeconds || 0)) + 1;

  const seconds = effectiveTrainingSeconds(game, drill);
  if (game.training.progress < seconds) return;

  game.training.progress = 0;
  game.training.drillsCompleted = Math.max(0, Number(game.training.drillsCompleted || 0)) + 1;
  addSkillXp(game, drill.skill, drill.xp + Math.floor((game.skills[drill.skill]?.level || 1) * 0.12), muteLog);
}

function recoverTrainingStamina(game, amount) {
  const staminaMax = getTrainingStaminaMax(game);
  game.training.stamina = Math.min(staminaMax, Math.max(0, Number(game.training.stamina || 0)) + amount * (1 + campfireBonus(game, "trainingRecovery")));
}

function processCrafting(game, muteLog) {
  const recipe = craftingRecipes.find(entry => entry.id === game.crafting.activeRecipeId);
  if (!recipe) return;
  game.crafting.progress += 1;
  if (game.crafting.progress < effectiveRecipeSeconds(game, recipe)) return;
  game.crafting.progress = 0;

  if (!canCraftRecipe(game, recipe.id)) {
    addLog(game, `${recipe.name} lacks materials.`, "plain", muteLog);
    game.crafting.activeRecipeId = null;
    return;
  }

  recipe.inputs.forEach(([id, qty]) => removeOwnedItem(game, id, qty));
  game.player.gold -= getRecipeCost(game, recipe);
  if (!addInventory(game, recipe.output[0], recipe.output[1], muteLog)) return;
  addSkillXp(game, recipe.skill, recipe.xp, muteLog);
  game.crafting.crafted[recipe.id] = (game.crafting.crafted[recipe.id] || 0) + 1;
  addLog(game, `Crafted ${recipe.output[1]} ${items[recipe.output[0]].name}.`, "loot", muteLog);
}

function processAlchemyLab(game, seconds, muteLog) {
  if (!game.alchemyLab) game.alchemyLab = normalizeAlchemyLab();
  const brew = alchemyBrews.find(entry => entry.id === game.alchemyLab.activeId);
  if (!brew || game.alchemyLab.remaining <= 0) return;
  const activeCount = Math.max(0, Math.min(seconds, game.alchemyLab.remaining));
  game.alchemyLab.remaining = Math.max(0, Math.floor(Number(game.alchemyLab.remaining || 0)) - seconds);
  game.alchemyLab.totalSeconds = Math.max(0, Math.floor(Number(game.alchemyLab.totalSeconds || 0))) + activeCount;
  if (game.alchemyLab.remaining > 0) return;

  const reward = grantAlchemyReward(game, brew);
  addSkillXp(game, "alchemy", brew.xp || 0, muteLog);
  game.alchemyLab.completed = Math.max(0, Math.floor(Number(game.alchemyLab.completed || 0))) + 1;
  game.alchemyLab.lastResult = {
    id: brew.id,
    name: brew.name,
    at: Date.now(),
    text: reward.text
  };
  const history = Array.isArray(game.alchemyLab.history) ? game.alchemyLab.history : [];
  game.alchemyLab.history = [game.alchemyLab.lastResult, ...history].slice(0, 8);
  game.alchemyLab.activeId = "";
  game.alchemyLab.remaining = 0;
  game.alchemyLab.duration = 0;
  addLog(game, `${brew.name} finished. ${reward.text}`, "loot", muteLog);
}

function processArenaTrials(game, seconds, muteLog) {
  if (!game.arenaTrials) game.arenaTrials = normalizeArenaTrials();
  const trial = arenaTrials.find(entry => entry.id === game.arenaTrials.activeId);
  if (!trial || game.arenaTrials.remaining <= 0) return;
  const activeCount = Math.max(0, Math.min(seconds, game.arenaTrials.remaining));
  game.arenaTrials.remaining = Math.max(0, Math.floor(Number(game.arenaTrials.remaining || 0)) - seconds);
  game.arenaTrials.totalSeconds = Math.max(0, Math.floor(Number(game.arenaTrials.totalSeconds || 0))) + activeCount;
  if (game.arenaTrials.remaining > 0) return;

  const reward = grantArenaReward(game, trial);
  const nextRank = Math.min(trial.max, getArenaTrialRank(game, trial.id) + 1);
  game.arenaTrials.completions[trial.id] = nextRank;
  game.arenaTrials.victories = Math.max(0, Math.floor(Number(game.arenaTrials.victories || 0))) + 1;
  game.arenaTrials.lastResult = {
    id: trial.id,
    name: trial.name,
    rank: nextRank,
    at: Date.now(),
    text: reward.text
  };
  const history = Array.isArray(game.arenaTrials.history) ? game.arenaTrials.history : [];
  game.arenaTrials.history = [game.arenaTrials.lastResult, ...history].slice(0, 8);
  game.arenaTrials.activeId = "";
  game.arenaTrials.remaining = 0;
  game.arenaTrials.duration = 0;
  addLog(game, `${trial.name} cleared to rank ${nextRank}/${trial.max}. ${reward.text}`, "level", muteLog);
}

function processResearchLab(game, seconds, muteLog) {
  if (!game.researchLab) game.researchLab = normalizeResearchLab();
  const project = researchProjects.find(entry => entry.id === game.researchLab.activeId);
  if (!project || game.researchLab.remaining <= 0) return;
  const activeCount = Math.max(0, Math.min(seconds, game.researchLab.remaining));
  game.researchLab.remaining = Math.max(0, Math.floor(Number(game.researchLab.remaining || 0)) - seconds);
  game.researchLab.totalSeconds = Math.max(0, Math.floor(Number(game.researchLab.totalSeconds || 0))) + activeCount;
  if (game.researchLab.remaining > 0) return;

  const reward = grantResearchReward(game, project);
  const nextRank = Math.min(project.max, getResearchRank(game, project.id) + 1);
  game.researchLab.ranks[project.id] = nextRank;
  game.researchLab.completed = Math.max(0, Math.floor(Number(game.researchLab.completed || 0))) + 1;
  game.researchLab.lastResult = {
    id: project.id,
    name: project.name,
    rank: nextRank,
    at: Date.now(),
    text: reward.text
  };
  const history = Array.isArray(game.researchLab.history) ? game.researchLab.history : [];
  game.researchLab.history = [game.researchLab.lastResult, ...history].slice(0, 8);
  game.researchLab.activeId = "";
  game.researchLab.remaining = 0;
  game.researchLab.duration = 0;
  addLog(game, `${project.name} reached rank ${nextRank}/${project.max}. ${reward.text}`, "level", muteLog);
}

function processRelicGarden(game, seconds, muteLog) {
  if (!game.relicGarden) game.relicGarden = normalizeRelicGarden();
  game.relicGarden.plots = game.relicGarden.plots.map((plot, index) => {
    const seed = gardenSeeds.find(entry => entry.id === plot.seedId);
    if (!seed || plot.remaining <= 0) return { seedId: "", remaining: 0, duration: 0 };
    const activeCount = Math.max(0, Math.min(seconds, plot.remaining));
    game.relicGarden.totalSeconds = Math.max(0, Math.floor(Number(game.relicGarden.totalSeconds || 0))) + activeCount;
    const remaining = Math.max(0, Math.floor(Number(plot.remaining || 0)) - seconds);
    if (remaining > 0) return { ...plot, remaining };

    const reward = grantGardenReward(game, seed);
    const nextRank = Math.min(seed.max, getGardenRank(game, seed.id) + 1);
    game.relicGarden.ranks[seed.id] = nextRank;
    game.relicGarden.harvests = Math.max(0, Math.floor(Number(game.relicGarden.harvests || 0))) + 1;
    game.relicGarden.lastHarvest = {
      id: seed.id,
      name: seed.name,
      rank: nextRank,
      plot: index + 1,
      at: Date.now(),
      text: reward.text
    };
    const history = Array.isArray(game.relicGarden.history) ? game.relicGarden.history : [];
    game.relicGarden.history = [game.relicGarden.lastHarvest, ...history].slice(0, 8);
    addLog(game, `${seed.name} harvested to rank ${nextRank}/${seed.max}. ${reward.text}`, "loot", muteLog);
    return { seedId: "", remaining: 0, duration: 0 };
  });
}

function processRiftGates(game, seconds, muteLog) {
  if (!game.riftGates) game.riftGates = normalizeRiftGates();
  const rift = riftGates.find(entry => entry.id === game.riftGates.activeId);
  if (!rift || game.riftGates.remaining <= 0) return;
  game.riftGates.remaining = Math.max(0, Math.floor(Number(game.riftGates.remaining || 0)) - seconds);
  if (game.riftGates.remaining > 0) return;

  const reward = grantRiftReward(game, rift);
  const nextRank = Math.min(rift.max, getRiftRank(game, rift.id) + 1);
  game.riftGates.completions[rift.id] = nextRank;
  game.riftGates.completed = Math.max(0, Math.floor(Number(game.riftGates.completed || 0))) + 1;
  game.riftGates.lastResult = {
    id: rift.id,
    name: rift.name,
    rank: nextRank,
    reward: reward.text,
    at: Date.now()
  };
  const history = Array.isArray(game.riftGates.history) ? game.riftGates.history : [];
  game.riftGates.history = [game.riftGates.lastResult, ...history].slice(0, 8);
  game.riftGates.activeId = "";
  game.riftGates.remaining = 0;
  game.riftGates.duration = 0;
  addLog(game, `${rift.name} collapsed to rank ${nextRank}/${rift.max}. ${reward.text}`, "level", muteLog);
}

function processDreamObservatory(game, seconds, muteLog) {
  if (!game.dreamObservatory) game.dreamObservatory = normalizeDreamObservatory();
  const dream = dreamWeaves.find(entry => entry.id === game.dreamObservatory.activeId);
  if (!dream || game.dreamObservatory.remaining <= 0) return;
  game.dreamObservatory.remaining = Math.max(0, Math.floor(Number(game.dreamObservatory.remaining || 0)) - seconds);
  if (game.dreamObservatory.remaining > 0) return;

  const reward = grantDreamReward(game, dream);
  const nextRank = Math.min(dream.max, getDreamRank(game, dream.id) + 1);
  game.dreamObservatory.completions[dream.id] = nextRank;
  game.dreamObservatory.completed = Math.max(0, Math.floor(Number(game.dreamObservatory.completed || 0))) + 1;
  game.dreamObservatory.lastResult = {
    id: dream.id,
    name: dream.name,
    rank: nextRank,
    reward: reward.text,
    at: Date.now()
  };
  const history = Array.isArray(game.dreamObservatory.history) ? game.dreamObservatory.history : [];
  game.dreamObservatory.history = [game.dreamObservatory.lastResult, ...history].slice(0, 8);
  game.dreamObservatory.activeId = "";
  game.dreamObservatory.remaining = 0;
  game.dreamObservatory.duration = 0;
  addLog(game, `${dream.name} settled to rank ${nextRank}/${dream.max}. ${reward.text}`, "level", muteLog);
}

function processFestivalBoard(game, seconds, muteLog) {
  if (!game.festivalBoard) game.festivalBoard = normalizeFestivalBoard();
  const event = festivalEvents.find(entry => entry.id === game.festivalBoard.activeId);
  if (!event || game.festivalBoard.remaining <= 0) return;
  const activeCount = Math.max(0, Math.min(seconds, game.festivalBoard.remaining));
  game.festivalBoard.remaining = Math.max(0, Math.floor(Number(game.festivalBoard.remaining || 0)) - seconds);
  game.festivalBoard.totalSeconds = Math.max(0, Math.floor(Number(game.festivalBoard.totalSeconds || 0))) + activeCount;
  if (game.festivalBoard.remaining > 0) return;

  const reward = grantFestivalReward(game, event);
  const nextRank = Math.min(event.max, getFestivalEventRank(game, event.id) + 1);
  game.festivalBoard.completions[event.id] = nextRank;
  game.festivalBoard.completed = Math.max(0, Math.floor(Number(game.festivalBoard.completed || 0))) + 1;
  game.festivalBoard.lastResult = {
    id: event.id,
    name: event.name,
    rank: nextRank,
    reward: reward.text,
    at: Date.now()
  };
  const history = Array.isArray(game.festivalBoard.history) ? game.festivalBoard.history : [];
  game.festivalBoard.history = [game.festivalBoard.lastResult, ...history].slice(0, 8);
  game.festivalBoard.activeId = "";
  game.festivalBoard.remaining = 0;
  game.festivalBoard.duration = 0;
  addLog(game, `${event.name} finished at rank ${nextRank}/${event.max}. ${reward.text}`, "loot", muteLog);
}

function processHirelings(game, seconds, muteLog) {
  if (!game.hirelings) game.hirelings = normalizeHirelings();
  hirelingContracts.forEach(hireling => {
    const level = Math.max(0, Math.floor(Number(game.hirelings.workers?.[hireling.id] || 0)));
    if (level <= 0) return;
    const duration = getHirelingDuration(game, hireling, level);
    const current = Math.max(0, Number(game.hirelings.remaining?.[hireling.id] || duration));
    const nextRemaining = current - seconds;
    if (nextRemaining > 0) {
      game.hirelings.remaining[hireling.id] = nextRemaining;
      return;
    }
    deliverHirelingParcel(game, hireling, level, muteLog);
    game.hirelings.remaining[hireling.id] = duration;
  });
}

function deliverHirelingParcel(game, hireling, level, muteLog) {
  const reward = pickWeightedReward(hireling.rewards || []);
  if (!reward) return;
  let label = "";
  if (reward.gold) {
    const [min, max] = reward.gold;
    const gold = Math.floor(randomInt(min, max) * (1 + level * 0.16 + renownBonus(game, "gold") * 0.25));
    game.player.gold += gold;
    game.hirelings.goldDelivered = Math.max(0, Number(game.hirelings.goldDelivered || 0)) + gold;
    label = `${gold} gold`;
  } else if (reward.itemId) {
    const qty = Math.max(1, Math.floor(randomInt(reward.min || 1, reward.max || reward.min || 1) * (1 + Math.max(0, level - 1) * 0.18)));
    if (!addDepotItem(game, reward.itemId, qty, true) && !addInventory(game, reward.itemId, qty, true, { forceBackpack: true })) return;
    game.hirelings.itemsDelivered = Math.max(0, Number(game.hirelings.itemsDelivered || 0)) + qty;
    label = `${qty} ${items[reward.itemId]?.name || reward.itemId}`;
  }
  game.hirelings.parcels = Math.max(0, Number(game.hirelings.parcels || 0)) + 1;
  addLog(game, `${hireling.name} delivered ${label}.`, "loot", muteLog);
}

function getHirelingDuration(game, hireling, level) {
  const speed = 1 + Math.max(0, level - 1) * 0.08 + upgradeLevel(game, "merchant_stall") * 0.015 + housingBonus(game, "depotCapacity") * 0.0006;
  return Math.max(45, Math.floor((hireling.duration || 300) / speed));
}

function pickWeightedReward(rewards) {
  const total = rewards.reduce((sum, reward) => sum + Math.max(0, Number(reward.weight || 1)), 0);
  if (total <= 0) return rewards[0] || null;
  let roll = Math.random() * total;
  for (const reward of rewards) {
    roll -= Math.max(0, Number(reward.weight || 1));
    if (roll <= 0) return reward;
  }
  return rewards[rewards.length - 1] || null;
}

function describeHirelingRewards(hireling) {
  return (hireling.rewards || [])
    .map(reward => {
      if (reward.gold) return "gold";
      return items[reward.itemId]?.name || reward.itemId;
    })
    .filter(Boolean)
    .join(", ");
}

function removeInventory(game, id, qty) {
  if (countInventory(game, id) < qty) return false;
  let remaining = qty;
  for (let i = 0; i < game.inventory.length; i += 1) {
    const entry = game.inventory[i];
    if (!entry || entry.id !== id) continue;
    const take = Math.min(entry.qty, remaining);
    entry.qty -= take;
    remaining -= take;
    if (entry.qty <= 0) game.inventory[i] = null;
    if (remaining <= 0) return true;
  }
  return remaining <= 0;
}

function updateTasks(game, monsterId, muteLog) {
  game.tasks.forEach(task => {
    const template = taskTemplates.find(entry => entry.id === task.id);
    if (!template || task.claimed || task.progress >= template.target) return;
    if (!template.targetIds.includes(monsterId)) return;
    task.progress += 1;
    if (task.progress >= template.target) {
      addLog(game, `${template.name} is ready to claim.`, "level", muteLog);
    }
  });
}

function updateContracts(game, monsterId, muteLog) {
  const contract = hunterContracts.find(entry => entry.id === game.contracts?.activeId);
  if (!contract || game.player.level < contract.minLevel || !contract.targetIds.includes(monsterId)) return;
  const current = game.contracts.progress[contract.id] || 0;
  game.contracts.progress[contract.id] = Math.min(contract.target, current + 1);
  if (current + 1 >= contract.target) {
    addLog(game, `${contract.name} is ready to claim.`, "level", muteLog);
  }
}

function normalizeTasks(savedTasks) {
  return taskTemplates.map(template => {
    const saved = Array.isArray(savedTasks) ? savedTasks.find(task => task.id === template.id) : null;
    return {
      id: template.id,
      progress: Math.min(template.target, saved?.progress || 0),
      claimed: Boolean(saved?.claimed)
    };
  });
}

function addPlayerXp(game, amount, muteLog) {
  game.player.xp += amount;
  while (game.player.xp >= xpForNextLevel(game)) {
    game.player.xp -= xpForNextLevel(game);
    game.player.level += 1;
    game.mastery.points += 1;
    game.player.hp = getMaxHp(game);
    game.player.mana = getMaxMana(game);
    addLog(game, `You advanced to level ${game.player.level}.`, "level", muteLog);
  }
}

function addSkillXp(game, skillId, amount, muteLog) {
  const skill = game.skills[skillId];
  if (!skill) return;
  const upgradeMultiplier = ["sword", "shielding"].includes(skillId) ? 1 + upgradeLevel(game, "training_yard") * 0.08 : 1;
  const focusMultiplier = 1 + skillFocusXpBonus(game, skillId);
  const gained = Math.floor(amount * upgradeMultiplier * focusMultiplier);
  skill.xp += gained;
  if (game.skillFocusStudio) game.skillFocusStudio.trainedXp = Math.max(0, Math.floor(Number(game.skillFocusStudio.trainedXp || 0))) + Math.max(0, gained - Math.floor(amount * upgradeMultiplier));
  while (skill.xp >= skillXpForNext(skill.level)) {
    skill.xp -= skillXpForNext(skill.level);
    skill.level += 1;
    addLog(game, `${skill.label} advanced to ${skill.level}.`, "level", muteLog);
  }
}

function totalArmor(game) {
  return Object.values(game.equipment).reduce((sum, id) => {
    if (!id || !items[id]) return sum;
    return sum + (items[id].armor || 0) + (items[id].defense || 0) * 0.42;
  }, 0);
}

function equipmentBonus(game, key) {
  return Object.values(game.equipment).reduce((sum, id) => {
    if (!id || !items[id]) return sum;
    return sum + (items[id][key] || 0);
  }, 0);
}

function applyXpBonus(game, amount) {
  return Math.floor(amount * (1 + relicBonus(game, "xp") + renownBonus(game, "xp") + vocationBonus(game, "xp") + charmBonus(game, "xp") + outfitBonus(game, "xp") + mountBonus(game, "xp") + trophyBonus(game, "xp") + expeditionBonus(game, "xp") + templeBonus(game, "xp") + housingBonus(game, "xp") + imbuementBonus(game, "xp") + boostBonus(game, "xp") + catalystBonus(game, "xp") + arenaBonus(game, "xp") + cardAlbumBonus(game, "xp") + researchBonus(game, "xp") + gardenBonus(game, "xp") + soulBonus(game, "xp") + treasureBonus(game, "xp") + chronicleBonus(game, "xp") + riftBonus(game, "xp") + riftRankBonus(game, "xp") + constellationBonus(game, "xp") + dreamBonus(game, "xp") + dreamRankBonus(game, "xp") + glyphBonus(game, "xp") + museumBonus(game, "xp") + festivalBonus(game, "xp") + festivalRankBonus(game, "xp") + auraActiveBonus(game, "xp") + auraRankBonus(game, "xp") + rhythmActiveBonus(game, "xp") + rhythmRankBonus(game, "xp") + momentumStreakBonus(game, "xp") + momentumPerkBonus(game, "xp") + loadoutBonus(game, "xp") + prismBonus(game, "xp") + bountyBonus(game, "xp") + worldBonus(game, "xp") + prayerBonus(game, "xp")));
}

function applyGoldBonus(game, amount) {
  return Math.floor(amount * (1 + relicBonus(game, "gold") + renownBonus(game, "gold") + charmBonus(game, "gold") + outfitBonus(game, "gold") + mountBonus(game, "gold") + trophyBonus(game, "gold") + expeditionBonus(game, "gold") + templeBonus(game, "gold") + forgeBonus(game, "gold") + imbuementBonus(game, "gold") + boostBonus(game, "gold") + catalystBonus(game, "gold") + arenaBonus(game, "gold") + cardAlbumBonus(game, "gold") + researchBonus(game, "gold") + gardenBonus(game, "gold") + soulBonus(game, "gold") + treasureBonus(game, "gold") + chronicleBonus(game, "gold") + riftBonus(game, "gold") + riftRankBonus(game, "gold") + constellationBonus(game, "gold") + dreamBonus(game, "gold") + dreamRankBonus(game, "gold") + glyphBonus(game, "gold") + museumBonus(game, "gold") + festivalBonus(game, "gold") + festivalRankBonus(game, "gold") + auraActiveBonus(game, "gold") + auraRankBonus(game, "gold") + rhythmActiveBonus(game, "gold") + rhythmRankBonus(game, "gold") + momentumStreakBonus(game, "gold") + momentumPerkBonus(game, "gold") + loadoutBonus(game, "gold") + prismBonus(game, "gold") + bountyBonus(game, "gold") + worldBonus(game, "gold") + prayerBonus(game, "gold")));
}

function accrueBankInterest(game, seconds) {
  if (!game.bank) game.bank = normalizeBank();
  const stored = Math.max(0, Number(game.bank.gold || 0));
  if (stored <= 0) return;
  const cap = getBankInterestCap(game);
  if (game.bank.pendingInterest >= cap) return;
  const gained = Math.min(cap - game.bank.pendingInterest, stored * getBankInterestRate(game) * seconds);
  if (gained <= 0) return;
  game.bank.pendingInterest += gained;
  game.bank.interestTicks = Math.max(0, Number(game.bank.interestTicks || 0)) + seconds;
}

function getBankInterestRate(game) {
  return 0.000012 + upgradeLevel(game, "vault_ledger") * 0.000002 + housingBonus(game, "depotCapacity") * 0.0000004;
}

function getBankInterestCap(game) {
  return 250 + upgradeLevel(game, "vault_ledger") * 120 + Math.floor(getDepotCapacity(game) / 4);
}

function lootChanceMultiplier(game) {
  return 1 + masteryRank(game, "treasure_sense") * 0.04 + upgradeLevel(game, "bestiary_lodge") * 0.01 + renownBonus(game, "loot") + vocationBonus(game, "loot") + charmBonus(game, "loot") + outfitBonus(game, "loot") + mountBonus(game, "loot") + trophyBonus(game, "loot") + expeditionBonus(game, "loot") + templeBonus(game, "loot") + forgeBonus(game, "loot") + housingBonus(game, "loot") + imbuementBonus(game, "loot") + companionBonus(game, "loot") + boostBonus(game, "loot") + catalystBonus(game, "loot") + arenaBonus(game, "loot") + cardAlbumBonus(game, "loot") + researchBonus(game, "loot") + gardenBonus(game, "loot") + soulBonus(game, "loot") + treasureBonus(game, "loot") + chronicleBonus(game, "loot") + riftBonus(game, "loot") + riftRankBonus(game, "loot") + constellationBonus(game, "loot") + dreamBonus(game, "loot") + dreamRankBonus(game, "loot") + glyphBonus(game, "loot") + museumBonus(game, "loot") + festivalBonus(game, "loot") + festivalRankBonus(game, "loot") + auraActiveBonus(game, "loot") + auraRankBonus(game, "loot") + rhythmActiveBonus(game, "loot") + rhythmRankBonus(game, "loot") + momentumStreakBonus(game, "loot") + momentumPerkBonus(game, "loot") + loadoutBonus(game, "loot") + prismBonus(game, "loot") + bountyBonus(game, "loot") + worldBonus(game, "loot") + prayerBonus(game, "loot");
}

function spellManaCost(game, spell) {
  return Math.max(1, Math.floor(spell.mana * (1 - masteryRank(game, "arcane_focus") * 0.03)));
}

function runeManaCost(game, rune) {
  return Math.max(1, Math.floor(rune.mana * (1 - upgradeLevel(game, "rune_table") * 0.04)));
}

function getRuneCooldown(game, rune) {
  return Math.max(3, rune.cooldown * Math.max(0.62, 1 - upgradeLevel(game, "rune_table") * 0.03 - masteryRank(game, "rune_lore") * 0.02));
}

function isSupplyBeltItem(itemId) {
  return SUPPLY_BELT_ITEM_IDS.includes(itemId) && (items[itemId]?.use === "health" || items[itemId]?.use === "mana" || items[itemId]?.use === "food");
}

function countSupplyBelt(game, itemId) {
  if (!isSupplyBeltItem(itemId)) return 0;
  return Math.max(0, Math.floor(Number(game.supplyBelt?.items?.[itemId] || 0)));
}

function removeSupplyCharge(game, itemId) {
  if (countSupplyBelt(game, itemId) > 0) {
    game.supplyBelt.items[itemId] -= 1;
    if (game.supplyBelt.items[itemId] <= 0) delete game.supplyBelt.items[itemId];
    game.supplyBelt.consumed = Math.max(0, Math.floor(Number(game.supplyBelt.consumed || 0))) + 1;
    return true;
  }
  return removeInventory(game, itemId, 1);
}

function countRunePouch(game, itemId) {
  if (!items[itemId]?.rune) return 0;
  return Math.max(0, Math.floor(Number(game.runePouch?.runes?.[itemId] || 0)));
}

function countRuneCharges(game, itemId) {
  return countRunePouch(game, itemId) + countInventory(game, itemId);
}

function removeRuneCharge(game, itemId) {
  if (countRunePouch(game, itemId) > 0) {
    game.runePouch.runes[itemId] -= 1;
    if (game.runePouch.runes[itemId] <= 0) delete game.runePouch.runes[itemId];
    game.runePouch.casts = Math.max(0, Math.floor(Number(game.runePouch.casts || 0))) + 1;
    return true;
  }
  return removeInventory(game, itemId, 1);
}

function spellPowerMultiplier(game) {
  return (
    1 +
    vocationBonus(game, "spellPower") +
    charmBonus(game, "spellPower") +
    outfitBonus(game, "spellPower") +
    mountBonus(game, "spellPower") +
    trophyBonus(game, "spellPower") +
    expeditionBonus(game, "spellPower") +
    templeBonus(game, "spellPower") +
    upgradeLevel(game, "arcane_library") * 0.06 +
    masteryRank(game, "arcane_focus") * 0.05 +
    relicBonus(game, "spellPower") +
    companionBonus(game, "spellPower") +
    imbuementBonus(game, "spellPower") +
    catalystBonus(game, "spellPower") +
    arenaBonus(game, "spellPower") +
    cardAlbumBonus(game, "spellPower") +
    researchBonus(game, "spellPower") +
    gardenBonus(game, "spellPower") +
    soulBonus(game, "spellPower") +
    treasureBonus(game, "spellPower") +
    chronicleBonus(game, "spellPower") +
    riftBonus(game, "spellPower") +
    riftRankBonus(game, "spellPower") +
    constellationBonus(game, "spellPower") +
    dreamBonus(game, "spellPower") +
    dreamRankBonus(game, "spellPower") +
    glyphBonus(game, "spellPower") +
    museumBonus(game, "spellPower") +
    festivalBonus(game, "spellPower") +
    festivalRankBonus(game, "spellPower") +
    auraActiveBonus(game, "spellPower") +
    auraRankBonus(game, "spellPower") +
    rhythmActiveBonus(game, "spellPower") +
    rhythmRankBonus(game, "spellPower") +
    momentumPerkBonus(game, "spellPower") +
    loadoutBonus(game, "spellPower") +
    skillFocusBonus(game, "spellPower") +
    prismBonus(game, "spellPower") +
    worldBonus(game, "spellPower") +
    prayerBonus(game, "spellPower")
  );
}

function runePowerMultiplier(game) {
  return spellPowerMultiplier(game) + vocationBonus(game, "runePower") + charmBonus(game, "runePower") + upgradeLevel(game, "rune_table") * 0.05 + masteryRank(game, "rune_lore") * 0.05;
}

function upgradeLevel(game, upgradeId) {
  return game.upgrades?.[upgradeId] || 0;
}

function masteryRank(game, nodeId) {
  return game.mastery?.nodes?.[nodeId] || 0;
}

function catalystRank(game, nodeId) {
  return Math.max(0, Math.floor(Number(game.catalysts?.nodes?.[nodeId] || 0)));
}

function getArenaTrialRank(game, trialId) {
  return Math.max(0, Math.floor(Number(game.arenaTrials?.completions?.[trialId] || 0)));
}

function cardRank(game, cardId) {
  return Math.max(0, Math.floor(Number(game.cardAlbum?.owned?.[cardId]?.rank || 0)));
}

function getResearchRank(game, projectId) {
  return Math.max(0, Math.floor(Number(game.researchLab?.ranks?.[projectId] || 0)));
}

function getGardenRank(game, seedId) {
  return Math.max(0, Math.floor(Number(game.relicGarden?.ranks?.[seedId] || 0)));
}

function getSoulNodeRank(game, nodeId) {
  return Math.max(0, Math.floor(Number(game.soulShrine?.nodes?.[nodeId] || 0)));
}

function getTreasureRank(game, chestId) {
  return Math.max(0, Math.floor(Number(game.treasureVault?.ranks?.[chestId] || 0)));
}

function getChronicleNodeRank(game, nodeId) {
  return Math.max(0, Math.floor(Number(game.chronicleLibrary?.nodes?.[nodeId] || 0)));
}

function relicBonus(game, bonus) {
  return relics.reduce((sum, relic) => {
    if (relic.bonus !== bonus || !hasRelic(game, relic.id)) return sum;
    return sum + relic.value;
  }, 0);
}

function renownBonus(game, bonus) {
  return getRenownSummary(game).bonuses[bonus] || 0;
}

function vocationBonus(game, key) {
  const vocation = vocations.find(entry => entry.id === game.vocation?.id);
  if (!vocation) return 0;
  const rank = Math.max(1, Math.min(VOCATION_MAX_RANK, Number(game.vocation?.rank || 1)));
  const bonus = vocation.bonuses.find(entry => entry.key === key);
  if (!bonus) return 0;
  return (bonus.base || 0) + (bonus.perRank || 0) * rank + (game.vocation?.promoted ? bonus.promoted || 0 : 0);
}

function getVocationBonusRows(game, vocation) {
  return vocation.bonuses.map(bonus => ({
    ...bonus,
    value: vocationBonus(game, bonus.key)
  }));
}

function healingPowerMultiplier(game) {
  return spellPowerMultiplier(game) + vocationBonus(game, "healingPower") + charmBonus(game, "healingPower") + templeBonus(game, "healingPower");
}

function supplyHealingMultiplier(game) {
  return 1 + vocationBonus(game, "healingPower") + charmBonus(game, "healingPower") + templeBonus(game, "healingPower");
}

function charmBonus(game, key) {
  return charmNodes.reduce((sum, node) => {
    if (node.bonus !== key) return sum;
    const rank = Math.max(0, Number(game.charms?.nodes?.[node.id] || 0));
    return sum + rank * node.value;
  }, 0);
}

function outfitBonus(game, key) {
  return outfitSets.reduce((sum, outfit) => {
    const rank = Math.max(0, Math.min(outfit.max, Number(game.outfits?.owned?.[outfit.id]?.rank || 0)));
    if (rank <= 0) return sum;
    const passive = rank * (outfit.bonuses?.[key] || 0);
    const equipped = game.outfits?.equippedId === outfit.id ? rank * (outfit.equippedBonuses?.[key] || 0) : 0;
    return sum + passive + equipped;
  }, 0);
}

function mountBonus(game, key) {
  return mountStable.reduce((sum, mount) => {
    const rank = Math.max(0, Math.min(mount.max, Number(game.mounts?.owned?.[mount.id]?.rank || 0)));
    if (rank <= 0) return sum;
    const passive = rank * (mount.bonuses?.[key] || 0);
    const equipped = game.mounts?.equippedId === mount.id ? rank * (mount.equippedBonuses?.[key] || 0) : 0;
    return sum + passive + equipped;
  }, 0);
}

function templeBonus(game, key) {
  return templeBlessings.reduce((sum, blessing) => {
    if (blessing.bonus !== key || !game.temple?.blessings?.[blessing.id]) return sum;
    return sum + blessing.value;
  }, 0);
}

function forgeBonus(game, key) {
  return forgeOrders.reduce((sum, order) => {
    if (order.bonus !== key) return sum;
    const rank = Math.max(0, Number(game.forge?.orders?.[order.id] || 0));
    return sum + rank * order.value;
  }, 0);
}

function getForgeDust(game) {
  return Math.max(0, Math.floor(Number(game.forge?.dust || 0)));
}

function getForgeCores(game) {
  return Math.max(0, Math.floor(Number(game.forge?.cores || 0)));
}

function awardForgeMaterials(game, value) {
  if (!game.forge) game.forge = normalizeForge();
  game.forge.dust = getForgeDust(game) + Math.max(0, Math.floor(Number(value.dust || 0)));
  game.forge.cores = getForgeCores(game) + Math.max(0, Math.floor(Number(value.cores || 0)));
  game.forge.salvaged = Math.max(0, Number(game.forge.salvaged || 0)) + Math.max(0, Math.floor(Number(value.qty || 0)));
}

function spendForgeMaterials(game, cost) {
  if (!game.forge) game.forge = normalizeForge();
  game.forge.dust = Math.max(0, getForgeDust(game) - Math.max(0, Math.floor(Number(cost.dust || 0))));
  game.forge.cores = Math.max(0, getForgeCores(game) - Math.max(0, Math.floor(Number(cost.cores || 0))));
}

function getHouseDeed(game) {
  return houseDeeds.find(deed => deed.id === game.housing?.deedId) || null;
}

function housingBonus(game, key) {
  const deed = getHouseDeed(game);
  if (!deed) return 0;
  const deedBonus = deed.bonuses?.[key] || 0;
  const furnitureBonus = houseFurnishings.reduce((sum, furnishing) => {
    const rank = Math.max(0, Number(game.housing?.furniture?.[furnishing.id] || 0));
    return sum + rank * (furnishing.bonuses?.[key] || 0);
  }, 0);
  return deedBonus + furnitureBonus;
}

function trophyBonus(game, key) {
  return trophyCases.reduce((sum, trophy) => {
    if (!game.trophies?.mounted?.[trophy.id]) return sum;
    return sum + (trophy.bonuses?.[key] || 0);
  }, 0);
}

function getMountedTrophyCount(game) {
  return trophyCases.filter(trophy => Boolean(game.trophies?.mounted?.[trophy.id])).length;
}

function getTrophySlotMax(game) {
  const deed = getHouseDeed(game);
  if (!deed) return 0;
  const wallRank = Math.max(0, Math.floor(Number(game.housing?.furniture?.trophy_wall || 0)));
  return Math.max(1, deed.rooms + wallRank * 2);
}

function getTrophyCost(trophy) {
  return {
    gold: Math.max(0, Math.floor(Number(trophy.cost?.gold || 0))),
    items: Object.fromEntries(
      Object.entries(trophy.cost?.items || {}).map(([id, qty]) => [id, Math.max(0, Math.floor(Number(qty || 0)))])
    )
  };
}

function trophyRequirementLines(game, trophy) {
  const req = trophy.requirement || {};
  const lines = [];

  if (trophy.minLevel) {
    lines.push({ label: `Level ${trophy.minLevel}`, done: game.player.level >= trophy.minLevel });
  }

  if (req.totalKills) {
    const kills = Math.max(0, Math.floor(Number(game.totals?.kills || 0)));
    lines.push({ label: `Kills: ${kills}/${req.totalKills}`, done: kills >= req.totalKills });
  }

  Object.entries(req.bosses || {}).forEach(([id, qty]) => {
    const kills = Math.max(0, Math.floor(Number(game.bosses?.[id]?.kills || 0)));
    lines.push({ label: `${bosses[id]?.name || id}: ${kills}/${qty}`, done: kills >= qty });
  });

  Object.entries(req.dungeons || {}).forEach(([id, qty]) => {
    const dungeon = dungeons.find(entry => entry.id === id);
    const clears = Math.max(0, Math.floor(Number(game.dungeons?.completions?.[id] || 0)));
    lines.push({ label: `${dungeon?.name || id}: ${clears}/${qty}`, done: clears >= qty });
  });

  return lines;
}

function imbuementBonus(game, key) {
  return imbuements.reduce((sum, imbuement) => {
    if ((game.imbuements?.active?.[imbuement.id] || 0) <= 0) return sum;
    return sum + (imbuement.bonuses?.[key] || 0);
  }, 0);
}

function getRestedXpMax(game) {
  const deed = getHouseDeed(game);
  if (!deed) return 0;
  const furnitureRanks = houseFurnishings.reduce((sum, furnishing) => sum + Math.max(0, Number(game.housing?.furniture?.[furnishing.id] || 0)), 0);
  return Math.floor(deed.restedMax + game.player.level * 18 + furnitureRanks * 115 + housingBonus(game, "restGain") * 240);
}

function getHousingRestGain(game) {
  if (!getHouseDeed(game)) return 0;
  return 0.32 + housingBonus(game, "restGain") + campfireBonus(game, "restGain") + Math.min(0.5, game.player.level * 0.004);
}

function processHousingSecond(game) {
  if (game.hunting || !getHouseDeed(game)) return;
  const max = getRestedXpMax(game);
  if (max <= 0) return;
  game.housing.restedXp = Math.min(max, Math.max(0, Number(game.housing?.restedXp || 0)) + getHousingRestGain(game));
}

function processCampfireSecond(game, seconds = 1) {
  if (game.hunting) return;
  if (!game.campfireWorkshop) game.campfireWorkshop = normalizeCampfireWorkshop();
  const activeTraining = Boolean(game.training?.activeId && game.training?.stamina > 0);
  const baseGain = activeTraining ? 0.018 : 0.032;
  const gain = baseGain * seconds * (1 + campfireBonus(game, "emberGain"));
  if (gain <= 0) return;
  game.campfireWorkshop.embers = Math.max(0, Number(game.campfireWorkshop.embers || 0)) + gain;
  game.campfireWorkshop.totalEmbers = Math.max(0, Number(game.campfireWorkshop.totalEmbers || 0)) + gain;
  game.campfireWorkshop.restSeconds = Math.max(0, Math.floor(Number(game.campfireWorkshop.restSeconds || 0))) + seconds;
}

function consumeHousingRestedXp(game, amount) {
  const pool = Math.max(0, Math.floor(Number(game.housing?.restedXp || 0)));
  if (!pool || amount <= 0) return 0;
  const bonusRate = 0.12 + housingBonus(game, "restedXp") + campfireBonus(game, "restedXp");
  const extra = Math.min(pool, Math.max(1, Math.floor(amount * bonusRate)));
  game.housing.restedXp = Math.max(0, Number(game.housing.restedXp || 0) - extra);
  game.housing.restedSpent = Math.max(0, Number(game.housing.restedSpent || 0)) + extra;
  return extra;
}

function canPayHouseCost(game, cost) {
  if (game.player.gold < cost.gold) return false;
  return Object.entries(cost.items || {}).every(([id, qty]) => countOwnedItem(game, id) >= qty);
}

function canPayItemCost(game, cost) {
  if (game.player.gold < (cost?.gold || 0)) return false;
  return Object.entries(cost?.items || {}).every(([id, qty]) => countOwnedItem(game, id) >= qty);
}

function getCostMissing(game, cost) {
  const missing = [];
  if (game.player.gold < (cost.gold || 0)) {
    missing.push({ id: "gold", name: "Gold", have: game.player.gold, need: cost.gold || 0 });
  }
  Object.entries(cost.items || {}).forEach(([id, qty]) => {
    const have = countOwnedItem(game, id);
    if (have < qty) missing.push({ id, name: items[id]?.name || id, have, need: qty });
  });
  return missing;
}

function payHouseCost(game, cost) {
  game.player.gold -= cost.gold;
  Object.entries(cost.items || {}).forEach(([id, qty]) => {
    if (qty > 0) removeOwnedItem(game, id, qty);
  });
}

function payItemCost(game, cost) {
  game.player.gold -= cost?.gold || 0;
  Object.entries(cost?.items || {}).forEach(([id, qty]) => {
    if (qty > 0) removeOwnedItem(game, id, qty);
  });
}

function canPayImbuementCost(game, cost) {
  if (game.player.gold < (cost?.gold || 0)) return false;
  return Object.entries(cost?.items || {}).every(([id, qty]) => countOwnedItem(game, id) >= qty);
}

function payImbuementCost(game, cost) {
  game.player.gold -= cost?.gold || 0;
  Object.entries(cost?.items || {}).forEach(([id, qty]) => {
    if (qty > 0) removeOwnedItem(game, id, qty);
  });
}

function getMarketRotationIds(rotationIndex = 0) {
  if (!marketOrders.length) return [];
  const size = Math.min(8, marketOrders.length);
  const start = Math.max(0, Math.floor(Number(rotationIndex || 0))) % marketOrders.length;
  const ids = [];
  for (let offset = 0; offset < size; offset += 1) {
    ids.push(marketOrders[(start + offset) % marketOrders.length].id);
  }
  return ids;
}

function getNoticeRotationIds(rotationIndex = 0) {
  if (!noticeOrders.length) return [];
  const size = Math.min(4, noticeOrders.length);
  const start = Math.max(0, Math.floor(Number(rotationIndex || 0)) * 3) % noticeOrders.length;
  const ids = [];
  for (let offset = 0; offset < size; offset += 1) {
    ids.push(noticeOrders[(start + offset) % noticeOrders.length].id);
  }
  return ids;
}

function getBountyRotationIds(rotationIndex = 0) {
  if (!bountyMissions.length) return [];
  const size = Math.min(4, bountyMissions.length);
  const start = Math.max(0, Math.floor(Number(rotationIndex || 0)) * 2) % bountyMissions.length;
  const ids = [];
  for (let offset = 0; offset < size; offset += 1) {
    ids.push(bountyMissions[(start + offset) % bountyMissions.length].id);
  }
  return ids;
}

function getNoticeStatValue(game, stat) {
  if (stat === "kills") return Math.max(0, Math.floor(Number(game.totals?.kills || 0)));
  if (stat === "goldLooted") return Math.max(0, Math.floor(Number(game.totals?.goldLooted || 0)));
  if (stat === "staminaSpent") return Math.max(0, Math.floor(Number(game.stamina?.spentSeconds || 0)));
  if (stat === "trainingSeconds") return Math.max(0, Math.floor(Number(game.training?.totalSeconds || 0)));
  if (stat === "hirelingParcels") return Math.max(0, Math.floor(Number(game.hirelings?.parcels || 0)));
  if (stat === "marketDeals") return Math.max(0, Math.floor(Number(game.market?.deals || 0)));
  if (stat === "depotItems") {
    return Object.values(game.depot?.items || {}).reduce((sum, qty) => sum + Math.max(0, Math.floor(Number(qty || 0))), 0);
  }
  if (stat === "runesCast") return Math.max(0, Math.floor(Number(game.totals?.runesCast || 0)));
  if (stat === "expeditions") return Math.max(0, Math.floor(Number(game.expeditions?.totalRuns || 0)));
  if (stat === "bestiaryTiers") return getBestiarySummary(game).earnedTiers;
  return 0;
}

function getBountyStatValue(game, stat) {
  if (stat === "kills") return Math.max(0, Math.floor(Number(game.totals?.kills || 0)));
  if (stat === "goldLooted") return Math.max(0, Math.floor(Number(game.totals?.goldLooted || 0)));
  if (stat === "greenKills") return Math.max(0, Math.floor(Number(game.stamina?.greenKills || 0)));
  if (stat === "prismShards") return Math.max(0, Math.floor(Number(game.prismLab?.totalShards || game.prismLab?.shards || 0)));
  if (stat === "rhythmSparks") return Math.max(0, Math.floor(Number(game.battleRhythm?.totalSparks || game.battleRhythm?.sparks || 0)));
  if (stat === "campfireEmbers") return Math.max(0, Math.floor(Number(game.campfireWorkshop?.totalEmbers || game.campfireWorkshop?.embers || 0)));
  if (stat === "bossKills") return Object.values(game.bosses || {}).reduce((sum, boss) => sum + Math.max(0, Math.floor(Number(boss?.kills || 0))), 0);
  if (stat === "routeRuns") return Math.max(0, Math.floor(Number(game.expeditions?.totalRuns || 0)));
  return getNoticeStatValue(game, stat);
}

function formatNoticeStatValue(stat, value) {
  const safe = Math.max(0, Math.floor(Number(value || 0)));
  if (stat === "staminaSpent" || stat === "trainingSeconds") return formatTime(safe);
  return formatNumber(safe);
}

function formatBountyStatValue(stat, value) {
  const safe = Math.max(0, Math.floor(Number(value || 0)));
  if (stat === "staminaSpent" || stat === "trainingSeconds") return formatTime(safe);
  return formatNumber(safe);
}

function formatNoticeReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${reward.item[1]} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.writs) parts.push(`${reward.writs} writ${reward.writs === 1 ? "" : "s"}`);
  return parts.join(" | ");
}

function formatBountyReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${reward.item[1]} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.medals) parts.push(`${reward.medals} medals`);
  if (reward.shards) parts.push(`${formatNumber(reward.shards)} shards`);
  if (reward.sparks) parts.push(`${formatNumber(reward.sparks)} sparks`);
  if (reward.embers) parts.push(`${formatNumber(reward.embers)} embers`);
  if (reward.writs) parts.push(`${reward.writs} writs`);
  if (reward.masteryPoints) parts.push(`${reward.masteryPoints} mastery`);
  return parts.join(" | ");
}

function grantBountyReward(game, reward = {}) {
  const parts = [];
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, reward.gold);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    addInventory(game, reward.item[0], reward.item[1]);
    parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  }
  if (reward.medals) {
    const medals = Math.max(1, Math.floor(reward.medals * (1 + bountyBonus(game, "medals"))));
    game.bountyBoard.medals = Math.max(0, Math.floor(Number(game.bountyBoard.medals || 0))) + medals;
    game.bountyBoard.totalMedals = Math.max(0, Math.floor(Number(game.bountyBoard.totalMedals || 0))) + medals;
    parts.push(`+${formatNumber(medals)} medals`);
  }
  if (reward.shards) {
    if (!game.prismLab) game.prismLab = normalizePrismLab();
    game.prismLab.shards = Math.max(0, Math.floor(Number(game.prismLab.shards || 0))) + reward.shards;
    game.prismLab.totalShards = Math.max(0, Math.floor(Number(game.prismLab.totalShards || 0))) + reward.shards;
    parts.push(`+${formatNumber(reward.shards)} shards`);
  }
  if (reward.sparks) {
    if (!game.battleRhythm) game.battleRhythm = normalizeBattleRhythm();
    game.battleRhythm.sparks = Math.max(0, Math.floor(Number(game.battleRhythm.sparks || 0))) + reward.sparks;
    game.battleRhythm.totalSparks = Math.max(0, Math.floor(Number(game.battleRhythm.totalSparks || 0))) + reward.sparks;
    parts.push(`+${formatNumber(reward.sparks)} sparks`);
  }
  if (reward.embers) {
    if (!game.campfireWorkshop) game.campfireWorkshop = normalizeCampfireWorkshop();
    game.campfireWorkshop.embers = Math.max(0, Number(game.campfireWorkshop.embers || 0)) + reward.embers;
    game.campfireWorkshop.totalEmbers = Math.max(0, Number(game.campfireWorkshop.totalEmbers || 0)) + reward.embers;
    parts.push(`+${formatNumber(reward.embers)} embers`);
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
    parts.push(`+${formatNumber(reward.writs)} writs`);
  }
  if (reward.masteryPoints) {
    game.mastery.points += reward.masteryPoints;
    parts.push(`+${formatNumber(reward.masteryPoints)} mastery`);
  }
  return { text: parts.join(", ") || "The bounty clerk nods." };
}

function getSeasonPoints(game) {
  const bestiary = getBestiarySummary(game);
  const completedDungeons = Object.values(game.dungeons?.completions || {}).reduce((sum, value) => sum + Math.max(0, Math.floor(Number(value || 0))), 0);
  const upgradeRanks = Object.values(game.upgrades || {}).reduce((sum, value) => sum + Math.max(0, Math.floor(Number(value || 0))), 0);
  const outfitRanks = Object.values(game.outfits?.owned || {}).reduce((sum, row) => sum + Math.max(0, Math.floor(Number(row?.rank || 0))), 0);
  const mountRanks = Object.values(game.mounts?.owned || {}).reduce((sum, row) => sum + Math.max(0, Math.floor(Number(row?.rank || 0))), 0);
  return Math.floor(
    game.player.level * 18 +
    Math.max(0, Number(game.totals?.kills || 0)) * 0.35 +
    Math.max(0, Number(game.totals?.goldLooted || 0)) * 0.018 +
    Math.max(0, Number(game.noticeBoard?.completions || 0)) * 34 +
    Math.max(0, Number(game.market?.deals || 0)) * 28 +
    Math.max(0, Number(game.expeditions?.totalRuns || 0)) * 36 +
    Math.max(0, Number(game.prey?.activations || 0)) * 18 +
    bestiary.earnedTiers * 22 +
    completedDungeons * 42 +
    upgradeRanks * 10 +
    outfitRanks * 8 +
    mountRanks * 8
  );
}

function formatSeasonReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${reward.item[1]} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${reward.masteryPoints} mastery`);
  if (reward.charmPoints) parts.push(`${reward.charmPoints} charms`);
  if (reward.writs) parts.push(`${reward.writs} writs`);
  return parts.join(" | ");
}

function formatBoostCost(cost = {}) {
  const parts = [];
  if (cost.gold) parts.push(`${formatNumber(cost.gold)} gp`);
  if (cost.writs) parts.push(`${formatNumber(cost.writs)} writ${cost.writs === 1 ? "" : "s"}`);
  return parts.join(" | ") || "Free";
}

function formatBoostBonus(boost) {
  const value = Math.round((boost.value || 0) * 100);
  const labels = {
    damage: "damage",
    gold: "gold gains",
    xp: "XP gains",
    loot: "loot chance",
    routeSpeed: "route speed",
    craftSpeed: "crafting speed"
  };
  return `${labels[boost.bonus] || boost.bonus} +${value}% for ${formatTime(boost.duration || 0)}.`;
}

function formatFortuneReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${formatNumber(reward.masteryPoints)} mastery`);
  if (reward.charmPoints) parts.push(`${formatNumber(reward.charmPoints)} charms`);
  if (reward.writs) parts.push(`${formatNumber(reward.writs)} writs`);
  return parts.join(" | ") || "Mystery reward";
}

function grantFortuneReward(game, reward = {}) {
  const parts = [];
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, reward.gold);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    addInventory(game, reward.item[0], reward.item[1]);
    parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  }
  if (reward.masteryPoints) {
    game.mastery.points += reward.masteryPoints;
    parts.push(`+${formatNumber(reward.masteryPoints)} mastery`);
  }
  if (reward.charmPoints) {
    if (!game.charms) game.charms = { points: 0, claimed: {}, nodes: {} };
    game.charms.points = Math.max(0, Math.floor(Number(game.charms.points || 0))) + reward.charmPoints;
    parts.push(`+${formatNumber(reward.charmPoints)} charms`);
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
    parts.push(`+${formatNumber(reward.writs)} writs`);
  }
  return { text: parts.join(", ") || "The wheel glows quietly." };
}

function grantAlchemyReward(game, brew) {
  const reward = brew.reward || {};
  const parts = [];
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, reward.gold);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    addInventory(game, reward.item[0], reward.item[1]);
    parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  }
  if (reward.masteryPoints) {
    game.mastery.points += reward.masteryPoints;
    parts.push(`+${formatNumber(reward.masteryPoints)} mastery`);
  }
  if (reward.charmPoints) {
    if (!game.charms) game.charms = { points: 0, claimed: {}, nodes: {} };
    game.charms.points = Math.max(0, Math.floor(Number(game.charms.points || 0))) + reward.charmPoints;
    parts.push(`+${formatNumber(reward.charmPoints)} charms`);
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
    parts.push(`+${formatNumber(reward.writs)} writs`);
  }
  if (reward.buff) {
    game.buffs[reward.buff] = Math.max(game.buffs?.[reward.buff] || 0, reward.buffSeconds || 0);
    parts.push(`${formatBuffName(reward.buff)} ${formatTime(reward.buffSeconds || 0)}`);
  }
  return { text: parts.join(", ") || "The flask settles." };
}

function grantArenaReward(game, trial) {
  const reward = trial.reward || {};
  const parts = [];
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, reward.gold);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    addInventory(game, reward.item[0], reward.item[1]);
    parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  }
  if (reward.masteryPoints) {
    game.mastery.points += reward.masteryPoints;
    parts.push(`+${formatNumber(reward.masteryPoints)} mastery`);
  }
  if (reward.charmPoints) {
    if (!game.charms) game.charms = { points: 0, claimed: {}, nodes: {} };
    game.charms.points = Math.max(0, Math.floor(Number(game.charms.points || 0))) + reward.charmPoints;
    parts.push(`+${formatNumber(reward.charmPoints)} charms`);
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
    parts.push(`+${formatNumber(reward.writs)} writs`);
  }
  return { text: parts.join(", ") || "Arena rank improved." };
}

function grantResearchReward(game, project) {
  const reward = project.reward || {};
  const parts = [];
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, reward.gold);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    addInventory(game, reward.item[0], reward.item[1]);
    parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  }
  if (reward.masteryPoints) {
    game.mastery.points += reward.masteryPoints;
    parts.push(`+${formatNumber(reward.masteryPoints)} mastery`);
  }
  if (reward.charmPoints) {
    if (!game.charms) game.charms = { points: 0, claimed: {}, nodes: {} };
    game.charms.points = Math.max(0, Math.floor(Number(game.charms.points || 0))) + reward.charmPoints;
    parts.push(`+${formatNumber(reward.charmPoints)} charms`);
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
    parts.push(`+${formatNumber(reward.writs)} writs`);
  }
  return { text: parts.join(", ") || "New notes archived." };
}

function getResearchCost(game, projectId) {
  const project = researchProjects.find(entry => entry.id === projectId);
  if (!project) return { gold: 0, items: {} };
  const rank = getResearchRank(game, project.id);
  const itemCost = {};
  Object.entries(project.costItems || {}).forEach(([id, qty]) => {
    const amount = Math.max(0, Math.floor(Number(qty || 0)));
    if (amount > 0) itemCost[id] = Math.max(1, Math.ceil(amount * (1 + rank * 0.42)));
  });
  const labDiscount = Math.min(0.16, researchBonus(game, "craftSpeed") * 0.22 + catalystBonus(game, "craftSpeed") * 0.14);
  return {
    gold: Math.max(0, Math.floor(project.baseCost * project.costScale ** rank * Math.max(0.72, 1 - labDiscount))),
    items: itemCost
  };
}

function getResearchDuration(game, project) {
  const speed = 1 + researchBonus(game, "craftSpeed") + boostBonus(game, "craftSpeed") * 0.5 + catalystBonus(game, "craftSpeed") * 0.45 + cardAlbumBonus(game, "craftSpeed") * 0.45 + masteryRank(game, "arcane_focus") * 0.025;
  return Math.max(30, Math.ceil((project.duration || 180) / Math.max(0.5, speed)));
}

function formatResearchCost(cost = {}) {
  const parts = [];
  if (cost.gold) parts.push(`${formatNumber(cost.gold)} gp`);
  Object.entries(cost.items || {}).forEach(([id, qty]) => {
    if (qty > 0) parts.push(`${formatNumber(qty)} ${items[id]?.name || id}`);
  });
  return parts.join(" | ") || "Free";
}

function formatResearchReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${formatNumber(reward.masteryPoints)} mastery`);
  if (reward.charmPoints) parts.push(`${formatNumber(reward.charmPoints)} charms`);
  if (reward.writs) parts.push(`${formatNumber(reward.writs)} writs`);
  return parts.join(" | ") || "Research notes";
}

function formatResearchBonus(project, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (project.value || 0);
  if (["hp", "mana", "capacity", "depotCapacity"].includes(project.bonus)) return `${project.bonus} +${formatNumber(Math.floor(value))}`;
  return `${project.bonus} +${Math.round(value * 1000) / 10}%`;
}

function grantGardenReward(game, seed) {
  const reward = seed.reward || {};
  const parts = [];
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, reward.gold);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    addInventory(game, reward.item[0], reward.item[1]);
    parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  }
  if (reward.masteryPoints) {
    game.mastery.points += reward.masteryPoints;
    parts.push(`+${formatNumber(reward.masteryPoints)} mastery`);
  }
  if (reward.charmPoints) {
    if (!game.charms) game.charms = { points: 0, claimed: {}, nodes: {} };
    game.charms.points = Math.max(0, Math.floor(Number(game.charms.points || 0))) + reward.charmPoints;
    parts.push(`+${formatNumber(reward.charmPoints)} charms`);
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
    parts.push(`+${formatNumber(reward.writs)} writs`);
  }
  return { text: parts.join(", ") || "Garden growth archived." };
}

function getGardenSeedCost(game, seedId) {
  const seed = gardenSeeds.find(entry => entry.id === seedId);
  if (!seed) return { gold: 0, items: {} };
  const rank = getGardenRank(game, seed.id);
  const itemCost = {};
  Object.entries(seed.cost?.items || {}).forEach(([id, qty]) => {
    const amount = Math.max(0, Math.floor(Number(qty || 0)));
    if (amount > 0) itemCost[id] = Math.max(1, Math.ceil(amount * (1 + rank * 0.3)));
  });
  const discount = Math.min(0.14, gardenBonus(game, "craftSpeed") * 0.22 + researchBonus(game, "craftSpeed") * 0.16);
  return {
    gold: Math.max(0, Math.floor((seed.cost?.gold || 0) * (1 + rank * 0.34) * Math.max(0.72, 1 - discount))),
    items: itemCost
  };
}

function getGardenSeedDuration(game, seed) {
  const speed = 1 + gardenBonus(game, "craftSpeed") + researchBonus(game, "craftSpeed") * 0.5 + boostBonus(game, "craftSpeed") * 0.35 + catalystBonus(game, "craftSpeed") * 0.35 + cardAlbumBonus(game, "craftSpeed") * 0.3;
  return Math.max(30, Math.ceil((seed.duration || 180) / Math.max(0.5, speed)));
}

function formatGardenCost(cost = {}) {
  const parts = [];
  if (cost.gold) parts.push(`${formatNumber(cost.gold)} gp`);
  Object.entries(cost.items || {}).forEach(([id, qty]) => {
    if (qty > 0) parts.push(`${formatNumber(qty)} ${items[id]?.name || id}`);
  });
  return parts.join(" | ") || "Free";
}

function formatGardenReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${formatNumber(reward.masteryPoints)} mastery`);
  if (reward.charmPoints) parts.push(`${formatNumber(reward.charmPoints)} charms`);
  if (reward.writs) parts.push(`${formatNumber(reward.writs)} writs`);
  return parts.join(" | ") || "Garden yield";
}

function formatGardenBonus(seed, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (seed.value || 0);
  if (["hp", "mana", "capacity", "depotCapacity"].includes(seed.bonus)) return `${seed.bonus} +${formatNumber(Math.floor(value))}`;
  return `${seed.bonus} +${Math.round(value * 1000) / 10}%`;
}

function getSoulNodeCost(game, nodeId) {
  const node = soulNodes.find(entry => entry.id === nodeId);
  if (!node) return 0;
  const rank = getSoulNodeRank(game, node.id);
  const discount = Math.min(0.12, catalystBonus(game, "loot") * 0.08 + researchBonus(game, "loot") * 0.08);
  return Math.max(1, Math.floor(node.baseCost * node.costScale ** rank * Math.max(0.78, 1 - discount)));
}

function formatSoulBonus(node, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (node.value || 0);
  if (["hp", "mana", "capacity", "depotCapacity"].includes(node.bonus)) return `${node.bonus} +${formatNumber(Math.floor(value))}`;
  return `${node.bonus} +${Math.round(value * 1000) / 10}%`;
}

function getTreasureChestCost(game, chestId) {
  const chest = treasureChests.find(entry => entry.id === chestId);
  if (!chest) return 0;
  const rank = getTreasureRank(game, chest.id);
  const discount = Math.min(0.16, soulBonus(game, "loot") * 0.1 + researchBonus(game, "loot") * 0.08);
  return Math.max(1, Math.floor(chest.cost * (1 + rank * 0.18) * Math.max(0.76, 1 - discount)));
}

function grantTreasureReward(game, chest) {
  const reward = rollTreasureReward(game, chest);
  const amount = randomInt(reward.min || 1, reward.max || reward.min || 1);
  let text = "";
  let rare = false;
  if (reward.type === "xp") {
    const xp = applyXpBonus(game, amount);
    addPlayerXp(game, xp);
    text = `+${formatNumber(xp)} XP`;
  } else if (reward.type === "gold") {
    const gold = applyGoldBonus(game, amount);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    text = `+${formatNumber(gold)} gold`;
  } else if (reward.type === "item") {
    addInventory(game, reward.itemId, amount);
    rare = ["chaos_orb", "phoenix_feather", "crystal_sword", "warlock_rune"].includes(reward.itemId);
    text = `${formatNumber(amount)} ${items[reward.itemId]?.name || reward.itemId}`;
  } else if (reward.type === "masteryPoints") {
    game.mastery.points += amount;
    rare = true;
    text = `+${formatNumber(amount)} mastery`;
  } else if (reward.type === "writs") {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + amount;
    text = `+${formatNumber(amount)} writs`;
  } else if (reward.type === "essence") {
    if (!game.soulShrine) game.soulShrine = normalizeSoulShrine();
    game.soulShrine.essence = Math.max(0, Math.floor(Number(game.soulShrine.essence || 0))) + amount;
    game.soulShrine.totalEssence = Math.max(0, Math.floor(Number(game.soulShrine.totalEssence || 0))) + amount;
    text = `+${formatNumber(amount)} soul essence`;
  }
  return { text: text || "Vault dust", rare: rare || (reward.weight || 0) <= 5 };
}

function rollTreasureReward(game, chest) {
  const pity = Math.max(0, Math.floor(Number(game.treasureVault?.pity?.[chest.id] || 0)));
  const rewards = (chest.rewards || []).map(reward => ({
    ...reward,
    weight: Math.max(1, Number(reward.weight || 1)) + ((reward.weight || 0) <= 5 ? pity * 1.8 : 0)
  }));
  const total = rewards.reduce((sum, reward) => sum + reward.weight, 0);
  let roll = Math.random() * total;
  for (const reward of rewards) {
    roll -= reward.weight;
    if (roll <= 0) return reward;
  }
  return rewards[rewards.length - 1] || { type: "gold", min: 1, max: 1 };
}

function formatTreasureRewards(rewards = []) {
  return rewards
    .slice(0, 4)
    .map(reward => {
      if (reward.type === "xp") return "XP";
      if (reward.type === "gold") return "Gold";
      if (reward.type === "item") return items[reward.itemId]?.name || reward.itemId;
      if (reward.type === "masteryPoints") return "Mastery";
      if (reward.type === "writs") return "Writs";
      if (reward.type === "essence") return "Essence";
      return reward.type;
    })
    .join(" | ");
}

function formatTreasureBonus(chest, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (chest.value || 0);
  if (["hp", "mana", "capacity", "depotCapacity"].includes(chest.bonus)) return `${chest.bonus} +${formatNumber(Math.floor(value))}`;
  return `${chest.bonus} +${Math.round(value * 1000) / 10}%`;
}

function getChronicleEntryStatus(game, entry) {
  const requirements = (entry.requirements || []).map(req => {
    const value = getChronicleStat(game, req.stat);
    const target = Math.max(1, Math.floor(Number(req.target || 1)));
    return {
      ...req,
      value,
      target,
      done: value >= target,
      percent: Math.min(100, (value / target) * 100)
    };
  });
  const complete = requirements.length ? requirements.every(req => req.done) : false;
  const percent = requirements.length
    ? requirements.reduce((sum, req) => sum + req.percent, 0) / requirements.length
    : 0;
  return { requirements, complete, percent: Math.min(100, percent) };
}

function getChronicleStat(game, stat) {
  if (stat === "level") return Math.max(0, Math.floor(Number(game.player?.level || 0)));
  if (stat === "kills") return Math.max(0, Math.floor(Number(game.totals?.kills || 0)));
  if (stat === "goldLooted") return Math.max(0, Math.floor(Number(game.totals?.goldLooted || 0)));
  if (stat === "runesCast") return Math.max(0, Math.floor(Number(game.totals?.runesCast || 0)));
  if (stat === "vaultOpened") return Math.max(0, Math.floor(Number(game.treasureVault?.opened || 0)));
  if (stat === "soulRanks") return Object.values(game.soulShrine?.nodes || {}).reduce((sum, rank) => sum + Math.max(0, Math.floor(Number(rank || 0))), 0);
  if (stat === "gardenHarvests") return Math.max(0, Math.floor(Number(game.relicGarden?.harvests || 0)));
  if (stat === "researchCompleted") return Math.max(0, Math.floor(Number(game.researchLab?.completed || 0)));
  if (stat === "arenaVictories") return Math.max(0, Math.floor(Number(game.arenaTrials?.victories || 0)));
  if (stat === "cardPacks") return Math.max(0, Math.floor(Number(game.cardAlbum?.packsOpened || 0)));
  if (stat === "bestiaryKills") return Object.values(game.bestiary || {}).reduce((sum, kills) => sum + Math.max(0, Math.floor(Number(kills || 0))), 0);
  if (stat === "dungeonClears") return Object.values(game.dungeons?.completions || {}).reduce((sum, clears) => sum + Math.max(0, Math.floor(Number(clears || 0))), 0);
  return 0;
}

function grantChronicleReward(game, reward = {}) {
  const parts = [];
  if (!game.chronicleLibrary) game.chronicleLibrary = normalizeChronicleLibrary();
  if (reward.pages) {
    game.chronicleLibrary.pages = Math.max(0, Math.floor(Number(game.chronicleLibrary.pages || 0))) + reward.pages;
    game.chronicleLibrary.totalPages = Math.max(0, Math.floor(Number(game.chronicleLibrary.totalPages || 0))) + reward.pages;
    parts.push(`+${formatNumber(reward.pages)} pages`);
  }
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, reward.gold);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    addInventory(game, reward.item[0], reward.item[1]);
    parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  }
  if (reward.masteryPoints) {
    game.mastery.points += reward.masteryPoints;
    parts.push(`+${formatNumber(reward.masteryPoints)} mastery`);
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
    parts.push(`+${formatNumber(reward.writs)} writs`);
  }
  if (reward.fragments) {
    if (!game.treasureVault) game.treasureVault = normalizeTreasureVault();
    game.treasureVault.fragments = Math.max(0, Math.floor(Number(game.treasureVault.fragments || 0))) + reward.fragments;
    game.treasureVault.totalFragments = Math.max(0, Math.floor(Number(game.treasureVault.totalFragments || 0))) + reward.fragments;
    parts.push(`+${formatNumber(reward.fragments)} fragments`);
  }
  if (reward.essence) {
    if (!game.soulShrine) game.soulShrine = normalizeSoulShrine();
    game.soulShrine.essence = Math.max(0, Math.floor(Number(game.soulShrine.essence || 0))) + reward.essence;
    game.soulShrine.totalEssence = Math.max(0, Math.floor(Number(game.soulShrine.totalEssence || 0))) + reward.essence;
    parts.push(`+${formatNumber(reward.essence)} essence`);
  }
  return { text: parts.join(", ") || "Chronicle updated." };
}

function formatChronicleReward(reward = {}) {
  const parts = [];
  if (reward.pages) parts.push(`${formatNumber(reward.pages)} pages`);
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${formatNumber(reward.masteryPoints)} mastery`);
  if (reward.writs) parts.push(`${formatNumber(reward.writs)} writs`);
  if (reward.fragments) parts.push(`${formatNumber(reward.fragments)} fragments`);
  if (reward.essence) parts.push(`${formatNumber(reward.essence)} essence`);
  return parts.join(" | ") || "Pages";
}

function getChronicleNodeCost(game, nodeId) {
  const node = chronicleNodes.find(entry => entry.id === nodeId);
  if (!node) return 0;
  const rank = getChronicleNodeRank(game, node.id);
  return Math.max(1, Math.floor(node.baseCost * node.costScale ** rank));
}

function formatChronicleBonus(node, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (node.value || 0);
  if (["hp", "mana", "capacity", "depotCapacity"].includes(node.bonus)) return `${node.bonus} +${formatNumber(Math.floor(value))}`;
  return `${node.bonus} +${Math.round(value * 1000) / 10}%`;
}

function grantRiftReward(game, rift) {
  const reward = rift.reward || {};
  const parts = [];
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, reward.gold);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    addInventory(game, reward.item[0], reward.item[1]);
    parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  }
  if (reward.masteryPoints) {
    game.mastery.points += reward.masteryPoints;
    parts.push(`+${formatNumber(reward.masteryPoints)} mastery`);
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
    parts.push(`+${formatNumber(reward.writs)} writs`);
  }
  if (reward.fragments) {
    if (!game.treasureVault) game.treasureVault = normalizeTreasureVault();
    game.treasureVault.fragments = Math.max(0, Math.floor(Number(game.treasureVault.fragments || 0))) + reward.fragments;
    game.treasureVault.totalFragments = Math.max(0, Math.floor(Number(game.treasureVault.totalFragments || 0))) + reward.fragments;
    parts.push(`+${formatNumber(reward.fragments)} fragments`);
  }
  if (reward.essence) {
    if (!game.soulShrine) game.soulShrine = normalizeSoulShrine();
    game.soulShrine.essence = Math.max(0, Math.floor(Number(game.soulShrine.essence || 0))) + reward.essence;
    game.soulShrine.totalEssence = Math.max(0, Math.floor(Number(game.soulShrine.totalEssence || 0))) + reward.essence;
    parts.push(`+${formatNumber(reward.essence)} essence`);
  }
  return { text: parts.join(", ") || "The rift leaves a pulse behind." };
}

function grantDreamReward(game, dream) {
  const reward = dream.reward || {};
  const parts = [];
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, reward.gold);
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    addInventory(game, reward.item[0], reward.item[1]);
    parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  }
  if (reward.masteryPoints) {
    game.mastery.points += reward.masteryPoints;
    parts.push(`+${formatNumber(reward.masteryPoints)} mastery`);
  }
  if (reward.writs) {
    if (!game.noticeBoard) game.noticeBoard = normalizeNoticeBoard();
    game.noticeBoard.writs = Math.max(0, Math.floor(Number(game.noticeBoard.writs || 0))) + reward.writs;
    parts.push(`+${formatNumber(reward.writs)} writs`);
  }
  if (reward.fragments) {
    if (!game.treasureVault) game.treasureVault = normalizeTreasureVault();
    game.treasureVault.fragments = Math.max(0, Math.floor(Number(game.treasureVault.fragments || 0))) + reward.fragments;
    game.treasureVault.totalFragments = Math.max(0, Math.floor(Number(game.treasureVault.totalFragments || 0))) + reward.fragments;
    parts.push(`+${formatNumber(reward.fragments)} fragments`);
  }
  if (reward.essence) {
    if (!game.soulShrine) game.soulShrine = normalizeSoulShrine();
    game.soulShrine.essence = Math.max(0, Math.floor(Number(game.soulShrine.essence || 0))) + reward.essence;
    game.soulShrine.totalEssence = Math.max(0, Math.floor(Number(game.soulShrine.totalEssence || 0))) + reward.essence;
    parts.push(`+${formatNumber(reward.essence)} essence`);
  }
  return { text: parts.join(", ") || "The dream fades softly." };
}

function grantFestivalReward(game, event) {
  const reward = event.reward || {};
  const parts = [];
  if (reward.xp) {
    const xp = applyXpBonus(game, reward.xp);
    addPlayerXp(game, xp);
    parts.push(`+${formatNumber(xp)} XP`);
  }
  if (reward.gold) {
    const gold = applyGoldBonus(game, randomInt(reward.gold[0], reward.gold[1]));
    game.player.gold += gold;
    game.totals.goldLooted += gold;
    parts.push(`+${formatNumber(gold)} gold`);
  }
  if (reward.item) {
    if (deliverMarketItem(game, reward.item[0], reward.item[1])) {
      parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
    }
  }
  if (reward.tickets) {
    if (!game.festivalBoard) game.festivalBoard = normalizeFestivalBoard();
    game.festivalBoard.tickets = Math.max(0, Math.floor(Number(game.festivalBoard.tickets || 0))) + reward.tickets;
    game.festivalBoard.totalTickets = Math.max(0, Math.floor(Number(game.festivalBoard.totalTickets || 0))) + reward.tickets;
    parts.push(`+${formatNumber(reward.tickets)} tickets`);
  }
  return { text: parts.join(", ") || "The festival lights stay warm." };
}

function awardRiftEnergy(game, enemy, muteLog) {
  if (!game.riftGates) game.riftGates = normalizeRiftGates();
  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 2));
  const eliteBonus = enemy?.elite ? 5 : 0;
  const gained = Math.max(1, Math.floor((base + eliteBonus) * (1 + riftRankBonus(game, "energy"))));
  game.riftGates.energy = Math.max(0, Math.floor(Number(game.riftGates.energy || 0))) + gained;
  game.riftGates.totalEnergy = Math.max(0, Math.floor(Number(game.riftGates.totalEnergy || 0))) + gained;
  if (!muteLog && gained >= 6) addLog(game, `Rift energy crackles: +${formatNumber(gained)}.`, "level", muteLog);
}

function awardStardust(game, enemy, muteLog) {
  if (!game.starfallAtlas) game.starfallAtlas = normalizeStarfallAtlas();
  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 3));
  const eliteBonus = enemy?.elite ? 4 : 0;
  const riftSpark = game.riftGates?.activeId && game.riftGates?.remaining > 0 ? 1 : 0;
  const gained = Math.max(1, Math.floor((base + eliteBonus + riftSpark) * (1 + constellationBonus(game, "stardust"))));
  game.starfallAtlas.stardust = Math.max(0, Math.floor(Number(game.starfallAtlas.stardust || 0))) + gained;
  game.starfallAtlas.totalStardust = Math.max(0, Math.floor(Number(game.starfallAtlas.totalStardust || 0))) + gained;
  if (!muteLog && gained >= 5) addLog(game, `Starfall dust: +${formatNumber(gained)}.`, "level", muteLog);
}

function awardDreamShards(game, enemy, muteLog) {
  if (!game.dreamObservatory) game.dreamObservatory = normalizeDreamObservatory();
  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 3));
  const eliteBonus = enemy?.elite ? 4 : 0;
  const nightBonus = game.dreamObservatory?.activeId && game.dreamObservatory?.remaining > 0 ? 1 : 0;
  const gained = Math.max(1, Math.floor((base + eliteBonus + nightBonus) * (1 + dreamRankBonus(game, "shards"))));
  game.dreamObservatory.shards = Math.max(0, Math.floor(Number(game.dreamObservatory.shards || 0))) + gained;
  game.dreamObservatory.totalShards = Math.max(0, Math.floor(Number(game.dreamObservatory.totalShards || 0))) + gained;
  if (!muteLog && gained >= 5) addLog(game, `Dream shards gathered: +${formatNumber(gained)}.`, "level", muteLog);
}

function awardGlyphInk(game, enemy, muteLog) {
  if (!game.glyphWorkshop) game.glyphWorkshop = normalizeGlyphWorkshop();
  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 3));
  const eliteBonus = enemy?.elite ? 4 : 0;
  const dreamBonusValue = game.dreamObservatory?.activeId && game.dreamObservatory?.remaining > 0 ? 1 : 0;
  const gained = Math.max(1, Math.floor((base + eliteBonus + dreamBonusValue) * (1 + glyphBonus(game, "ink"))));
  game.glyphWorkshop.ink = Math.max(0, Math.floor(Number(game.glyphWorkshop.ink || 0))) + gained;
  game.glyphWorkshop.totalInk = Math.max(0, Math.floor(Number(game.glyphWorkshop.totalInk || 0))) + gained;
  if (!muteLog && gained >= 5) addLog(game, `Glyph ink bottled: +${formatNumber(gained)}.`, "level", muteLog);
}

function awardCurioShards(game, enemy, muteLog) {
  if (!game.curioMuseum) game.curioMuseum = normalizeCurioMuseum();
  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 3));
  const eliteBonus = enemy?.elite ? 4 : 0;
  const archiveBonus = getGlyphRank(game, "silver_catalogue") > 0 ? 1 : 0;
  const gained = Math.max(1, Math.floor((base + eliteBonus + archiveBonus) * (1 + museumBonus(game, "shards"))));
  game.curioMuseum.shards = Math.max(0, Math.floor(Number(game.curioMuseum.shards || 0))) + gained;
  game.curioMuseum.totalShards = Math.max(0, Math.floor(Number(game.curioMuseum.totalShards || 0))) + gained;
  if (!muteLog && gained >= 5) addLog(game, `Curio shards recovered: +${formatNumber(gained)}.`, "level", muteLog);
}

function awardFestivalTickets(game, enemy, muteLog) {
  if (!game.festivalBoard) game.festivalBoard = normalizeFestivalBoard();
  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 4));
  const eliteBonus = enemy?.elite ? 3 : 0;
  const paradeBonus = getFestivalEventRank(game, "coin_parade") > 0 ? 1 : 0;
  const gained = Math.max(1, Math.floor((base + eliteBonus + paradeBonus) * (1 + festivalRankBonus(game, "tickets"))));
  game.festivalBoard.tickets = Math.max(0, Math.floor(Number(game.festivalBoard.tickets || 0))) + gained;
  game.festivalBoard.totalTickets = Math.max(0, Math.floor(Number(game.festivalBoard.totalTickets || 0))) + gained;
  if (!muteLog && gained >= 5) addLog(game, `Festival tickets: +${formatNumber(gained)}.`, "level", muteLog);
}

function awardGlowEssence(game, enemy, muteLog) {
  if (!game.auraStudio) game.auraStudio = normalizeAuraStudio();
  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 4));
  const eliteBonus = enemy?.elite ? 3 : 0;
  const activeSpark = game.festivalBoard?.activeId && game.festivalBoard?.remaining > 0 ? 1 : 0;
  const gained = Math.max(1, Math.floor((base + eliteBonus + activeSpark) * (1 + auraRankBonus(game, "essence"))));
  game.auraStudio.essence = Math.max(0, Math.floor(Number(game.auraStudio.essence || 0))) + gained;
  game.auraStudio.totalEssence = Math.max(0, Math.floor(Number(game.auraStudio.totalEssence || 0))) + gained;
  if (!muteLog && gained >= 5) addLog(game, `Glow essence: +${formatNumber(gained)}.`, "level", muteLog);
}

function awardRhythmSparks(game, enemy, muteLog) {
  if (!game.battleRhythm) game.battleRhythm = normalizeBattleRhythm();
  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 4));
  const eliteBonus = enemy?.elite ? 3 : 0;
  const activeAuraBonus = game.auraStudio?.activeId ? 1 : 0;
  const gained = Math.max(1, Math.floor((base + eliteBonus + activeAuraBonus) * (1 + rhythmRankBonus(game, "sparks"))));
  game.battleRhythm.sparks = Math.max(0, Math.floor(Number(game.battleRhythm.sparks || 0))) + gained;
  game.battleRhythm.totalSparks = Math.max(0, Math.floor(Number(game.battleRhythm.totalSparks || 0))) + gained;
  if (!muteLog && gained >= 5) addLog(game, `Rhythm sparks: +${formatNumber(gained)}.`, "level", muteLog);
}

function awardPrismShards(game, enemy, muteLog) {
  if (!game.prismLab) game.prismLab = normalizePrismLab();
  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 5));
  const eliteBonus = enemy?.eliteId || enemy?.elite ? 3 : 0;
  const glowBonus = game.auraStudio?.activeId ? 1 : 0;
  const gained = Math.max(1, Math.floor((base + eliteBonus + glowBonus) * (1 + prismBonus(game, "shards"))));
  game.prismLab.shards = Math.max(0, Math.floor(Number(game.prismLab.shards || 0))) + gained;
  game.prismLab.totalShards = Math.max(0, Math.floor(Number(game.prismLab.totalShards || 0))) + gained;
  if (!muteLog && gained >= 5) addLog(game, `Prism shards flash: +${formatNumber(gained)}.`, "level", muteLog);
}

function updateCombatMomentum(game, enemy, muteLog) {
  if (!game.combatMomentum) game.combatMomentum = normalizeCombatMomentum();
  const beforeTier = getMomentumTier(game.combatMomentum.streak);
  game.combatMomentum.streak = Math.max(0, Math.floor(Number(game.combatMomentum.streak || 0))) + 1;
  game.combatMomentum.kills = Math.max(0, Math.floor(Number(game.combatMomentum.kills || 0))) + 1;
  game.combatMomentum.bestStreak = Math.max(game.combatMomentum.bestStreak || 0, game.combatMomentum.streak);
  game.combatMomentum.lastKillAt = Date.now();

  const levelFactor = Math.max(1, Math.floor(Number(enemy?.level || Math.sqrt(Number(enemy?.xp || 1)) || 1)));
  const base = Math.max(1, Math.floor(levelFactor / 3));
  const streakBonus = Math.floor(Math.min(100, game.combatMomentum.streak) / 10);
  const eliteBonus = enemy?.eliteId || enemy?.elite ? 4 : 0;
  const gained = Math.max(1, Math.floor((base + streakBonus + eliteBonus) * (1 + momentumPerkBonus(game, "momentum") + loadoutBonus(game, "momentum") + rhythmRankBonus(game, "attackSpeed") * 0.4)));
  game.combatMomentum.charge = Math.max(0, Math.floor(Number(game.combatMomentum.charge || 0))) + gained;
  game.combatMomentum.totalCharge = Math.max(0, Math.floor(Number(game.combatMomentum.totalCharge || 0))) + gained;
  game.combatMomentum.bestCharge = Math.max(game.combatMomentum.bestCharge || 0, game.combatMomentum.charge);

  const nextTier = getMomentumTier(game.combatMomentum.streak);
  if (!muteLog && nextTier.id !== beforeTier.id) addLog(game, `Combat momentum is ${nextTier.label}.`, "level", muteLog);
  if (!muteLog && gained >= 8) addLog(game, `Momentum charge: +${formatNumber(gained)}.`, "level", muteLog);
}

function breakCombatMomentum(game, muteLog) {
  if (!game.combatMomentum) game.combatMomentum = normalizeCombatMomentum();
  const streak = Math.max(0, Math.floor(Number(game.combatMomentum.streak || 0)));
  if (streak > 0) addLog(game, `Momentum streak broke at ${streak}.`, "plain", muteLog);
  game.combatMomentum.streak = 0;
}

function getRiftGateCost(game, riftId) {
  const rift = riftGates.find(entry => entry.id === riftId);
  if (!rift) return 0;
  const rank = getRiftRank(game, rift.id);
  const discount = Math.min(0.16, treasureBonus(game, "loot") * 0.12 + chronicleBonus(game, "xp") * 0.08);
  return Math.max(1, Math.floor((rift.cost || 1) * (1 + rank * 0.38) * Math.max(0.72, 1 - discount)));
}

function getRiftGateDuration(game, rift) {
  const speed = 1 + riftRankBonus(game, "routeSpeed") + riftRankBonus(game, "craftSpeed") * 0.5 + masteryRank(game, "dungeon_cartography") * 0.02;
  return Math.max(45, Math.ceil((rift.duration || 300) / Math.max(0.5, speed)));
}

function formatRiftReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${formatNumber(reward.masteryPoints)} mastery`);
  if (reward.writs) parts.push(`${formatNumber(reward.writs)} writs`);
  if (reward.fragments) parts.push(`${formatNumber(reward.fragments)} fragments`);
  if (reward.essence) parts.push(`${formatNumber(reward.essence)} essence`);
  return parts.join(" | ") || "Rift echoes";
}

function formatRiftBonus(key, value) {
  const labels = {
    damage: "Damage",
    gold: "Gold",
    xp: "XP",
    loot: "Loot chance",
    spellPower: "Spell power",
    routeSpeed: "Route speed",
    craftSpeed: "Craft speed",
    hp: "HP",
    mana: "Mana",
    armor: "Armor"
  };
  if (["hp", "mana", "armor"].includes(key)) return `${labels[key] || key} +${formatNumber(Math.floor(value || 0))}`;
  return `${labels[key] || key} +${Math.round((value || 0) * 1000) / 10}%`;
}

function getDreamWeaveCost(game, dreamId) {
  const dream = dreamWeaves.find(entry => entry.id === dreamId);
  if (!dream) return 0;
  const rank = getDreamRank(game, dream.id);
  const discount = Math.min(0.15, constellationBonus(game, "xp") * 0.16 + riftRankBonus(game, "craftSpeed") * 0.1);
  return Math.max(1, Math.floor((dream.cost || 1) * (1 + rank * 0.36) * Math.max(0.72, 1 - discount)));
}

function getDreamWeaveDuration(game, dream) {
  const speed = 1 + dreamRankBonus(game, "craftSpeed") + constellationBonus(game, "craftSpeed") * 0.5 + masteryRank(game, "arcane_focus") * 0.02;
  return Math.max(45, Math.ceil((dream.duration || 300) / Math.max(0.5, speed)));
}

function formatDreamReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${formatNumber(reward.masteryPoints)} mastery`);
  if (reward.writs) parts.push(`${formatNumber(reward.writs)} writs`);
  if (reward.fragments) parts.push(`${formatNumber(reward.fragments)} fragments`);
  if (reward.essence) parts.push(`${formatNumber(reward.essence)} essence`);
  return parts.join(" | ") || "Dream echoes";
}

function formatDreamBonus(key, value) {
  const labels = {
    damage: "Damage",
    gold: "Gold",
    xp: "XP",
    loot: "Loot chance",
    spellPower: "Spell power",
    routeSpeed: "Route speed",
    craftSpeed: "Craft speed",
    hp: "HP",
    mana: "Mana",
    armor: "Armor",
    shards: "Dream shards"
  };
  if (["hp", "mana", "armor"].includes(key)) return `${labels[key] || key} +${formatNumber(Math.floor(value || 0))}`;
  return `${labels[key] || key} +${Math.round((value || 0) * 1000) / 10}%`;
}

function getRiftRank(game, riftId) {
  const rift = riftGates.find(entry => entry.id === riftId);
  const raw = Math.max(0, Math.floor(Number(game.riftGates?.completions?.[riftId] || 0)));
  return rift ? Math.min(rift.max, raw) : raw;
}

function getDreamRank(game, dreamId) {
  const dream = dreamWeaves.find(entry => entry.id === dreamId);
  const raw = Math.max(0, Math.floor(Number(game.dreamObservatory?.completions?.[dreamId] || 0)));
  return dream ? Math.min(dream.max, raw) : raw;
}

function getConstellationRank(game, nodeId) {
  const node = constellationNodes.find(entry => entry.id === nodeId);
  const raw = Math.max(0, Math.floor(Number(game.starfallAtlas?.nodes?.[nodeId] || 0)));
  return node ? Math.min(node.max, raw) : raw;
}

function getConstellationCost(game, nodeId) {
  const node = constellationNodes.find(entry => entry.id === nodeId);
  if (!node) return 0;
  const rank = getConstellationRank(game, node.id);
  const discount = Math.min(0.14, riftRankBonus(game, "loot") * 0.1 + chronicleBonus(game, "gold") * 0.08);
  return Math.max(1, Math.floor(node.baseCost * node.costScale ** rank * Math.max(0.72, 1 - discount)));
}

function getGlyphRank(game, patternId) {
  const pattern = glyphPatterns.find(entry => entry.id === patternId);
  const raw = Math.max(0, Math.floor(Number(game.glyphWorkshop?.patterns?.[patternId] || 0)));
  return pattern ? Math.min(pattern.max, raw) : raw;
}

function getGlyphPatternCost(game, patternId) {
  const pattern = glyphPatterns.find(entry => entry.id === patternId);
  if (!pattern) return 0;
  const rank = getGlyphRank(game, pattern.id);
  const discount = Math.min(0.14, dreamRankBonus(game, "xp") * 0.12 + constellationBonus(game, "craftSpeed") * 0.1);
  return Math.max(1, Math.floor(pattern.baseCost * pattern.costScale ** rank * Math.max(0.72, 1 - discount)));
}

function getMuseumExhibitRank(game, exhibitId) {
  const exhibit = museumExhibits.find(entry => entry.id === exhibitId);
  const raw = Math.max(0, Math.floor(Number(game.curioMuseum?.exhibits?.[exhibitId] || 0)));
  return exhibit ? Math.min(exhibit.max, raw) : raw;
}

function getMuseumExhibitCost(game, exhibitId) {
  const exhibit = museumExhibits.find(entry => entry.id === exhibitId);
  if (!exhibit) return 0;
  const rank = getMuseumExhibitRank(game, exhibit.id);
  const discount = Math.min(0.14, glyphBonus(game, "xp") * 0.12 + dreamRankBonus(game, "gold") * 0.08);
  return Math.max(1, Math.floor(exhibit.baseCost * exhibit.costScale ** rank * Math.max(0.72, 1 - discount)));
}

function getFestivalEventRank(game, eventId) {
  const event = festivalEvents.find(entry => entry.id === eventId);
  const raw = Math.max(0, Math.floor(Number(game.festivalBoard?.completions?.[eventId] || 0)));
  return event ? Math.min(event.max, raw) : raw;
}

function getFestivalEventCost(game, eventId) {
  const event = festivalEvents.find(entry => entry.id === eventId);
  if (!event) return 0;
  const rank = getFestivalEventRank(game, event.id);
  const discount = Math.min(0.16, museumBonus(game, "gold") * 0.08 + glyphBonus(game, "loot") * 0.08);
  return Math.max(1, Math.floor((event.cost || 1) * (1 + rank * 0.34) * Math.max(0.72, 1 - discount)));
}

function getFestivalEventDuration(game, event) {
  const speed = 1 + festivalRankBonus(game, "craftSpeed") + museumBonus(game, "craftSpeed") * 0.5 + chronicleBonus(game, "craftSpeed") * 0.35;
  return Math.max(45, Math.ceil((event.duration || 180) / Math.max(0.5, speed)));
}

function getAuraRank(game, auraId) {
  const aura = auraStyles.find(entry => entry.id === auraId);
  const raw = Math.max(0, Math.floor(Number(game.auraStudio?.styles?.[auraId] || 0)));
  return aura ? Math.min(aura.max, raw) : raw;
}

function getAuraStyleCost(game, auraId) {
  const aura = auraStyles.find(entry => entry.id === auraId);
  if (!aura) return 0;
  const rank = getAuraRank(game, aura.id);
  const discount = Math.min(0.15, festivalRankBonus(game, "gold") * 0.08 + museumBonus(game, "loot") * 0.08);
  return Math.max(1, Math.floor(aura.baseCost * aura.costScale ** rank * Math.max(0.72, 1 - discount)));
}

function getBattleRhythmRank(game, rhythmId) {
  const rhythm = battleRhythms.find(entry => entry.id === rhythmId);
  const raw = Math.max(0, Math.floor(Number(game.battleRhythm?.rhythms?.[rhythmId] || 0)));
  return rhythm ? Math.min(rhythm.max, raw) : raw;
}

function getBattleRhythmCost(game, rhythmId) {
  const rhythm = battleRhythms.find(entry => entry.id === rhythmId);
  if (!rhythm) return 0;
  const rank = getBattleRhythmRank(game, rhythm.id);
  const discount = Math.min(0.15, auraRankBonus(game, "xp") * 0.08 + festivalRankBonus(game, "loot") * 0.08);
  return Math.max(1, Math.floor(rhythm.baseCost * rhythm.costScale ** rank * Math.max(0.72, 1 - discount)));
}

function getMomentumPerkRank(game, perkId) {
  const perk = momentumPerks.find(entry => entry.id === perkId);
  const raw = Math.max(0, Math.floor(Number(game.combatMomentum?.perks?.[perkId] || 0)));
  return perk ? Math.min(perk.max, raw) : raw;
}

function getMomentumPerkCost(game, perkId) {
  const perk = momentumPerks.find(entry => entry.id === perkId);
  if (!perk) return 0;
  const rank = getMomentumPerkRank(game, perk.id);
  const discount = Math.min(0.14, rhythmRankBonus(game, "xp") * 0.08 + auraRankBonus(game, "damage") * 0.08);
  return Math.max(1, Math.floor(perk.baseCost * perk.costScale ** rank * Math.max(0.72, 1 - discount)));
}

function formatGlyphBonus(pattern, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (pattern.value || 0);
  const labels = {
    damage: "Damage",
    xp: "XP",
    gold: "Gold",
    loot: "Loot chance",
    spellPower: "Spell power",
    hp: "HP",
    mana: "Mana",
    craftSpeed: "Craft speed",
    routeSpeed: "Route speed",
    armor: "Armor",
    ink: "Glyph ink"
  };
  if (["hp", "mana"].includes(pattern.bonus)) return `${labels[pattern.bonus] || pattern.bonus} +${formatNumber(Math.floor(value))}`;
  return `${labels[pattern.bonus] || pattern.bonus} +${Math.round(value * 1000) / 10}%`;
}

function formatMuseumBonus(exhibit, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (exhibit.value || 0);
  const labels = {
    damage: "Damage",
    xp: "XP",
    gold: "Gold",
    loot: "Loot chance",
    spellPower: "Spell power",
    hp: "HP",
    mana: "Mana",
    craftSpeed: "Craft speed",
    routeSpeed: "Route speed",
    armor: "Armor",
    shards: "Curio shards"
  };
  if (["hp", "mana"].includes(exhibit.bonus)) return `${labels[exhibit.bonus] || exhibit.bonus} +${formatNumber(Math.floor(value))}`;
  return `${labels[exhibit.bonus] || exhibit.bonus} +${Math.round(value * 1000) / 10}%`;
}

function formatFestivalBonus(key, value) {
  const labels = {
    damage: "Damage",
    xp: "XP",
    gold: "Gold",
    loot: "Loot chance",
    spellPower: "Spell power",
    hp: "HP",
    mana: "Mana",
    craftSpeed: "Craft speed",
    routeSpeed: "Route speed",
    armor: "Armor",
    tickets: "Tickets"
  };
  if (["hp", "mana"].includes(key)) return `${labels[key] || key} +${formatNumber(Math.floor(value || 0))}`;
  return `${labels[key] || key} +${Math.round((value || 0) * 1000) / 10}%`;
}

function formatFestivalReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold[0])}-${formatNumber(reward.gold[1])} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.tickets) parts.push(`${formatNumber(reward.tickets)} tickets`);
  return parts.join(" | ") || "Festival cheers";
}

function formatAuraBonus(key, value) {
  const labels = {
    damage: "Damage",
    xp: "XP",
    gold: "Gold",
    loot: "Loot chance",
    spellPower: "Spell power",
    hp: "HP",
    mana: "Mana",
    craftSpeed: "Craft speed",
    routeSpeed: "Route speed",
    armor: "Armor",
    essence: "Glow essence"
  };
  if (["hp", "mana"].includes(key)) return `${labels[key] || key} +${formatNumber(Math.floor(value || 0))}`;
  return `${labels[key] || key} +${Math.round((value || 0) * 1000) / 10}%`;
}

function formatRhythmBonus(key, value) {
  const labels = {
    damage: "Damage",
    xp: "XP",
    gold: "Gold",
    loot: "Loot chance",
    spellPower: "Spell power",
    hp: "HP",
    mana: "Mana",
    craftSpeed: "Craft speed",
    routeSpeed: "Route speed",
    armor: "Armor",
    attackSpeed: "Attack speed",
    sparks: "Rhythm sparks"
  };
  if (["hp", "mana"].includes(key)) return `${labels[key] || key} +${formatNumber(Math.floor(value || 0))}`;
  return `${labels[key] || key} +${Math.round((value || 0) * 1000) / 10}%`;
}

function getMilestoneProgress(game, stat) {
  if (stat === "level") return Math.max(0, Math.floor(Number(game.player?.level || 0)));
  if (stat === "kills") return Math.max(0, Math.floor(Number(game.totals?.kills || 0)));
  if (stat === "bestStreak") return Math.max(0, Math.floor(Number(game.combatMomentum?.bestStreak || game.combatMomentum?.streak || 0)));
  if (stat === "goldLooted") return Math.max(0, Math.floor(Number(game.totals?.goldLooted || 0)));
  if (stat === "lootStacks") {
    return Object.values(game.totals?.loot || {}).reduce((sum, qty) => sum + Math.max(0, Math.floor(Number(qty || 0))), 0);
  }
  if (stat === "upgradeRanks") {
    return Object.values(game.upgrades || {}).reduce((sum, rank) => sum + Math.max(0, Math.floor(Number(rank || 0))), 0);
  }
  if (stat === "rhythmRanks") {
    return Object.values(game.battleRhythm?.rhythms || {}).reduce((sum, rank) => sum + Math.max(0, Math.floor(Number(rank || 0))), 0);
  }
  if (stat === "momentumRanks") {
    return Object.values(game.combatMomentum?.perks || {}).reduce((sum, rank) => sum + Math.max(0, Math.floor(Number(rank || 0))), 0);
  }
  if (stat === "systemsRanks") return getAccountSystemsRankTotal(game);
  return 0;
}

function getAccountSystemsRankTotal(game) {
  const rankMaps = [
    game.catalysts?.nodes,
    game.cardAlbum?.owned && Object.fromEntries(Object.entries(game.cardAlbum.owned).map(([id, value]) => [id, value?.rank || 0])),
    game.researchLab?.projects,
    game.relicGarden?.seeds,
    game.soulShrine?.nodes,
    game.treasureVault?.chests,
    game.chronicleLibrary?.nodes,
    game.riftGates?.completions,
    game.starfallAtlas?.nodes,
    game.dreamObservatory?.completions,
    game.glyphWorkshop?.patterns,
    game.curioMuseum?.exhibits,
    game.festivalBoard?.completions,
    game.auraStudio?.styles,
    game.battleRhythm?.rhythms,
    game.combatMomentum?.perks
  ];
  return rankMaps.reduce((sum, map) => (
    sum + Object.values(map || {}).reduce((inner, rank) => inner + Math.max(0, Math.floor(Number(rank || 0))), 0)
  ), 0);
}

function formatMilestoneReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${formatNumber(reward.masteryPoints)} mastery`);
  if (reward.charmPoints) parts.push(`${formatNumber(reward.charmPoints)} charms`);
  if (reward.writs) parts.push(`${formatNumber(reward.writs)} writs`);
  if (reward.momentum) parts.push(`${formatNumber(reward.momentum)} charge`);
  if (reward.sparks) parts.push(`${formatNumber(reward.sparks)} sparks`);
  return parts.join(" | ") || "Account glow";
}

function formatLoadoutBonuses(bonuses = {}) {
  const labels = {
    attackSpeed: "Attack speed",
    damage: "Damage",
    armor: "Armor",
    spellPower: "Spell power",
    loot: "Loot chance",
    gold: "Gold",
    xp: "XP",
    momentum: "Momentum gain",
    hp: "HP",
    mana: "Mana"
  };
  return Object.entries(bonuses)
    .map(([key, value]) => {
      const label = labels[key] || key;
      if (["hp", "mana"].includes(key)) return `${label} +${formatNumber(Math.floor(value || 0))}`;
      return `${label} +${Math.round((value || 0) * 1000) / 10}%`;
    })
    .join(" | ");
}

function formatFocusSkill(skill, game) {
  if (skill === "profession") return "Professions";
  return game.skills?.[skill]?.label || skill;
}

function formatFocusBonus(focus) {
  const labels = {
    damage: "Damage",
    armor: "Armor",
    spellPower: "Spell power",
    hp: "HP",
    craftSpeed: "Craft speed"
  };
  if (["hp", "mana"].includes(focus.bonus)) return `${labels[focus.bonus] || focus.bonus} +${formatNumber(Math.floor(focus.value || 0))}`;
  return `${labels[focus.bonus] || focus.bonus} +${Math.round((focus.value || 0) * 1000) / 10}%`;
}

function formatCampfireBonus(key, value) {
  const labels = {
    restedXp: "Rested XP spend",
    trainingRecovery: "Training recovery",
    restGain: "Rest gain",
    trainingCap: "Training cap",
    manaRegen: "Rest mana",
    emberGain: "Ember gain"
  };
  if (key === "trainingCap") return `${labels[key]} +${formatNumber(Math.floor(value || 0))}`;
  return `${labels[key] || key} +${Math.round((value || 0) * 1000) / 10}%`;
}

function formatPrismBonus(key, value) {
  const labels = {
    xp: "XP",
    gold: "Gold",
    loot: "Loot chance",
    damage: "Damage",
    spellPower: "Spell power",
    attackSpeed: "Attack speed",
    shards: "Shard gain"
  };
  return `${labels[key] || key} +${Math.round((value || 0) * 1000) / 10}%`;
}

function formatBountyBonus(key, value) {
  const labels = {
    damage: "Damage",
    gold: "Gold",
    xp: "XP",
    loot: "Loot chance",
    medals: "Medal gain"
  };
  return `${labels[key] || key} +${Math.round((value || 0) * 1000) / 10}%`;
}

function formatMomentumBonus(key, value) {
  const labels = {
    attackSpeed: "Attack speed",
    damage: "Damage",
    xp: "XP",
    gold: "Gold",
    loot: "Loot chance",
    spellPower: "Spell power",
    armor: "Armor",
    momentum: "Momentum gain"
  };
  return `${labels[key] || key} +${Math.round((value || 0) * 1000) / 10}%`;
}

function formatConstellationBonus(node, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (node.value || 0);
  const labels = {
    damage: "Damage",
    gold: "Gold",
    loot: "Loot chance",
    xp: "XP",
    mana: "Mana",
    hp: "HP",
    spellPower: "Spell power",
    craftSpeed: "Craft speed",
    routeSpeed: "Route speed",
    armor: "Armor",
    stardust: "Stardust"
  };
  if (["hp", "mana"].includes(node.bonus)) return `${labels[node.bonus] || node.bonus} +${formatNumber(Math.floor(value))}`;
  return `${labels[node.bonus] || node.bonus} +${Math.round(value * 1000) / 10}%`;
}

function getArenaTrialCost(game, trialId) {
  const trial = arenaTrials.find(entry => entry.id === trialId);
  if (!trial) return { gold: 0, items: {} };
  const rank = getArenaTrialRank(game, trial.id);
  const itemCost = {};
  Object.entries(trial.costItems || {}).forEach(([id, qty]) => {
    const amount = Math.max(0, Math.floor(Number(qty || 0)));
    if (amount > 0) itemCost[id] = Math.max(1, Math.ceil(amount * (1 + rank * 0.45)));
  });
  return {
    gold: Math.floor(trial.baseCost * trial.costScale ** rank),
    items: itemCost
  };
}

function getArenaTrialDuration(game, trial) {
  const speed = 1 + arenaBonus(game, "trialSpeed") + boostBonus(game, "craftSpeed") * 0.35 + catalystBonus(game, "damage") * 0.2 + masteryRank(game, "dungeon_cartography") * 0.03;
  return Math.max(45, Math.ceil((trial.duration || 180) / Math.max(0.5, speed)));
}

function formatArenaCost(cost = {}) {
  const parts = [];
  if (cost.gold) parts.push(`${formatNumber(cost.gold)} gp`);
  Object.entries(cost.items || {}).forEach(([id, qty]) => {
    if (qty > 0) parts.push(`${formatNumber(qty)} ${items[id]?.name || id}`);
  });
  return parts.join(" | ") || "Free";
}

function formatArenaReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${formatNumber(reward.masteryPoints)} mastery`);
  if (reward.charmPoints) parts.push(`${formatNumber(reward.charmPoints)} charms`);
  if (reward.writs) parts.push(`${formatNumber(reward.writs)} writs`);
  return parts.join(" | ") || "Arena glory";
}

function formatArenaBonus(trial, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (trial.value || 0);
  return `${trial.bonus} +${Math.round(value * 1000) / 10}%`;
}

function getCardPackCost(game) {
  const discount = Math.min(0.18, renownBonus(game, "gold") * 0.1 + arenaBonus(game, "gold") * 0.2);
  return {
    gold: Math.max(1, Math.floor((cardAlbumPack.cost?.gold || 0) * Math.max(0.72, 1 - discount))),
    items: { ...(cardAlbumPack.cost?.items || {}) }
  };
}

function rollCardAlbumCard() {
  const rarityWeights = {
    common: 42,
    uncommon: 27,
    rare: 17,
    epic: 9,
    legendary: 5
  };
  const weighted = cardAlbumCards.map(card => ({ ...card, weight: rarityWeights[card.rarity] || 10 }));
  const total = weighted.reduce((sum, card) => sum + card.weight, 0);
  let roll = Math.random() * total;
  for (const card of weighted) {
    roll -= card.weight;
    if (roll <= 0) return cardAlbumCards.find(entry => entry.id === card.id) || card;
  }
  return cardAlbumCards[cardAlbumCards.length - 1];
}

function addCardAlbumCopy(game, card) {
  if (!card) return null;
  if (!game.cardAlbum) game.cardAlbum = normalizeCardAlbum();
  const owned = game.cardAlbum.owned?.[card.id] || { copies: 0, rank: 0 };
  owned.copies = Math.max(0, Math.floor(Number(owned.copies || 0))) + 1;
  game.cardAlbum.owned[card.id] = owned;
  if (owned.rank > 0) {
    game.cardAlbum.dust = Math.max(0, Math.floor(Number(game.cardAlbum.dust || 0))) + (cardAlbumPack.dustPerDuplicate || 1);
  }
  return {
    id: card.id,
    name: card.name,
    rarity: card.rarity,
    duplicate: owned.rank > 0
  };
}

function getCardCopiesCost(card, rank) {
  return Math.max(1, Math.floor(Number(card.copiesPerRank || 2)) + Math.max(0, rank));
}

function getCardDustCost(card, rank) {
  return Math.max(0, Math.floor(Number(card.dustPerRank || 0)) + Math.max(0, rank) * 2);
}

function formatCardPackCost(cost = {}) {
  const parts = [];
  if (cost.gold) parts.push(`${formatNumber(cost.gold)} gp`);
  Object.entries(cost.items || {}).forEach(([id, qty]) => {
    if (qty > 0) parts.push(`${formatNumber(qty)} ${items[id]?.name || id}`);
  });
  return parts.join(" | ") || "Free";
}

function formatCardBonus(card, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (card.value || 0);
  if (["hp", "mana", "capacity"].includes(card.bonus)) return `${card.bonus} +${formatNumber(Math.floor(value))}`;
  return `${card.bonus} +${Math.round(value * 1000) / 10}%`;
}

function getAlchemyBrewCost(game, brewId) {
  const brew = alchemyBrews.find(entry => entry.id === brewId);
  if (!brew) return { gold: 0, items: {} };
  const completed = Math.max(0, Math.floor(Number(game.alchemyLab?.completed || 0)));
  const discount = Math.min(0.14, catalystBonus(game, "craftSpeed") * 0.2 + masteryRank(game, "resource_foreman") * 0.01);
  const itemsCost = {};
  Object.entries(brew.cost?.items || {}).forEach(([id, qty]) => {
    const amount = Math.max(0, Math.floor(Number(qty || 0)));
    if (amount > 0) itemsCost[id] = amount;
  });
  return {
    gold: Math.max(0, Math.floor((brew.cost?.gold || 0) * Math.max(0.72, 1 - discount) * (1 + Math.min(0.18, completed * 0.002)))),
    items: itemsCost
  };
}

function getAlchemyBrewDuration(game, brew) {
  const speed = 1 + relicBonus(game, "craftSpeed") + renownBonus(game, "craftSpeed") + vocationBonus(game, "craftSpeed") + forgeBonus(game, "craftSpeed") + housingBonus(game, "craftSpeed") + trophyBonus(game, "craftSpeed") + imbuementBonus(game, "craftSpeed") + outfitBonus(game, "craftSpeed") + mountBonus(game, "craftSpeed") + expeditionBonus(game, "craftSpeed") + companionBonus(game, "craftSpeed") + boostBonus(game, "craftSpeed") + catalystBonus(game, "craftSpeed") + cardAlbumBonus(game, "craftSpeed") + researchBonus(game, "craftSpeed") + gardenBonus(game, "craftSpeed") + soulBonus(game, "craftSpeed") + treasureBonus(game, "craftSpeed") + chronicleBonus(game, "craftSpeed") + riftBonus(game, "craftSpeed") + riftRankBonus(game, "craftSpeed") + constellationBonus(game, "craftSpeed") + dreamBonus(game, "craftSpeed") + dreamRankBonus(game, "craftSpeed") + glyphBonus(game, "craftSpeed") + museumBonus(game, "craftSpeed") + festivalBonus(game, "craftSpeed") + festivalRankBonus(game, "craftSpeed") + auraActiveBonus(game, "craftSpeed") + auraRankBonus(game, "craftSpeed") + rhythmActiveBonus(game, "craftSpeed") + rhythmRankBonus(game, "craftSpeed") + worldBonus(game, "craftSpeed") + upgradeLevel(game, "workshop_clocks") * 0.05 + masteryRank(game, "resource_foreman") * 0.04;
  return Math.max(15, Math.ceil((brew.duration || 60) / Math.max(0.5, speed)));
}

function formatAlchemyCost(cost = {}) {
  const parts = [];
  if (cost.gold) parts.push(`${formatNumber(cost.gold)} gp`);
  Object.entries(cost.items || {}).forEach(([id, qty]) => {
    if (qty > 0) parts.push(`${formatNumber(qty)} ${items[id]?.name || id}`);
  });
  return parts.join(" | ") || "Free";
}

function formatAlchemyReward(reward = {}) {
  const parts = [];
  if (reward.xp) parts.push(`${formatNumber(reward.xp)} XP`);
  if (reward.gold) parts.push(`${formatNumber(reward.gold)} gold`);
  if (reward.item) parts.push(`${formatNumber(reward.item[1])} ${items[reward.item[0]]?.name || reward.item[0]}`);
  if (reward.masteryPoints) parts.push(`${formatNumber(reward.masteryPoints)} mastery`);
  if (reward.charmPoints) parts.push(`${formatNumber(reward.charmPoints)} charms`);
  if (reward.writs) parts.push(`${formatNumber(reward.writs)} writs`);
  if (reward.buff) parts.push(`${formatBuffName(reward.buff)} ${formatTime(reward.buffSeconds || 0)}`);
  return parts.join(" | ") || "Mystery flask";
}

function formatBuffName(buff) {
  const names = {
    haste: "Haste",
    stoneSkin: "Stone Skin",
    bloodRage: "Blood Rage"
  };
  return names[buff] || buff;
}

function rollFortuneSegment() {
  const totalWeight = fortuneWheelSegments.reduce((sum, segment) => sum + Math.max(0, Number(segment.weight || 0)), 0);
  if (totalWeight <= 0) return fortuneWheelSegments[0] || null;
  let roll = Math.random() * totalWeight;
  for (const segment of fortuneWheelSegments) {
    roll -= Math.max(0, Number(segment.weight || 0));
    if (roll <= 0) return segment;
  }
  return fortuneWheelSegments[fortuneWheelSegments.length - 1] || null;
}

function getFortuneTier(segment) {
  if (segment.id === "jackpot_orb") return 5;
  if (segment.reward?.masteryPoints || segment.reward?.charmPoints) return 4;
  if (segment.reward?.item?.[0] === "crystal_shard" || segment.reward?.item?.[0] === "chaos_orb") return 3;
  if (segment.reward?.writs) return 2;
  return 1;
}

function formatCatalystCost(cost = {}) {
  const parts = [];
  if (cost.gold) parts.push(`${formatNumber(cost.gold)} gp`);
  Object.entries(cost.items || {}).forEach(([id, qty]) => {
    if (qty > 0) parts.push(`${formatNumber(qty)} ${items[id]?.name || id}`);
  });
  return parts.join(" | ") || "Free";
}

function catalystNodeValue(node, rank) {
  const value = Math.max(0, Math.floor(Number(rank || 0))) * (node.value || 0);
  if (["hp", "mana", "capacity", "depotCapacity"].includes(node.bonus)) return `+${formatNumber(Math.floor(value))}`;
  return `+${Math.round(value * 1000) / 10}%`;
}

function getMarketOrderPrice(game, order) {
  const stall = upgradeLevel(game, "merchant_stall");
  const ledger = upgradeLevel(game, "vault_ledger");
  if (order.type === "buy") {
    return Math.floor(order.price * (1 + stall * 0.035 + ledger * 0.015 + renownBonus(game, "gold") * 0.25));
  }
  return Math.max(1, Math.floor(order.price * Math.max(0.72, 1 - stall * 0.025 - ledger * 0.012)));
}

function settleMarketOrder(game, orderId) {
  if (!game.market) game.market = normalizeMarket();
  if (!game.market.fulfilled) game.market.fulfilled = {};
  game.market.fulfilled[orderId] = true;
  game.market.deals = Math.max(0, Number(game.market.deals || 0)) + 1;
}

function deliverMarketItem(game, itemId, qty) {
  if (addDepotItem(game, itemId, qty, true)) return true;
  return addInventory(game, itemId, qty, true, { forceBackpack: true });
}

function getPreyRotationIds(rotationIndex = 0) {
  if (!preyCards.length) return [];
  const size = Math.min(6, preyCards.length);
  const start = Math.max(0, Math.floor(Number(rotationIndex || 0)) * 2) % preyCards.length;
  const ids = [];
  for (let offset = 0; offset < size; offset += 1) {
    ids.push(preyCards[(start + offset) % preyCards.length].id);
  }
  return ids;
}

function getPreyCost(game, card) {
  const levelDiscount = Math.min(0.18, Math.max(0, game.player.level - card.minLevel) * 0.002);
  return Math.max(1, Math.floor(card.cost * Math.max(0.72, 1 - levelDiscount - upgradeLevel(game, "scout_maps") * 0.025)));
}

function getExpeditionCost(game, route) {
  const cityDiscount = Math.min(0.18, upgradeLevel(game, "merchant_stall") * 0.018 + upgradeLevel(game, "scout_maps") * 0.012);
  return Math.max(1, Math.floor(route.cost * Math.max(0.72, 1 - cityDiscount)));
}

function getExpeditionDuration(game, route) {
  const speed = 1 + mountBonus(game, "routeSpeed") + expeditionBonus(game, "routeSpeed") + boostBonus(game, "routeSpeed") + catalystBonus(game, "routeSpeed") + researchBonus(game, "routeSpeed") + gardenBonus(game, "routeSpeed") + soulBonus(game, "routeSpeed") + treasureBonus(game, "routeSpeed") + chronicleBonus(game, "routeSpeed") + riftBonus(game, "routeSpeed") + riftRankBonus(game, "routeSpeed") + constellationBonus(game, "routeSpeed") + dreamBonus(game, "routeSpeed") + dreamRankBonus(game, "routeSpeed") + glyphBonus(game, "routeSpeed") + museumBonus(game, "routeSpeed") + festivalBonus(game, "routeSpeed") + festivalRankBonus(game, "routeSpeed") + auraActiveBonus(game, "routeSpeed") + auraRankBonus(game, "routeSpeed") + rhythmActiveBonus(game, "routeSpeed") + rhythmRankBonus(game, "routeSpeed");
  return Math.max(60, Math.floor(route.duration / Math.max(0.5, speed)));
}

function getOpenPreySlots(game) {
  return Math.max(0, PREY_SLOT_COUNT - (game.prey?.active || []).filter(slot => slot.cardId && slot.remaining > 0).length);
}

function preyBonus(game, enemy, key) {
  if (!enemy) return 0;
  return (game.prey?.active || []).reduce((sum, slot) => {
    if (!slot.cardId || slot.remaining <= 0) return sum;
    const card = preyCards.find(entry => entry.id === slot.cardId);
    if (!card || card.bonus !== key || !card.monsterIds.includes(enemy.id)) return sum;
    return sum + card.value;
  }, 0);
}

function expeditionBonus(game, key) {
  return expeditionRoutes.reduce((sum, route) => {
    if (route.bonus !== key) return sum;
    const rank = Math.min(route.max, Math.max(0, Math.floor(Number(game.expeditions?.completions?.[route.id] || 0))));
    return sum + rank * route.value;
  }, 0);
}

function awardBestiaryCharmPoints(game, monsterId, muteLog) {
  const gained = collectBestiaryCharmPoints(game, [monsterId]);
  if (gained <= 0) return;
  addLog(game, `${monsters[monsterId]?.name || "Bestiary"} lore advanced. +${gained} charm points.`, "level", muteLog);
}

function collectBestiaryCharmPoints(game, monsterIds) {
  if (!game.charms) {
    game.charms = {
      points: 0,
      claimed: {},
      nodes: Object.fromEntries(charmNodes.map(node => [node.id, 0]))
    };
  }
  if (!game.charms.claimed) game.charms.claimed = {};
  if (!game.charms.nodes) game.charms.nodes = Object.fromEntries(charmNodes.map(node => [node.id, 0]));

  let gained = 0;
  monsterIds.forEach(monsterId => {
    const kills = Math.max(0, Number(game.bestiary?.[monsterId] || 0));
    BESTIARY_KILL_TIERS.forEach(tier => {
      const key = bestiaryTierKey(monsterId, tier.id);
      if (kills < tier.kills || game.charms.claimed[key]) return;
      game.charms.claimed[key] = true;
      gained += tier.points;
    });
  });
  game.charms.points = Math.max(0, Number(game.charms.points || 0)) + gained;
  return gained;
}

function bestiaryTierKey(monsterId, tierId) {
  return `${monsterId}:${tierId}`;
}

function awardGuildMarks(game, enemy, muteLog) {
  if (!game.vocation?.id) return;
  const gained = enemy.bossId ? 8 : (enemy.eliteId ? 3 : 0) + (enemy.dungeonId ? 2 : 1);
  game.vocation.marks = Math.max(0, Number(game.vocation.marks || 0)) + gained;
  if (gained >= 8) addLog(game, `Guild order paid ${gained} marks.`, "level", muteLog);
}

function awardSoulEssence(game, enemy, muteLog) {
  if (!game.soulShrine) game.soulShrine = normalizeSoulShrine();
  const base = 1 + Math.floor(Math.max(0, Number(enemy.xp || 0)) / 95);
  const eliteBonus = enemy.eliteId ? 3 : 0;
  const dungeonBonus = enemy.dungeonId ? 1 : 0;
  const bossBonus = enemy.bossId ? 8 : 0;
  const gained = Math.max(1, base + eliteBonus + dungeonBonus + bossBonus);
  game.soulShrine.essence = Math.max(0, Math.floor(Number(game.soulShrine.essence || 0))) + gained;
  game.soulShrine.totalEssence = Math.max(0, Math.floor(Number(game.soulShrine.totalEssence || 0))) + gained;
  if (gained >= 8) addLog(game, `${enemy.name} released ${gained} soul essence.`, "level", muteLog);
}

function awardTreasureFragments(game, enemy, muteLog) {
  if (!game.treasureVault) game.treasureVault = normalizeTreasureVault();
  const base = 2 + Math.floor(Math.max(0, Number(enemy.xp || 0)) / 70);
  const eliteBonus = enemy.eliteId ? 5 : 0;
  const dungeonBonus = enemy.dungeonId ? 2 : 0;
  const bossBonus = enemy.bossId ? 14 : 0;
  const gained = Math.max(1, base + eliteBonus + dungeonBonus + bossBonus);
  game.treasureVault.fragments = Math.max(0, Math.floor(Number(game.treasureVault.fragments || 0))) + gained;
  game.treasureVault.totalFragments = Math.max(0, Math.floor(Number(game.treasureVault.totalFragments || 0))) + gained;
  if (gained >= 14) addLog(game, `${enemy.name} dropped ${gained} key fragments.`, "loot", muteLog);
}

function getRenownRank(renown) {
  if (renown >= 40) return "Mythic Marshal";
  if (renown >= 28) return "Royal Champion";
  if (renown >= 18) return "Guild Veteran";
  if (renown >= 9) return "Known Adventurer";
  if (renown >= 3) return "Rook Regular";
  return "Unproven";
}

function companionBonus(game, bonus) {
  const companion = companions.find(entry => entry.id === game.companions?.activeId);
  if (!companion) return 0;
  const level = game.companions.owned[companion.id]?.level || 0;
  if (companion.bonus === "loot" && bonus === "loot") return level * 0.05;
  if (companion.bonus === "damage" && bonus === "damage") return level * 0.03;
  if (companion.bonus === "mana" && bonus === "mana") return level * 10;
  if (companion.bonus === "mana" && bonus === "spellPower") return level * 0.02;
  if (companion.bonus === "craft" && bonus === "craftSpeed") return level * 0.04;
  return 0;
}

function worldBonus(game, bonus) {
  const event = getWorldEvent(game);
  return event?.bonuses?.[bonus] || 0;
}

function prayerBonus(game, bonus) {
  const prayer = getActivePrayer(game);
  return prayer?.bonuses?.[bonus] || 0;
}

function boostBonus(game, bonus) {
  if (!game.boosts?.active) return 0;
  return boostLab.reduce((sum, boost) => {
    if (boost.bonus !== bonus || Math.max(0, Number(game.boosts.active?.[boost.id] || 0)) <= 0) return sum;
    return sum + (boost.value || 0);
  }, 0);
}

function catalystBonus(game, bonus) {
  return catalystNodes.reduce((sum, node) => {
    if (node.bonus !== bonus) return sum;
    return sum + catalystRank(game, node.id) * (node.value || 0);
  }, 0);
}

function arenaBonus(game, bonus) {
  return arenaTrials.reduce((sum, trial) => {
    if (trial.bonus !== bonus) return sum;
    return sum + getArenaTrialRank(game, trial.id) * (trial.value || 0);
  }, 0);
}

function cardAlbumBonus(game, bonus) {
  return cardAlbumCards.reduce((sum, card) => {
    if (card.bonus !== bonus) return sum;
    return sum + cardRank(game, card.id) * (card.value || 0);
  }, 0);
}

function researchBonus(game, bonus) {
  return researchProjects.reduce((sum, project) => {
    if (project.bonus !== bonus) return sum;
    return sum + getResearchRank(game, project.id) * (project.value || 0);
  }, 0);
}

function gardenBonus(game, bonus) {
  return gardenSeeds.reduce((sum, seed) => {
    if (seed.bonus !== bonus) return sum;
    return sum + getGardenRank(game, seed.id) * (seed.value || 0);
  }, 0);
}

function soulBonus(game, bonus) {
  return soulNodes.reduce((sum, node) => {
    if (node.bonus !== bonus) return sum;
    return sum + getSoulNodeRank(game, node.id) * (node.value || 0);
  }, 0);
}

function treasureBonus(game, bonus) {
  return treasureChests.reduce((sum, chest) => {
    if (chest.bonus !== bonus) return sum;
    return sum + getTreasureRank(game, chest.id) * (chest.value || 0);
  }, 0);
}

function chronicleBonus(game, bonus) {
  return chronicleNodes.reduce((sum, node) => {
    if (node.bonus !== bonus) return sum;
    return sum + getChronicleNodeRank(game, node.id) * (node.value || 0);
  }, 0);
}

function riftBonus(game, bonus) {
  const rifts = game.riftGates || {};
  if (!rifts.activeId || rifts.remaining <= 0) return 0;
  const rift = riftGates.find(entry => entry.id === rifts.activeId);
  if (!rift || rift.bonus !== bonus) return 0;
  return rift.value || 0;
}

function riftRankBonus(game, bonus) {
  return riftGates.reduce((sum, rift) => {
    if (rift.rankBonus !== bonus) return sum;
    return sum + getRiftRank(game, rift.id) * (rift.rankValue || 0);
  }, 0);
}

function constellationBonus(game, bonus) {
  return constellationNodes.reduce((sum, node) => {
    if (node.bonus !== bonus) return sum;
    return sum + getConstellationRank(game, node.id) * (node.value || 0);
  }, 0);
}

function dreamBonus(game, bonus) {
  const observatory = game.dreamObservatory || {};
  if (!observatory.activeId || observatory.remaining <= 0) return 0;
  const dream = dreamWeaves.find(entry => entry.id === observatory.activeId);
  if (!dream || dream.bonus !== bonus) return 0;
  return dream.value || 0;
}

function dreamRankBonus(game, bonus) {
  return dreamWeaves.reduce((sum, dream) => {
    if (dream.rankBonus !== bonus) return sum;
    return sum + getDreamRank(game, dream.id) * (dream.rankValue || 0);
  }, 0);
}

function glyphBonus(game, bonus) {
  return glyphPatterns.reduce((sum, pattern) => {
    if (pattern.bonus !== bonus) return sum;
    return sum + getGlyphRank(game, pattern.id) * (pattern.value || 0);
  }, 0);
}

function museumBonus(game, bonus) {
  return museumExhibits.reduce((sum, exhibit) => {
    if (exhibit.bonus !== bonus) return sum;
    return sum + getMuseumExhibitRank(game, exhibit.id) * (exhibit.value || 0);
  }, 0);
}

function festivalBonus(game, bonus) {
  const board = game.festivalBoard || {};
  if (!board.activeId || board.remaining <= 0) return 0;
  const event = festivalEvents.find(entry => entry.id === board.activeId);
  if (!event || event.bonus !== bonus) return 0;
  return event.value || 0;
}

function festivalRankBonus(game, bonus) {
  return festivalEvents.reduce((sum, event) => {
    if (event.rankBonus !== bonus) return sum;
    return sum + getFestivalEventRank(game, event.id) * (event.rankValue || 0);
  }, 0);
}

function auraActiveBonus(game, bonus) {
  const studio = game.auraStudio || {};
  if (!studio.activeId || getAuraRank(game, studio.activeId) <= 0) return 0;
  const aura = auraStyles.find(entry => entry.id === studio.activeId);
  if (!aura || aura.activeBonus !== bonus) return 0;
  return aura.activeValue || 0;
}

function auraRankBonus(game, bonus) {
  return auraStyles.reduce((sum, aura) => {
    if (aura.bonus !== bonus) return sum;
    return sum + getAuraRank(game, aura.id) * (aura.value || 0);
  }, 0);
}

function rhythmActiveBonus(game, bonus) {
  const state = game.battleRhythm || {};
  if (!state.activeId || getBattleRhythmRank(game, state.activeId) <= 0) return 0;
  const rhythm = battleRhythms.find(entry => entry.id === state.activeId);
  if (!rhythm || rhythm.activeBonus !== bonus) return 0;
  return rhythm.activeValue || 0;
}

function rhythmRankBonus(game, bonus) {
  return battleRhythms.reduce((sum, rhythm) => {
    if (rhythm.bonus !== bonus) return sum;
    return sum + getBattleRhythmRank(game, rhythm.id) * (rhythm.value || 0);
  }, 0);
}

function getMomentumTier(streak = 0) {
  const current = Math.max(0, Math.floor(Number(streak || 0)));
  return MOMENTUM_TIERS.reduce((best, tier) => (current >= tier.kills ? tier : best), MOMENTUM_TIERS[0]);
}

function momentumStreakBonus(game, bonus) {
  const tier = getMomentumTier(game.combatMomentum?.streak || 0);
  return (tier[bonus] || 0) * (1 + momentumPerkBonus(game, "momentum") * 0.5);
}

function momentumPerkBonus(game, bonus) {
  return momentumPerks.reduce((sum, perk) => {
    if (perk.bonus !== bonus) return sum;
    return sum + getMomentumPerkRank(game, perk.id) * (perk.value || 0);
  }, 0);
}

function loadoutBonus(game, bonus) {
  const activeId = game.loadoutStudio?.activeId || "";
  const loadout = loadoutPresets.find(entry => entry.id === activeId);
  if (!loadout || game.player?.level < loadout.minLevel) return 0;
  return loadout.bonuses?.[bonus] || 0;
}

function getActiveSkillFocus(game) {
  const activeId = game.skillFocusStudio?.activeId || "";
  const focus = skillFocuses.find(entry => entry.id === activeId);
  if (!focus || game.player?.level < focus.minLevel) return null;
  return focus;
}

function skillFocusBonus(game, bonus) {
  const focus = getActiveSkillFocus(game);
  if (!focus || focus.bonus !== bonus) return 0;
  return focus.value || 0;
}

function skillFocusXpBonus(game, skillId) {
  const focus = getActiveSkillFocus(game);
  if (!focus) return 0;
  if (focus.skill === skillId) return focus.skillXp || 0;
  if (focus.skill === "profession" && ["fishing", "woodcutting", "mining", "alchemy"].includes(skillId)) return focus.skillXp || 0;
  return 0;
}

function skillFocusTrainingBonus(game, skillId) {
  const focus = getActiveSkillFocus(game);
  if (!focus) return 0;
  if (focus.skill === skillId) return focus.trainingSpeed || 0;
  if (focus.skill === "profession" && ["fishing", "woodcutting", "mining", "alchemy"].includes(skillId)) return focus.trainingSpeed || 0;
  return 0;
}

function getCampfireNodeRank(game, nodeId) {
  const node = campfireNodes.find(entry => entry.id === nodeId);
  const raw = Math.max(0, Math.floor(Number(game.campfireWorkshop?.nodes?.[nodeId] || 0)));
  return node ? Math.min(node.max, raw) : raw;
}

function getCampfireNodeCost(game, nodeId) {
  const node = campfireNodes.find(entry => entry.id === nodeId);
  if (!node) return 0;
  const rank = getCampfireNodeRank(game, node.id);
  return Math.max(1, Math.floor(node.baseCost * node.costScale ** rank));
}

function campfireBonus(game, bonus) {
  return campfireNodes.reduce((sum, node) => {
    if (node.bonus !== bonus) return sum;
    return sum + getCampfireNodeRank(game, node.id) * (node.value || 0);
  }, 0);
}

function getPrismNodeRank(game, nodeId) {
  const node = prismNodes.find(entry => entry.id === nodeId);
  const raw = Math.max(0, Math.floor(Number(game.prismLab?.nodes?.[nodeId] || 0)));
  return node ? Math.min(node.max, raw) : raw;
}

function getPrismNodeCost(game, nodeId) {
  const node = prismNodes.find(entry => entry.id === nodeId);
  if (!node) return 0;
  const rank = getPrismNodeRank(game, node.id);
  const discount = Math.min(0.16, auraRankBonus(game, "essence") * 0.08 + rhythmRankBonus(game, "sparks") * 0.05);
  return Math.max(1, Math.floor(node.baseCost * node.costScale ** rank * Math.max(0.72, 1 - discount)));
}

function prismBonus(game, bonus) {
  return prismNodes.reduce((sum, node) => {
    if (node.bonus !== bonus) return sum;
    return sum + getPrismNodeRank(game, node.id) * (node.value || 0);
  }, 0);
}

function getBountyPerkRank(game, perkId) {
  const perk = bountyPerks.find(entry => entry.id === perkId);
  const raw = Math.max(0, Math.floor(Number(game.bountyBoard?.perks?.[perkId] || 0)));
  return perk ? Math.min(perk.max, raw) : raw;
}

function getBountyPerkCost(game, perkId) {
  const perk = bountyPerks.find(entry => entry.id === perkId);
  if (!perk) return 0;
  const rank = getBountyPerkRank(game, perk.id);
  return Math.max(1, Math.floor(perk.baseCost * perk.costScale ** rank));
}

function bountyBonus(game, bonus) {
  return bountyPerks.reduce((sum, perk) => {
    if (perk.bonus !== bonus) return sum;
    return sum + getBountyPerkRank(game, perk.id) * (perk.value || 0);
  }, 0);
}

function getPrayerDuration(game, prayer) {
  const durationBonus = upgradeLevel(game, "temple_donations") * 0.12 + masteryRank(game, "divine_favor") * 0.08;
  return Math.floor(prayer.duration * (1 + durationBonus));
}

function enhancementBonus(game, slot) {
  return game.enhancements?.[slot] || 0;
}

function effectiveActivitySeconds(game, activity) {
  const speed = 1 + relicBonus(game, "craftSpeed") + renownBonus(game, "craftSpeed") + vocationBonus(game, "craftSpeed") + forgeBonus(game, "craftSpeed") + housingBonus(game, "craftSpeed") + trophyBonus(game, "craftSpeed") + imbuementBonus(game, "craftSpeed") + outfitBonus(game, "craftSpeed") + mountBonus(game, "craftSpeed") + expeditionBonus(game, "craftSpeed") + companionBonus(game, "craftSpeed") + boostBonus(game, "craftSpeed") + catalystBonus(game, "craftSpeed") + cardAlbumBonus(game, "craftSpeed") + researchBonus(game, "craftSpeed") + gardenBonus(game, "craftSpeed") + soulBonus(game, "craftSpeed") + treasureBonus(game, "craftSpeed") + chronicleBonus(game, "craftSpeed") + riftBonus(game, "craftSpeed") + riftRankBonus(game, "craftSpeed") + constellationBonus(game, "craftSpeed") + dreamBonus(game, "craftSpeed") + dreamRankBonus(game, "craftSpeed") + glyphBonus(game, "craftSpeed") + museumBonus(game, "craftSpeed") + festivalBonus(game, "craftSpeed") + festivalRankBonus(game, "craftSpeed") + auraActiveBonus(game, "craftSpeed") + auraRankBonus(game, "craftSpeed") + rhythmActiveBonus(game, "craftSpeed") + rhythmRankBonus(game, "craftSpeed") + skillFocusBonus(game, "craftSpeed") + worldBonus(game, "professionSpeed") + upgradeLevel(game, "workshop_clocks") * 0.05 + masteryRank(game, "resource_foreman") * 0.04;
  return Math.max(1, Math.ceil(activity.seconds / speed));
}

function effectiveRecipeSeconds(game, recipe) {
  const speed = 1 + relicBonus(game, "craftSpeed") + renownBonus(game, "craftSpeed") + vocationBonus(game, "craftSpeed") + forgeBonus(game, "craftSpeed") + housingBonus(game, "craftSpeed") + trophyBonus(game, "craftSpeed") + imbuementBonus(game, "craftSpeed") + outfitBonus(game, "craftSpeed") + mountBonus(game, "craftSpeed") + expeditionBonus(game, "craftSpeed") + companionBonus(game, "craftSpeed") + boostBonus(game, "craftSpeed") + catalystBonus(game, "craftSpeed") + cardAlbumBonus(game, "craftSpeed") + researchBonus(game, "craftSpeed") + gardenBonus(game, "craftSpeed") + soulBonus(game, "craftSpeed") + treasureBonus(game, "craftSpeed") + chronicleBonus(game, "craftSpeed") + riftBonus(game, "craftSpeed") + riftRankBonus(game, "craftSpeed") + constellationBonus(game, "craftSpeed") + dreamBonus(game, "craftSpeed") + dreamRankBonus(game, "craftSpeed") + glyphBonus(game, "craftSpeed") + museumBonus(game, "craftSpeed") + festivalBonus(game, "craftSpeed") + festivalRankBonus(game, "craftSpeed") + auraActiveBonus(game, "craftSpeed") + auraRankBonus(game, "craftSpeed") + rhythmActiveBonus(game, "craftSpeed") + rhythmRankBonus(game, "craftSpeed") + skillFocusBonus(game, "craftSpeed") + worldBonus(game, "craftSpeed") + upgradeLevel(game, "workshop_clocks") * 0.05 + masteryRank(game, "resource_foreman") * 0.04;
  return Math.max(1, Math.ceil(recipe.seconds / speed));
}

function effectiveTrainingSeconds(game, drill) {
  const combatBonus = ["sword", "shielding"].includes(drill.skill) ? upgradeLevel(game, "training_yard") * 0.04 : 0;
  const magicBonus = drill.skill === "magic" ? upgradeLevel(game, "arcane_library") * 0.025 : 0;
  const vitalityBonus = drill.skill === "vitality" ? upgradeLevel(game, "healing_shrine") * 0.025 : 0;
  const professionBonus = ["fishing", "woodcutting", "mining", "alchemy"].includes(drill.skill)
    ? upgradeLevel(game, "workshop_clocks") * 0.025 + masteryRank(game, "resource_foreman") * 0.02
    : 0;
  const speed = 1 + upgradeLevel(game, "trainer_contracts") * 0.06 + combatBonus + magicBonus + vitalityBonus + professionBonus + skillFocusTrainingBonus(game, drill.skill);
  return Math.max(2, Math.ceil(drill.seconds / speed));
}

export function getRecipeCost(game, recipe) {
  return Math.max(0, Math.floor(recipe.cost * (1 - worldBonus(game, "craftDiscount"))));
}

function itemRarity(itemId) {
  return itemRarities[itemId] || "common";
}

function getDepotCategory(itemId) {
  const item = items[itemId];
  if (!item) return "Misc";
  if (item.rune) return "Rune";
  if (item.resource) return "Resource";
  if (item.junk) return "Trophy";
  if (item.use) return "Supply";
  if (item.slot) return "Equipment";
  return "Misc";
}

function matchesDepotMode(itemId, mode) {
  const category = getDepotCategory(itemId);
  if (mode === "all") return true;
  if (mode === "materials") return category === "Resource" || category === "Trophy" || category === "Misc";
  if (mode === "equipment") return category === "Equipment";
  if (mode === "supplies") return category === "Supply" || category === "Rune";
  if (mode === "junk") return category === "Trophy";
  return false;
}

function shouldAutoStore(game, itemId) {
  const category = getDepotCategory(itemId);
  if (game.depot?.autoStoreMaterials && (category === "Resource" || category === "Trophy" || category === "Misc")) return true;
  if (game.depot?.autoStoreEquipment && category === "Equipment") return true;
  return false;
}

function addDepotItem(game, id, qty, muteLog = false) {
  if (!items[id] || qty <= 0) return false;
  if (!game.depot) game.depot = { items: {}, autoStoreMaterials: false, autoStoreEquipment: false };
  if (!game.depot.items) game.depot.items = {};
  const hasStack = (game.depot.items[id] || 0) > 0;
  if (!hasStack && getDepotSummary(game).used >= getDepotCapacity(game)) {
    addLog(game, "Depot chest is full.", "plain", muteLog);
    return false;
  }
  game.depot.items[id] = (game.depot.items[id] || 0) + qty;
  return true;
}

function removeDepotItem(game, id, qty) {
  if (!game.depot?.items?.[id] || qty <= 0) return false;
  if (game.depot.items[id] < qty) return false;
  game.depot.items[id] -= qty;
  if (game.depot.items[id] <= 0) delete game.depot.items[id];
  return true;
}

function removeOwnedItem(game, id, qty) {
  if (countOwnedItem(game, id) < qty) return false;
  const fromInventory = Math.min(countInventory(game, id), qty);
  if (fromInventory > 0) removeInventory(game, id, fromInventory);
  const remaining = qty - fromInventory;
  if (remaining > 0) removeDepotItem(game, id, remaining);
  return true;
}

function getEquippedItem(game, slot) {
  const id = game.equipment[slot];
  return id ? items[id] : null;
}

function hpRatio(game) {
  return game.player.hp / getMaxHp(game);
}

function clampVitals(game) {
  game.player.hp = Math.max(0, Math.min(getMaxHp(game), Math.floor(game.player.hp)));
  game.player.mana = Math.max(0, Math.min(getMaxMana(game), Math.floor(game.player.mana)));
}

function addLog(game, text, type = "plain", muteLog = false) {
  if (muteLog) return;
  game.log.unshift({ time: Date.now(), type, text });
  game.log = game.log.slice(0, MAX_LOG);
}

function questRequirementLines(game, quest) {
  const req = quest.requirement || {};
  const lines = [];

  if (req.level) {
    lines.push({ label: `Level ${req.level}`, done: game.player.level >= req.level });
  }

  if (req.totalKills) {
    lines.push({ label: `Kills: ${game.totals.kills}/${req.totalKills}`, done: game.totals.kills >= req.totalKills });
  }

  if (req.goldLooted) {
    lines.push({ label: `Gold looted: ${game.totals.goldLooted}/${req.goldLooted}`, done: game.totals.goldLooted >= req.goldLooted });
  }

  Object.entries(req.kills || {}).forEach(([id, qty]) => {
    lines.push({
      label: `${monsters[id]?.name || id}: ${game.bestiary[id] || 0}/${qty}`,
      done: (game.bestiary[id] || 0) >= qty
    });
  });

  Object.entries(req.items || {}).forEach(([id, qty]) => {
    const owned = countOwnedItem(game, id);
    lines.push({
      label: `${items[id]?.name || id}: ${owned}/${qty}`,
      done: owned >= qty
    });
  });

  Object.entries(req.skills || {}).forEach(([id, level]) => {
    lines.push({
      label: `${game.skills[id]?.label || id}: ${game.skills[id]?.level || 0}/${level}`,
      done: (game.skills[id]?.level || 0) >= level
    });
  });

  Object.entries(req.bosses || {}).forEach(([id, qty]) => {
    lines.push({
      label: `${bosses[id]?.name || id}: ${game.bosses[id]?.kills || 0}/${qty}`,
      done: (game.bosses[id]?.kills || 0) >= qty
    });
  });

  Object.entries(req.dungeons || {}).forEach(([id, qty]) => {
    const dungeon = dungeons.find(entry => entry.id === id);
    const completions = game.dungeons?.completions?.[id] || 0;
    lines.push({
      label: `${dungeon?.name || id}: ${completions}/${qty}`,
      done: completions >= qty
    });
  });

  Object.entries(req.crafted || {}).forEach(([id, qty]) => {
    const recipe = craftingRecipes.find(entry => entry.id === id);
    lines.push({
      label: `${recipe?.name || id}: ${game.crafting.crafted[id] || 0}/${qty}`,
      done: (game.crafting.crafted[id] || 0) >= qty
    });
  });

  Object.entries(req.upgrades || {}).forEach(([id, qty]) => {
    const upgrade = townUpgrades.find(entry => entry.id === id);
    lines.push({
      label: `${upgrade?.name || id}: ${upgradeLevel(game, id)}/${qty}`,
      done: upgradeLevel(game, id) >= qty
    });
  });

  Object.entries(req.contracts || {}).forEach(([id, qty]) => {
    const contract = hunterContracts.find(entry => entry.id === id);
    const completions = game.contracts?.completions?.[id] || 0;
    lines.push({
      label: `${contract?.name || id}: ${completions}/${qty}`,
      done: completions >= qty
    });
  });

  if (req.elites) {
    const elites = game.totals?.elites || 0;
    lines.push({ label: `Elite kills: ${elites}/${req.elites}`, done: elites >= req.elites });
  }

  if (req.bossKills) {
    const bossKills = Object.values(game.bosses || {}).reduce((sum, boss) => sum + (boss.kills || 0), 0);
    lines.push({ label: `Boss kills: ${bossKills}/${req.bossKills}`, done: bossKills >= req.bossKills });
  }

  if (req.dungeonClears) {
    const clears = Object.values(game.dungeons?.completions || {}).reduce((sum, value) => sum + value, 0);
    lines.push({ label: `Dungeon clears: ${clears}/${req.dungeonClears}`, done: clears >= req.dungeonClears });
  }

  if (req.contractClears) {
    const clears = Object.values(game.contracts?.completions || {}).reduce((sum, value) => sum + value, 0);
    lines.push({ label: `Contracts: ${clears}/${req.contractClears}`, done: clears >= req.contractClears });
  }

  if (req.craftedTotal) {
    const crafted = Object.values(game.crafting?.crafted || {}).reduce((sum, value) => sum + value, 0);
    lines.push({ label: `Crafted: ${crafted}/${req.craftedTotal}`, done: crafted >= req.craftedTotal });
  }

  if (req.upgradeTiers) {
    const tiers = Object.values(game.upgrades || {}).reduce((sum, value) => sum + value, 0);
    lines.push({ label: `Town tiers: ${tiers}/${req.upgradeTiers}`, done: tiers >= req.upgradeTiers });
  }

  if (req.relicsUnlocked) {
    const unlocked = Object.values(game.relics?.unlocked || {}).filter(Boolean).length;
    lines.push({ label: `Relics: ${unlocked}/${req.relicsUnlocked}`, done: unlocked >= req.relicsUnlocked });
  }

  if (req.depotStacks) {
    const stacks = getDepotSummary(game).used;
    lines.push({ label: `Depot stacks: ${stacks}/${req.depotStacks}`, done: stacks >= req.depotStacks });
  }

  if (req.depotItems) {
    const storedItems = getDepotSummary(game).quantity;
    lines.push({ label: `Depot items: ${storedItems}/${req.depotItems}`, done: storedItems >= req.depotItems });
  }

  if (req.runesCast) {
    const runesCast = game.totals?.runesCast || 0;
    lines.push({ label: `Runes cast: ${runesCast}/${req.runesCast}`, done: runesCast >= req.runesCast });
  }

  if (req.vocationRank) {
    const rank = game.vocation?.rank || 0;
    lines.push({ label: `Vocation rank: ${rank}/${req.vocationRank}`, done: rank >= req.vocationRank });
  }

  if (req.promotedVocation) {
    lines.push({ label: "Promoted vocation", done: Boolean(game.vocation?.promoted) });
  }

  if (req.bestiaryTiers) {
    const earned = getBestiarySummary(game).earnedTiers;
    lines.push({ label: `Bestiary tiers: ${earned}/${req.bestiaryTiers}`, done: earned >= req.bestiaryTiers });
  }

  if (req.charmRanks) {
    const ranks = getBestiarySummary(game).charmRanks;
    lines.push({ label: `Charm ranks: ${ranks}/${req.charmRanks}`, done: ranks >= req.charmRanks });
  }

  if (req.trainingSeconds) {
    const trained = Math.floor(game.training?.totalSeconds || 0);
    lines.push({ label: `Training: ${formatTime(trained)}/${formatTime(req.trainingSeconds)}`, done: trained >= req.trainingSeconds });
  }

  if (req.trainingDrills) {
    const drills = Math.floor(game.training?.drillsCompleted || 0);
    lines.push({ label: `Training drills: ${drills}/${req.trainingDrills}`, done: drills >= req.trainingDrills });
  }

  if (req.templeBlessings) {
    const blessings = getTempleSummary(game).count;
    lines.push({ label: `Blessings: ${blessings}/${req.templeBlessings}`, done: blessings >= req.templeBlessings });
  }

  if (req.amuletDeaths) {
    const protectedDeaths = game.temple?.deathsProtected || 0;
    lines.push({ label: `Amulet saves: ${protectedDeaths}/${req.amuletDeaths}`, done: protectedDeaths >= req.amuletDeaths });
  }

  if (req.forgeEnhancementTotal) {
    const total = enhancementSlots.reduce((sum, slot) => sum + Math.max(0, Number(game.enhancements?.[slot] || 0)), 0);
    lines.push({ label: `Forge levels: ${total}/${req.forgeEnhancementTotal}`, done: total >= req.forgeEnhancementTotal });
  }

  if (req.forgeSalvage) {
    const salvaged = Math.max(0, Number(game.forge?.salvaged || 0));
    lines.push({ label: `Salvaged gear: ${salvaged}/${req.forgeSalvage}`, done: salvaged >= req.forgeSalvage });
  }

  if (req.forgeOrderRanks) {
    const ranks = forgeOrders.reduce((sum, order) => sum + Math.max(0, Number(game.forge?.orders?.[order.id] || 0)), 0);
    lines.push({ label: `Forge orders: ${ranks}/${req.forgeOrderRanks}`, done: ranks >= req.forgeOrderRanks });
  }

  if (req.houseOwned) {
    lines.push({ label: "House deed signed", done: Boolean(getHouseDeed(game)) });
  }

  if (req.restedXpSpent) {
    const spent = Math.max(0, Math.floor(Number(game.housing?.restedSpent || 0)));
    lines.push({ label: `Rested XP spent: ${spent}/${req.restedXpSpent}`, done: spent >= req.restedXpSpent });
  }

  if (req.furnitureRanks) {
    const ranks = houseFurnishings.reduce((sum, furnishing) => sum + Math.max(0, Number(game.housing?.furniture?.[furnishing.id] || 0)), 0);
    lines.push({ label: `Furniture ranks: ${ranks}/${req.furnitureRanks}`, done: ranks >= req.furnitureRanks });
  }

  if (req.imbuementCasts) {
    const casts = Object.values(game.imbuements?.casts || {}).reduce((sum, value) => sum + Math.max(0, Math.floor(Number(value || 0))), 0);
    lines.push({ label: `Imbuements cast: ${casts}/${req.imbuementCasts}`, done: casts >= req.imbuementCasts });
  }

  if (req.imbuementSeconds) {
    const seconds = Math.max(0, Math.floor(Number(game.imbuements?.totalSeconds || 0)));
    lines.push({ label: `Imbued time: ${formatTime(seconds)}/${formatTime(req.imbuementSeconds)}`, done: seconds >= req.imbuementSeconds });
  }

  if (req.activeImbuements) {
    const activeCount = imbuements.filter(imbuement => (game.imbuements?.active?.[imbuement.id] || 0) > 0).length;
    lines.push({ label: `Active imbuements: ${activeCount}/${req.activeImbuements}`, done: activeCount >= req.activeImbuements });
  }

  if (req.marketDeals) {
    const deals = Math.max(0, Math.floor(Number(game.market?.deals || 0)));
    lines.push({ label: `Market deals: ${deals}/${req.marketDeals}`, done: deals >= req.marketDeals });
  }

  if (req.marketGoldEarned) {
    const earned = Math.max(0, Math.floor(Number(game.market?.goldEarned || 0)));
    lines.push({ label: `Market earned: ${earned}/${req.marketGoldEarned}`, done: earned >= req.marketGoldEarned });
  }

  if (req.marketRotations) {
    const rotations = Math.max(0, Math.floor(Number(game.market?.rotations || 0)));
    lines.push({ label: `Market routes: ${rotations}/${req.marketRotations}`, done: rotations >= req.marketRotations });
  }

  if (req.preyActivations) {
    const activations = Math.max(0, Math.floor(Number(game.prey?.activations || 0)));
    lines.push({ label: `Prey activated: ${activations}/${req.preyActivations}`, done: activations >= req.preyActivations });
  }

  if (req.preySeconds) {
    const seconds = Math.max(0, Math.floor(Number(game.prey?.totalSeconds || 0)));
    lines.push({ label: `Prey time: ${formatTime(seconds)}/${formatTime(req.preySeconds)}`, done: seconds >= req.preySeconds });
  }

  if (req.activePrey) {
    const active = (game.prey?.active || []).filter(slot => slot.cardId && slot.remaining > 0).length;
    lines.push({ label: `Active prey: ${active}/${req.activePrey}`, done: active >= req.activePrey });
  }

  if (req.outfitsOwned) {
    const owned = getOutfitSummary(game).ownedCount;
    lines.push({ label: `Outfits owned: ${owned}/${req.outfitsOwned}`, done: owned >= req.outfitsOwned });
  }

  if (req.outfitRanks) {
    const ranks = getOutfitSummary(game).totalRanks;
    lines.push({ label: `Outfit ranks: ${ranks}/${req.outfitRanks}`, done: ranks >= req.outfitRanks });
  }

  if (req.equippedOutfit) {
    const outfit = outfitSets.find(entry => entry.id === req.equippedOutfit);
    const equipped = game.outfits?.equippedId === req.equippedOutfit;
    lines.push({ label: `Equipped: ${outfit?.name || req.equippedOutfit}`, done: equipped });
  }

  if (req.mountsOwned) {
    const owned = getMountSummary(game).ownedCount;
    lines.push({ label: `Mounts owned: ${owned}/${req.mountsOwned}`, done: owned >= req.mountsOwned });
  }

  if (req.mountRanks) {
    const ranks = getMountSummary(game).totalRanks;
    lines.push({ label: `Mount ranks: ${ranks}/${req.mountRanks}`, done: ranks >= req.mountRanks });
  }

  if (req.equippedMount) {
    const mount = mountStable.find(entry => entry.id === req.equippedMount);
    const equipped = game.mounts?.equippedId === req.equippedMount;
    lines.push({ label: `Riding: ${mount?.name || req.equippedMount}`, done: equipped });
  }

  if (req.trophiesMounted) {
    const mounted = getTrophySummary(game).mountedCount;
    lines.push({ label: `Trophies: ${mounted}/${req.trophiesMounted}`, done: mounted >= req.trophiesMounted });
  }

  if (req.mountedTrophy) {
    const trophy = trophyCases.find(entry => entry.id === req.mountedTrophy);
    const mounted = Boolean(game.trophies?.mounted?.[req.mountedTrophy]);
    lines.push({ label: `Mounted: ${trophy?.name || req.mountedTrophy}`, done: mounted });
  }

  if (req.runePouchLevel) {
    const level = Math.max(0, Math.floor(Number(game.runePouch?.level || 0)));
    lines.push({ label: `Rune pouch: ${level}/${req.runePouchLevel}`, done: level >= req.runePouchLevel });
  }

  if (req.runesPouched) {
    const loaded = Math.max(0, Math.floor(Number(game.runePouch?.loaded || 0)));
    lines.push({ label: `Runes loaded: ${loaded}/${req.runesPouched}`, done: loaded >= req.runesPouched });
  }

  if (req.pouchCasts) {
    const casts = Math.max(0, Math.floor(Number(game.runePouch?.casts || 0)));
    lines.push({ label: `Pouch casts: ${casts}/${req.pouchCasts}`, done: casts >= req.pouchCasts });
  }

  if (req.supplyBeltLevel) {
    const level = Math.max(0, Math.floor(Number(game.supplyBelt?.level || 0)));
    lines.push({ label: `Supply belt: ${level}/${req.supplyBeltLevel}`, done: level >= req.supplyBeltLevel });
  }

  if (req.suppliesLoaded) {
    const loaded = Math.max(0, Math.floor(Number(game.supplyBelt?.loaded || 0)));
    lines.push({ label: `Supplies loaded: ${loaded}/${req.suppliesLoaded}`, done: loaded >= req.suppliesLoaded });
  }

  if (req.beltSuppliesConsumed) {
    const consumed = Math.max(0, Math.floor(Number(game.supplyBelt?.consumed || 0)));
    lines.push({ label: `Belt supplies used: ${consumed}/${req.beltSuppliesConsumed}`, done: consumed >= req.beltSuppliesConsumed });
  }

  if (req.greenStaminaKills) {
    const kills = Math.max(0, Math.floor(Number(game.stamina?.greenKills || 0)));
    lines.push({ label: `Fresh kills: ${kills}/${req.greenStaminaKills}`, done: kills >= req.greenStaminaKills });
  }

  if (req.staminaSpent) {
    const spent = Math.max(0, Math.floor(Number(game.stamina?.spentSeconds || 0)));
    lines.push({ label: `Stamina spent: ${formatTime(spent)}/${formatTime(req.staminaSpent)}`, done: spent >= req.staminaSpent });
  }

  if (req.staminaRecovered) {
    const recovered = Math.max(0, Math.floor(Number(game.stamina?.recoveredSeconds || 0)));
    lines.push({ label: `Stamina recovered: ${formatTime(recovered)}/${formatTime(req.staminaRecovered)}`, done: recovered >= req.staminaRecovered });
  }

  if (req.offlineSeconds) {
    const seconds = Math.max(0, Math.floor(Number(game.offline?.totalSeconds || 0)));
    lines.push({ label: `Offline time: ${formatTime(seconds)}/${formatTime(req.offlineSeconds)}`, done: seconds >= req.offlineSeconds });
  }

  if (req.offlineReports) {
    const reports = Math.max(0, Math.floor(Number(game.offline?.reports || 0)));
    lines.push({ label: `Return reports: ${reports}/${req.offlineReports}`, done: reports >= req.offlineReports });
  }

  if (req.offlineGold) {
    const gold = Math.max(0, Math.floor(Number(game.offline?.totalGold || 0)));
    lines.push({ label: `Offline gold: ${gold}/${req.offlineGold}`, done: gold >= req.offlineGold });
  }

  if (req.hirelingsOwned) {
    const owned = Object.values(game.hirelings?.workers || {}).filter(level => Number(level || 0) > 0).length;
    lines.push({ label: `Hirelings: ${owned}/${req.hirelingsOwned}`, done: owned >= req.hirelingsOwned });
  }

  if (req.hirelingParcels) {
    const parcels = Math.max(0, Math.floor(Number(game.hirelings?.parcels || 0)));
    lines.push({ label: `Parcels: ${parcels}/${req.hirelingParcels}`, done: parcels >= req.hirelingParcels });
  }

  if (req.hirelingLevels) {
    const levels = Object.values(game.hirelings?.workers || {}).reduce((sum, level) => sum + Math.max(0, Math.floor(Number(level || 0))), 0);
    lines.push({ label: `Hireling ranks: ${levels}/${req.hirelingLevels}`, done: levels >= req.hirelingLevels });
  }

  if (req.bankDeposited) {
    const deposited = Math.max(0, Math.floor(Number(game.bank?.deposited || 0)));
    lines.push({ label: `Bank deposited: ${deposited}/${req.bankDeposited}`, done: deposited >= req.bankDeposited });
  }

  if (req.bankInterest) {
    const interest = Math.max(0, Math.floor(Number(game.bank?.interestCollected || 0)));
    lines.push({ label: `Interest collected: ${interest}/${req.bankInterest}`, done: interest >= req.bankInterest });
  }

  if (req.bankBalance) {
    const balance = Math.max(0, Math.floor(Number(game.bank?.gold || 0)));
    lines.push({ label: `Bank balance: ${balance}/${req.bankBalance}`, done: balance >= req.bankBalance });
  }

  if (req.expeditionRuns) {
    const runs = Math.max(0, Math.floor(Number(game.expeditions?.totalRuns || 0)));
    lines.push({ label: `Expeditions: ${runs}/${req.expeditionRuns}`, done: runs >= req.expeditionRuns });
  }

  if (req.expeditionRanks) {
    const ranks = getExpeditionSummary(game).totalRanks;
    lines.push({ label: `Route ranks: ${ranks}/${req.expeditionRanks}`, done: ranks >= req.expeditionRanks });
  }

  if (req.expeditionRoute) {
    const route = expeditionRoutes.find(entry => entry.id === req.expeditionRoute);
    const completions = Math.max(0, Math.floor(Number(game.expeditions?.completions?.[req.expeditionRoute] || 0)));
    lines.push({ label: `Route complete: ${route?.name || req.expeditionRoute}`, done: completions > 0 });
  }

  if (req.tasksClaimed) {
    const claimed = game.tasks.filter(task => task.claimed).length;
    lines.push({ label: `Tasks claimed: ${claimed}/${req.tasksClaimed}`, done: claimed >= req.tasksClaimed });
  }

  return lines;
}

function cloneGame(game) {
  if (typeof structuredClone === "function") return structuredClone(game);
  return JSON.parse(JSON.stringify(game));
}

function normalizeUpgrades(savedUpgrades) {
  return Object.fromEntries(
    townUpgrades.map(upgrade => {
      const level = Number(savedUpgrades?.[upgrade.id] || 0);
      return [upgrade.id, Math.max(0, Math.min(upgrade.max, level))];
    })
  );
}

function normalizeQuests(savedQuests) {
  return Object.fromEntries(questLines.map(quest => [quest.id, Boolean(savedQuests?.[quest.id])]));
}

function normalizeMasteryNodes(savedNodes) {
  return Object.fromEntries(
    masteryNodes.map(node => {
      const rank = Number(savedNodes?.[node.id] || 0);
      return [node.id, Math.max(0, Math.min(node.max, rank))];
    })
  );
}

function normalizeDepot(savedDepot) {
  const sourceItems = savedDepot?.items || {};
  const normalizedItems = {};
  Object.entries(sourceItems).forEach(([id, qty]) => {
    if (!items[id]) return;
    const amount = Math.max(0, Math.floor(Number(qty) || 0));
    if (amount > 0) normalizedItems[id] = amount;
  });

  return {
    items: normalizedItems,
    autoStoreMaterials: Boolean(savedDepot?.autoStoreMaterials),
    autoStoreEquipment: Boolean(savedDepot?.autoStoreEquipment)
  };
}

function normalizeBank(savedBank = {}) {
  return {
    gold: Math.max(0, Math.floor(Number(savedBank?.gold || 0))),
    pendingInterest: Math.max(0, Number(savedBank?.pendingInterest || 0)),
    deposited: Math.max(0, Math.floor(Number(savedBank?.deposited || 0))),
    withdrawn: Math.max(0, Math.floor(Number(savedBank?.withdrawn || 0))),
    interestCollected: Math.max(0, Math.floor(Number(savedBank?.interestCollected || 0))),
    interestTicks: Math.max(0, Math.floor(Number(savedBank?.interestTicks || 0)))
  };
}

function normalizeOffline(savedOffline = {}) {
  const report = savedOffline?.lastReport && typeof savedOffline.lastReport === "object"
    ? {
        at: Math.max(0, Number(savedOffline.lastReport.at || 0)),
        seconds: Math.max(0, Math.floor(Number(savedOffline.lastReport.seconds || 0))),
        capped: Boolean(savedOffline.lastReport.capped),
        mode: String(savedOffline.lastReport.mode || "Town Rest"),
        kills: Math.max(0, Math.floor(Number(savedOffline.lastReport.kills || 0))),
        gold: Math.max(0, Math.floor(Number(savedOffline.lastReport.gold || 0))),
        trainingSeconds: Math.max(0, Math.floor(Number(savedOffline.lastReport.trainingSeconds || 0))),
        restedXp: Math.max(0, Math.floor(Number(savedOffline.lastReport.restedXp || 0))),
        bankInterest: Math.max(0, Math.floor(Number(savedOffline.lastReport.bankInterest || 0))),
        expeditions: Math.max(0, Math.floor(Number(savedOffline.lastReport.expeditions || 0))),
        marketRotations: Math.max(0, Math.floor(Number(savedOffline.lastReport.marketRotations || 0))),
        preyCompleted: Math.max(0, Math.floor(Number(savedOffline.lastReport.preyCompleted || 0)))
      }
    : null;
  return {
    lastReport: report,
    unread: Boolean(savedOffline?.unread && report),
    reports: Math.max(0, Math.floor(Number(savedOffline?.reports || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(savedOffline?.totalSeconds || 0))),
    totalKills: Math.max(0, Math.floor(Number(savedOffline?.totalKills || 0))),
    totalGold: Math.max(0, Math.floor(Number(savedOffline?.totalGold || 0))),
    totalTrainingSeconds: Math.max(0, Math.floor(Number(savedOffline?.totalTrainingSeconds || 0))),
    totalRestedXp: Math.max(0, Math.floor(Number(savedOffline?.totalRestedXp || 0))),
    totalBankInterest: Math.max(0, Math.floor(Number(savedOffline?.totalBankInterest || 0)))
  };
}

function normalizeHirelings(savedHirelings = {}) {
  const workers = {};
  const remaining = {};
  hirelingContracts.forEach(hireling => {
    const level = Math.max(0, Math.min(hireling.max, Math.floor(Number(savedHirelings?.workers?.[hireling.id] || 0))));
    if (level > 0) {
      workers[hireling.id] = level;
      remaining[hireling.id] = Math.max(0, Math.floor(Number(savedHirelings?.remaining?.[hireling.id] || hireling.duration || 300)));
    }
  });
  return {
    workers,
    remaining,
    parcels: Math.max(0, Math.floor(Number(savedHirelings?.parcels || 0))),
    itemsDelivered: Math.max(0, Math.floor(Number(savedHirelings?.itemsDelivered || 0))),
    goldDelivered: Math.max(0, Math.floor(Number(savedHirelings?.goldDelivered || 0))),
    spentGold: Math.max(0, Math.floor(Number(savedHirelings?.spentGold || 0)))
  };
}

function normalizeVocation(savedVocation) {
  const id = vocations.some(vocation => vocation.id === savedVocation?.id) ? savedVocation.id : "";
  return {
    id,
    rank: id ? Math.max(1, Math.min(VOCATION_MAX_RANK, Number(savedVocation?.rank || 1))) : 0,
    marks: Math.max(0, Math.floor(Number(savedVocation?.marks || 0))),
    promoted: Boolean(id && savedVocation?.promoted)
  };
}

function normalizeCharms(savedCharms) {
  const validTierIds = new Set(BESTIARY_KILL_TIERS.map(tier => tier.id));
  const claimed = {};
  Object.entries(savedCharms?.claimed || {}).forEach(([key, value]) => {
    if (!value) return;
    const [monsterId, tierId] = key.split(":");
    if (!monsters[monsterId] || !validTierIds.has(tierId)) return;
    claimed[key] = true;
  });

  return {
    points: Math.max(0, Math.floor(Number(savedCharms?.points || 0))),
    claimed,
    nodes: Object.fromEntries(
      charmNodes.map(node => {
        const rank = Number(savedCharms?.nodes?.[node.id] || 0);
        return [node.id, Math.max(0, Math.min(node.max, rank))];
      })
    )
  };
}

function normalizeCompanions(savedCompanions) {
  const owned = Object.fromEntries(
    companions.map(companion => {
      const saved = savedCompanions?.owned?.[companion.id] || {};
      const level = Math.max(0, Math.min(10, Number(saved.level || 0)));
      return [companion.id, level > 0 ? { level } : null];
    }).filter(([, value]) => value)
  );
  const activeId = owned[savedCompanions?.activeId] ? savedCompanions.activeId : "";
  return { activeId, owned };
}

function normalizeDungeons(savedDungeons) {
  const activeId = dungeons.some(dungeon => dungeon.id === savedDungeons?.activeId) ? savedDungeons.activeId : "";
  const activeDungeon = dungeons.find(dungeon => dungeon.id === activeId);
  return {
    activeId,
    wave: Math.max(0, Math.min((activeDungeon?.waves.length || 1) - 1, Number(savedDungeons?.wave || 0))),
    completions: Object.fromEntries(dungeons.map(dungeon => [dungeon.id, Math.max(0, Number(savedDungeons?.completions?.[dungeon.id] || 0))]))
  };
}

function normalizeEnhancements(savedEnhancements) {
  return Object.fromEntries(
    enhancementSlots.map(slot => [slot, Math.max(0, Math.min(10, Number(savedEnhancements?.[slot] || 0)))])
  );
}

function normalizeForge(savedForge = {}) {
  return {
    dust: Math.max(0, Math.floor(Number(savedForge?.dust || 0))),
    cores: Math.max(0, Math.floor(Number(savedForge?.cores || 0))),
    salvaged: Math.max(0, Math.floor(Number(savedForge?.salvaged || 0))),
    reforges: Math.max(0, Math.floor(Number(savedForge?.reforges || 0))),
    investedGold: Math.max(0, Math.floor(Number(savedForge?.investedGold || 0))),
    orders: Object.fromEntries(
      forgeOrders.map(order => {
        const rank = Math.max(0, Math.floor(Number(savedForge?.orders?.[order.id] || 0)));
        return [order.id, Math.min(order.max, rank)];
      })
    )
  };
}

function normalizeHousing(savedHousing = {}) {
  const deedId = houseDeeds.some(deed => deed.id === savedHousing?.deedId) ? savedHousing.deedId : "";
  return {
    deedId,
    restedXp: Math.max(0, Number(savedHousing?.restedXp || 0)),
    restedSpent: Math.max(0, Math.floor(Number(savedHousing?.restedSpent || 0))),
    visits: Math.max(0, Math.floor(Number(savedHousing?.visits || 0))),
    investedGold: Math.max(0, Math.floor(Number(savedHousing?.investedGold || 0))),
    furniture: Object.fromEntries(
      houseFurnishings.map(furnishing => {
        const rank = Math.max(0, Math.floor(Number(savedHousing?.furniture?.[furnishing.id] || 0)));
        return [furnishing.id, Math.min(furnishing.max, rank)];
      })
    )
  };
}

function normalizeTrophies(savedTrophies = {}) {
  return {
    mounted: Object.fromEntries(trophyCases.map(trophy => [trophy.id, Boolean(savedTrophies?.mounted?.[trophy.id])])),
    spentGold: Math.max(0, Math.floor(Number(savedTrophies?.spentGold || 0)))
  };
}

function normalizeRunePouch(savedRunePouch = {}) {
  const validRuneItems = new Set(runes.map(rune => rune.itemId));
  const normalizedRunes = {};
  Object.entries(savedRunePouch?.runes || {}).forEach(([itemId, qty]) => {
    if (!validRuneItems.has(itemId)) return;
    const amount = Math.max(0, Math.floor(Number(qty) || 0));
    if (amount > 0) normalizedRunes[itemId] = amount;
  });
  return {
    level: Math.max(0, Math.min(5, Math.floor(Number(savedRunePouch?.level || 0)))),
    runes: normalizedRunes,
    loaded: Math.max(0, Math.floor(Number(savedRunePouch?.loaded || 0))),
    withdrawn: Math.max(0, Math.floor(Number(savedRunePouch?.withdrawn || 0))),
    casts: Math.max(0, Math.floor(Number(savedRunePouch?.casts || 0)))
  };
}

function normalizeImbuements(savedImbuements = {}) {
  return {
    active: Object.fromEntries(
      imbuements.map(imbuement => {
        const remaining = Math.max(0, Math.floor(Number(savedImbuements?.active?.[imbuement.id] || 0)));
        return [imbuement.id, Math.min(imbuement.duration, remaining)];
      })
    ),
    casts: Object.fromEntries(
      imbuements.map(imbuement => [imbuement.id, Math.max(0, Math.floor(Number(savedImbuements?.casts?.[imbuement.id] || 0)))])
    ),
    totalSeconds: Math.max(0, Math.floor(Number(savedImbuements?.totalSeconds || 0))),
    completed: Math.max(0, Math.floor(Number(savedImbuements?.completed || 0))),
    spentGold: Math.max(0, Math.floor(Number(savedImbuements?.spentGold || 0)))
  };
}

function normalizeMarket(savedMarket = {}) {
  const rotationIndex = Math.max(0, Math.floor(Number(savedMarket?.rotationIndex || 0)));
  const validIds = new Set(marketOrders.map(order => order.id));
  const activeIds = Array.isArray(savedMarket?.activeIds)
    ? savedMarket.activeIds.filter(id => validIds.has(id)).slice(0, 8)
    : [];
  const fulfilled = {};
  Object.entries(savedMarket?.fulfilled || {}).forEach(([id, value]) => {
    if (value && validIds.has(id)) fulfilled[id] = true;
  });
  return {
    rotationIndex,
    remaining: Math.max(0, Math.min(MARKET_ROTATION_SECONDS, Math.floor(Number(savedMarket?.remaining || MARKET_ROTATION_SECONDS)))),
    activeIds: activeIds.length ? activeIds : getMarketRotationIds(rotationIndex),
    fulfilled,
    deals: Math.max(0, Math.floor(Number(savedMarket?.deals || 0))),
    rotations: Math.max(0, Math.floor(Number(savedMarket?.rotations || 0))),
    goldEarned: Math.max(0, Math.floor(Number(savedMarket?.goldEarned || 0))),
    goldSpent: Math.max(0, Math.floor(Number(savedMarket?.goldSpent || 0))),
    itemsSold: Math.max(0, Math.floor(Number(savedMarket?.itemsSold || 0))),
    itemsBought: Math.max(0, Math.floor(Number(savedMarket?.itemsBought || 0)))
  };
}

function normalizeNoticeBoard(savedBoard = {}) {
  const rotationIndex = Math.max(0, Math.floor(Number(savedBoard?.rotationIndex || 0)));
  const validIds = new Set(noticeOrders.map(order => order.id));
  const activeIds = Array.isArray(savedBoard?.activeIds)
    ? savedBoard.activeIds.filter(id => validIds.has(id)).slice(0, 4)
    : [];
  const claimed = {};
  Object.entries(savedBoard?.claimed || {}).forEach(([id, value]) => {
    if (value && validIds.has(id)) claimed[id] = true;
  });
  return {
    rotationIndex,
    remaining: Math.max(0, Math.min(NOTICE_ROTATION_SECONDS, Math.floor(Number(savedBoard?.remaining || NOTICE_ROTATION_SECONDS)))),
    activeIds: activeIds.length ? activeIds : getNoticeRotationIds(rotationIndex),
    claimed,
    completions: Math.max(0, Math.floor(Number(savedBoard?.completions || 0))),
    rotations: Math.max(0, Math.floor(Number(savedBoard?.rotations || 0))),
    writs: Math.max(0, Math.floor(Number(savedBoard?.writs || 0))),
    goldEarned: Math.max(0, Math.floor(Number(savedBoard?.goldEarned || 0))),
    xpEarned: Math.max(0, Math.floor(Number(savedBoard?.xpEarned || 0)))
  };
}

function normalizeBountyBoard(savedBoard = {}) {
  const missionIds = new Set(bountyMissions.map(mission => mission.id));
  const activeIds = Array.isArray(savedBoard?.activeIds)
    ? savedBoard.activeIds.filter(id => missionIds.has(id)).slice(0, 4)
    : [];
  const claimed = {};
  Object.entries(savedBoard?.claimed || {}).forEach(([id, value]) => {
    if (value && missionIds.has(id)) claimed[id] = true;
  });
  const perkIds = new Set(bountyPerks.map(perk => perk.id));
  const normalizeHistory = entry => {
    if (!entry || typeof entry !== "object") return null;
    const id = String(entry.id || "");
    if (!missionIds.has(id) && !perkIds.has(id)) return null;
    return {
      id,
      name: String(entry.name || id),
      reward: String(entry.reward || entry.bonus || ""),
      at: Math.max(0, Number(entry.at || 0))
    };
  };
  const perks = Object.fromEntries(
    bountyPerks.map(perk => {
      const rank = Math.max(0, Math.floor(Number(savedBoard?.perks?.[perk.id] || 0)));
      return [perk.id, Math.min(perk.max, rank)];
    })
  );
  const history = Array.isArray(savedBoard?.history)
    ? savedBoard.history.map(normalizeHistory).filter(Boolean).slice(0, 10)
    : [];
  return {
    rotationIndex: Math.max(0, Math.floor(Number(savedBoard?.rotationIndex || 0))),
    remaining: Math.max(0, Math.min(BOUNTY_ROTATION_SECONDS, Math.floor(Number(savedBoard?.remaining || BOUNTY_ROTATION_SECONDS)))),
    activeIds: activeIds.length ? activeIds : getBountyRotationIds(savedBoard?.rotationIndex || 0),
    claimed,
    medals: Math.max(0, Math.floor(Number(savedBoard?.medals || 0))),
    totalMedals: Math.max(0, Math.floor(Number(savedBoard?.totalMedals || 0))),
    spentMedals: Math.max(0, Math.floor(Number(savedBoard?.spentMedals || 0))),
    completions: Math.max(0, Math.floor(Number(savedBoard?.completions || 0))),
    rotations: Math.max(0, Math.floor(Number(savedBoard?.rotations || 0))),
    perks,
    lastClaim: normalizeHistory(savedBoard?.lastClaim),
    lastPurchase: normalizeHistory(savedBoard?.lastPurchase),
    history
  };
}

function normalizeSeason(savedSeason = {}) {
  const validIds = new Set(seasonTrack.map(tier => tier.id));
  const claimed = {};
  Object.entries(savedSeason?.claimed || {}).forEach(([id, value]) => {
    if (value && validIds.has(id)) claimed[id] = true;
  });
  return {
    claimed,
    claimedCount: Object.keys(claimed).length,
    xpEarned: Math.max(0, Math.floor(Number(savedSeason?.xpEarned || 0))),
    goldEarned: Math.max(0, Math.floor(Number(savedSeason?.goldEarned || 0)))
  };
}

function normalizeLoadoutStudio(savedStudio = {}) {
  const validIds = new Set(loadoutPresets.map(loadout => loadout.id));
  const normalizeSwap = swap => {
    if (!swap || typeof swap !== "object" || !validIds.has(swap.id)) return null;
    const loadout = loadoutPresets.find(entry => entry.id === swap.id);
    return {
      id: swap.id,
      name: String(swap.name || loadout?.name || swap.id),
      attackMode: attackModes[swap.attackMode] ? swap.attackMode : loadout?.attackMode || "balanced",
      at: Math.max(0, Number(swap.at || 0))
    };
  };
  const activeId = validIds.has(savedStudio?.activeId) ? savedStudio.activeId : loadoutPresets[0]?.id || "";
  const history = Array.isArray(savedStudio?.history)
    ? savedStudio.history.map(normalizeSwap).filter(Boolean).slice(0, 8)
    : [];
  return {
    activeId,
    swaps: Math.max(0, Math.floor(Number(savedStudio?.swaps || 0))),
    lastSwap: normalizeSwap(savedStudio?.lastSwap),
    history
  };
}

function normalizeSkillFocusStudio(savedStudio = {}) {
  const validIds = new Set(skillFocuses.map(focus => focus.id));
  const normalizeSwap = swap => {
    if (!swap || typeof swap !== "object" || !validIds.has(swap.id)) return null;
    const focus = skillFocuses.find(entry => entry.id === swap.id);
    return {
      id: swap.id,
      name: String(swap.name || focus?.name || swap.id),
      skill: String(swap.skill || focus?.skill || ""),
      at: Math.max(0, Number(swap.at || 0))
    };
  };
  const activeId = validIds.has(savedStudio?.activeId) ? savedStudio.activeId : skillFocuses[0]?.id || "";
  const history = Array.isArray(savedStudio?.history)
    ? savedStudio.history.map(normalizeSwap).filter(Boolean).slice(0, 8)
    : [];
  return {
    activeId,
    swaps: Math.max(0, Math.floor(Number(savedStudio?.swaps || 0))),
    trainedXp: Math.max(0, Math.floor(Number(savedStudio?.trainedXp || 0))),
    lastSwap: normalizeSwap(savedStudio?.lastSwap),
    history
  };
}

function normalizeCampfireWorkshop(savedWorkshop = {}) {
  const validIds = new Set(campfireNodes.map(node => node.id));
  const normalizePurchase = purchase => {
    if (!purchase || typeof purchase !== "object" || !validIds.has(purchase.id)) return null;
    const node = campfireNodes.find(entry => entry.id === purchase.id);
    return {
      id: purchase.id,
      name: String(purchase.name || node?.name || purchase.id),
      rank: Math.max(0, Math.min(node?.max || 999, Math.floor(Number(purchase.rank || 0)))),
      bonus: String(purchase.bonus || ""),
      at: Math.max(0, Number(purchase.at || 0))
    };
  };
  const nodes = Object.fromEntries(
    campfireNodes.map(node => {
      const rank = Math.max(0, Math.floor(Number(savedWorkshop?.nodes?.[node.id] || 0)));
      return [node.id, Math.min(node.max, rank)];
    })
  );
  const history = Array.isArray(savedWorkshop?.history)
    ? savedWorkshop.history.map(normalizePurchase).filter(Boolean).slice(0, 8)
    : [];
  return {
    embers: Math.max(0, Number(savedWorkshop?.embers || 0)),
    totalEmbers: Math.max(0, Number(savedWorkshop?.totalEmbers || 0)),
    spentEmbers: Math.max(0, Math.floor(Number(savedWorkshop?.spentEmbers || 0))),
    restSeconds: Math.max(0, Math.floor(Number(savedWorkshop?.restSeconds || 0))),
    nodes,
    purchases: Math.max(0, Math.floor(Number(savedWorkshop?.purchases || 0))),
    lastPurchase: normalizePurchase(savedWorkshop?.lastPurchase),
    history
  };
}

function normalizePrismLab(savedLab = {}) {
  const validIds = new Set(prismNodes.map(node => node.id));
  const normalizePurchase = purchase => {
    if (!purchase || typeof purchase !== "object" || !validIds.has(purchase.id)) return null;
    const node = prismNodes.find(entry => entry.id === purchase.id);
    return {
      id: purchase.id,
      name: String(purchase.name || node?.name || purchase.id),
      rank: Math.max(0, Math.min(node?.max || 999, Math.floor(Number(purchase.rank || 0)))),
      bonus: String(purchase.bonus || ""),
      at: Math.max(0, Number(purchase.at || 0))
    };
  };
  const nodes = Object.fromEntries(
    prismNodes.map(node => {
      const rank = Math.max(0, Math.floor(Number(savedLab?.nodes?.[node.id] || 0)));
      return [node.id, Math.min(node.max, rank)];
    })
  );
  const history = Array.isArray(savedLab?.history)
    ? savedLab.history.map(normalizePurchase).filter(Boolean).slice(0, 8)
    : [];
  return {
    shards: Math.max(0, Math.floor(Number(savedLab?.shards || 0))),
    totalShards: Math.max(0, Math.floor(Number(savedLab?.totalShards || 0))),
    spentShards: Math.max(0, Math.floor(Number(savedLab?.spentShards || 0))),
    nodes,
    purchases: Math.max(0, Math.floor(Number(savedLab?.purchases || 0))),
    lastPurchase: normalizePurchase(savedLab?.lastPurchase),
    history
  };
}

function normalizeMilestoneBoard(savedBoard = {}) {
  const validIds = new Set(milestoneMissions.map(milestone => milestone.id));
  const normalizeClaim = claim => {
    if (!claim || typeof claim !== "object" || !validIds.has(claim.id)) return null;
    const milestone = milestoneMissions.find(entry => entry.id === claim.id);
    return {
      id: claim.id,
      name: String(claim.name || milestone?.name || claim.id),
      reward: String(claim.reward || ""),
      at: Math.max(0, Number(claim.at || 0))
    };
  };
  const claimed = {};
  Object.entries(savedBoard?.claimed || {}).forEach(([id, value]) => {
    if (value && validIds.has(id)) claimed[id] = true;
  });
  const history = Array.isArray(savedBoard?.history)
    ? savedBoard.history.map(normalizeClaim).filter(Boolean).slice(0, 8)
    : [];
  return {
    claimed,
    claimedCount: Object.keys(claimed).length,
    xpEarned: Math.max(0, Math.floor(Number(savedBoard?.xpEarned || 0))),
    goldEarned: Math.max(0, Math.floor(Number(savedBoard?.goldEarned || 0))),
    momentumEarned: Math.max(0, Math.floor(Number(savedBoard?.momentumEarned || 0))),
    sparksEarned: Math.max(0, Math.floor(Number(savedBoard?.sparksEarned || 0))),
    lastClaim: normalizeClaim(savedBoard?.lastClaim),
    history
  };
}

function normalizeDailyRewards(savedDaily = {}) {
  return {
    lastClaimDay: typeof savedDaily?.lastClaimDay === "string" ? savedDaily.lastClaimDay : "",
    streak: Math.max(0, Math.floor(Number(savedDaily?.streak || 0))),
    totalClaims: Math.max(0, Math.floor(Number(savedDaily?.totalClaims || 0))),
    xpEarned: Math.max(0, Math.floor(Number(savedDaily?.xpEarned || 0))),
    goldEarned: Math.max(0, Math.floor(Number(savedDaily?.goldEarned || 0)))
  };
}

function normalizeBoosts(savedBoosts = {}) {
  return {
    active: Object.fromEntries(
      boostLab.map(boost => {
        const remaining = Math.max(0, Math.floor(Number(savedBoosts?.active?.[boost.id] || 0)));
        return [boost.id, Math.min(Math.max(1, Math.floor(Number(boost.duration || 1))), remaining)];
      })
    ),
    casts: Object.fromEntries(
      boostLab.map(boost => [boost.id, Math.max(0, Math.floor(Number(savedBoosts?.casts?.[boost.id] || 0)))])
    ),
    spentGold: Math.max(0, Math.floor(Number(savedBoosts?.spentGold || 0))),
    spentWrits: Math.max(0, Math.floor(Number(savedBoosts?.spentWrits || 0)))
  };
}

function normalizeCatalysts(savedCatalysts = {}) {
  const spentItems = {};
  Object.entries(savedCatalysts?.spentItems || {}).forEach(([id, qty]) => {
    if (!items[id]) return;
    const amount = Math.max(0, Math.floor(Number(qty || 0)));
    if (amount > 0) spentItems[id] = amount;
  });
  return {
    nodes: Object.fromEntries(
      catalystNodes.map(node => {
        const rank = Math.max(0, Math.floor(Number(savedCatalysts?.nodes?.[node.id] || 0)));
        return [node.id, Math.min(node.max, rank)];
      })
    ),
    spentGold: Math.max(0, Math.floor(Number(savedCatalysts?.spentGold || 0))),
    spentItems
  };
}

function normalizeFortuneWheel(savedWheel = {}) {
  const validIds = new Set(fortuneWheelSegments.map(segment => segment.id));
  const normalizeReward = reward => {
    if (!reward || typeof reward !== "object" || !validIds.has(reward.id)) return null;
    return {
      id: reward.id,
      name: String(reward.name || fortuneWheelSegments.find(segment => segment.id === reward.id)?.name || reward.id),
      tier: Math.max(0, Math.floor(Number(reward.tier || 0))),
      at: Math.max(0, Number(reward.at || 0)),
      text: String(reward.text || "")
    };
  };
  const history = Array.isArray(savedWheel?.history)
    ? savedWheel.history.map(normalizeReward).filter(Boolean).slice(0, 8)
    : [];
  return {
    cooldown: Math.max(0, Math.min(fortuneWheelCooldown, Math.floor(Number(savedWheel?.cooldown || 0)))),
    spins: Math.max(0, Math.floor(Number(savedWheel?.spins || 0))),
    streak: Math.max(0, Math.floor(Number(savedWheel?.streak || 0))),
    bestTier: Math.max(0, Math.floor(Number(savedWheel?.bestTier || 0))),
    lastReward: normalizeReward(savedWheel?.lastReward),
    history
  };
}

function normalizeAlchemyLab(savedLab = {}) {
  const validIds = new Set(alchemyBrews.map(brew => brew.id));
  const activeId = validIds.has(savedLab?.activeId) ? savedLab.activeId : "";
  const normalizeResult = result => {
    if (!result || typeof result !== "object" || !validIds.has(result.id)) return null;
    return {
      id: result.id,
      name: String(result.name || alchemyBrews.find(brew => brew.id === result.id)?.name || result.id),
      at: Math.max(0, Number(result.at || 0)),
      text: String(result.text || "")
    };
  };
  const history = Array.isArray(savedLab?.history)
    ? savedLab.history.map(normalizeResult).filter(Boolean).slice(0, 8)
    : [];
  return {
    activeId,
    remaining: activeId ? Math.max(0, Math.floor(Number(savedLab?.remaining || 0))) : 0,
    duration: activeId ? Math.max(0, Math.floor(Number(savedLab?.duration || 0))) : 0,
    brews: Math.max(0, Math.floor(Number(savedLab?.brews || 0))),
    completed: Math.max(0, Math.floor(Number(savedLab?.completed || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(savedLab?.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(savedLab?.spentGold || 0))),
    lastResult: normalizeResult(savedLab?.lastResult),
    history
  };
}

function normalizeArenaTrials(savedArena = {}) {
  const validIds = new Set(arenaTrials.map(trial => trial.id));
  const activeId = validIds.has(savedArena?.activeId) ? savedArena.activeId : "";
  const normalizeResult = result => {
    if (!result || typeof result !== "object" || !validIds.has(result.id)) return null;
    return {
      id: result.id,
      name: String(result.name || arenaTrials.find(trial => trial.id === result.id)?.name || result.id),
      rank: Math.max(0, Math.floor(Number(result.rank || 0))),
      at: Math.max(0, Number(result.at || 0)),
      text: String(result.text || "")
    };
  };
  const history = Array.isArray(savedArena?.history)
    ? savedArena.history.map(normalizeResult).filter(Boolean).slice(0, 8)
    : [];
  return {
    activeId,
    remaining: activeId ? Math.max(0, Math.floor(Number(savedArena?.remaining || 0))) : 0,
    duration: activeId ? Math.max(0, Math.floor(Number(savedArena?.duration || 0))) : 0,
    completions: Object.fromEntries(
      arenaTrials.map(trial => {
        const rank = Math.max(0, Math.floor(Number(savedArena?.completions?.[trial.id] || 0)));
        return [trial.id, Math.min(trial.max, rank)];
      })
    ),
    victories: Math.max(0, Math.floor(Number(savedArena?.victories || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(savedArena?.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(savedArena?.spentGold || 0))),
    lastResult: normalizeResult(savedArena?.lastResult),
    history
  };
}

function normalizeCardAlbum(savedAlbum = {}) {
  const validIds = new Set(cardAlbumCards.map(card => card.id));
  const owned = Object.fromEntries(
    cardAlbumCards.map(card => {
      const source = savedAlbum?.owned?.[card.id] || {};
      return [
        card.id,
        {
          copies: Math.max(0, Math.floor(Number(source.copies || 0))),
          rank: Math.max(0, Math.min(card.max, Math.floor(Number(source.rank || 0))))
        }
      ];
    })
  );
  const lastPack = Array.isArray(savedAlbum?.lastPack)
    ? savedAlbum.lastPack
        .filter(row => row && validIds.has(row.id))
        .map(row => ({
          id: row.id,
          name: String(row.name || cardAlbumCards.find(card => card.id === row.id)?.name || row.id),
          rarity: String(row.rarity || cardAlbumCards.find(card => card.id === row.id)?.rarity || "common"),
          duplicate: Boolean(row.duplicate)
        }))
        .slice(0, cardAlbumPack.size || 3)
    : [];
  const history = Array.isArray(savedAlbum?.history)
    ? savedAlbum.history
        .map(entry => ({
          at: Math.max(0, Number(entry?.at || 0)),
          cards: Array.isArray(entry?.cards) ? entry.cards.filter(id => validIds.has(id)).slice(0, cardAlbumPack.size || 3) : []
        }))
        .filter(entry => entry.cards.length)
        .slice(0, 8)
    : [];
  return {
    owned,
    dust: Math.max(0, Math.floor(Number(savedAlbum?.dust || 0))),
    packsOpened: Math.max(0, Math.floor(Number(savedAlbum?.packsOpened || 0))),
    upgraded: Math.max(0, Math.floor(Number(savedAlbum?.upgraded || 0))),
    spentGold: Math.max(0, Math.floor(Number(savedAlbum?.spentGold || 0))),
    lastPack,
    history
  };
}

function normalizeResearchLab(savedLab = {}) {
  const validIds = new Set(researchProjects.map(project => project.id));
  const activeId = validIds.has(savedLab?.activeId) ? savedLab.activeId : "";
  const normalizeResult = result => {
    if (!result || typeof result !== "object" || !validIds.has(result.id)) return null;
    return {
      id: result.id,
      name: String(result.name || researchProjects.find(project => project.id === result.id)?.name || result.id),
      rank: Math.max(0, Math.floor(Number(result.rank || 0))),
      at: Math.max(0, Number(result.at || 0)),
      text: String(result.text || "")
    };
  };
  const history = Array.isArray(savedLab?.history)
    ? savedLab.history.map(normalizeResult).filter(Boolean).slice(0, 8)
    : [];
  return {
    activeId,
    remaining: activeId ? Math.max(0, Math.floor(Number(savedLab?.remaining || 0))) : 0,
    duration: activeId ? Math.max(0, Math.floor(Number(savedLab?.duration || 0))) : 0,
    ranks: Object.fromEntries(
      researchProjects.map(project => {
        const rank = Math.max(0, Math.floor(Number(savedLab?.ranks?.[project.id] || 0)));
        return [project.id, Math.min(project.max, rank)];
      })
    ),
    completed: Math.max(0, Math.floor(Number(savedLab?.completed || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(savedLab?.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(savedLab?.spentGold || 0))),
    lastResult: normalizeResult(savedLab?.lastResult),
    history
  };
}

function normalizeRelicGarden(savedGarden = {}) {
  const validIds = new Set(gardenSeeds.map(seed => seed.id));
  const normalizeHarvest = harvest => {
    if (!harvest || typeof harvest !== "object" || !validIds.has(harvest.id)) return null;
    return {
      id: harvest.id,
      name: String(harvest.name || gardenSeeds.find(seed => seed.id === harvest.id)?.name || harvest.id),
      rank: Math.max(0, Math.floor(Number(harvest.rank || 0))),
      plot: Math.max(1, Math.floor(Number(harvest.plot || 1))),
      at: Math.max(0, Number(harvest.at || 0)),
      text: String(harvest.text || "")
    };
  };
  const sourcePlots = Array.isArray(savedGarden?.plots) ? savedGarden.plots : [];
  const plots = Array.from({ length: GARDEN_PLOT_COUNT }, (_, index) => {
    const plot = sourcePlots[index] || {};
    const seedId = validIds.has(plot.seedId) ? plot.seedId : "";
    return {
      seedId,
      remaining: seedId ? Math.max(0, Math.floor(Number(plot.remaining || 0))) : 0,
      duration: seedId ? Math.max(0, Math.floor(Number(plot.duration || 0))) : 0
    };
  });
  const history = Array.isArray(savedGarden?.history)
    ? savedGarden.history.map(normalizeHarvest).filter(Boolean).slice(0, 8)
    : [];
  return {
    plots,
    ranks: Object.fromEntries(
      gardenSeeds.map(seed => {
        const rank = Math.max(0, Math.floor(Number(savedGarden?.ranks?.[seed.id] || 0)));
        return [seed.id, Math.min(seed.max, rank)];
      })
    ),
    harvests: Math.max(0, Math.floor(Number(savedGarden?.harvests || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(savedGarden?.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(savedGarden?.spentGold || 0))),
    lastHarvest: normalizeHarvest(savedGarden?.lastHarvest),
    history
  };
}

function normalizeSoulShrine(savedShrine = {}) {
  const validIds = new Set(soulNodes.map(node => node.id));
  const normalizePurchase = purchase => {
    if (!purchase || typeof purchase !== "object" || !validIds.has(purchase.id)) return null;
    return {
      id: purchase.id,
      name: String(purchase.name || soulNodes.find(node => node.id === purchase.id)?.name || purchase.id),
      rank: Math.max(0, Math.floor(Number(purchase.rank || 0))),
      cost: Math.max(0, Math.floor(Number(purchase.cost || 0))),
      at: Math.max(0, Number(purchase.at || 0))
    };
  };
  const history = Array.isArray(savedShrine?.history)
    ? savedShrine.history.map(normalizePurchase).filter(Boolean).slice(0, 8)
    : [];
  return {
    essence: Math.max(0, Math.floor(Number(savedShrine?.essence || 0))),
    totalEssence: Math.max(0, Math.floor(Number(savedShrine?.totalEssence || 0))),
    spentEssence: Math.max(0, Math.floor(Number(savedShrine?.spentEssence || 0))),
    nodes: Object.fromEntries(
      soulNodes.map(node => {
        const rank = Math.max(0, Math.floor(Number(savedShrine?.nodes?.[node.id] || 0)));
        return [node.id, Math.min(node.max, rank)];
      })
    ),
    purchases: Math.max(0, Math.floor(Number(savedShrine?.purchases || 0))),
    lastPurchase: normalizePurchase(savedShrine?.lastPurchase),
    history
  };
}

function normalizeTreasureVault(savedVault = {}) {
  const validIds = new Set(treasureChests.map(chest => chest.id));
  const normalizeReward = reward => {
    if (!reward || typeof reward !== "object" || !validIds.has(reward.id)) return null;
    return {
      id: reward.id,
      name: String(reward.name || treasureChests.find(chest => chest.id === reward.id)?.name || reward.id),
      reward: String(reward.reward || ""),
      rare: Boolean(reward.rare),
      rank: Math.max(0, Math.floor(Number(reward.rank || 0))),
      at: Math.max(0, Number(reward.at || 0))
    };
  };
  const history = Array.isArray(savedVault?.history)
    ? savedVault.history.map(normalizeReward).filter(Boolean).slice(0, 8)
    : [];
  return {
    fragments: Math.max(0, Math.floor(Number(savedVault?.fragments || 0))),
    totalFragments: Math.max(0, Math.floor(Number(savedVault?.totalFragments || 0))),
    spentFragments: Math.max(0, Math.floor(Number(savedVault?.spentFragments || 0))),
    opened: Math.max(0, Math.floor(Number(savedVault?.opened || 0))),
    ranks: Object.fromEntries(
      treasureChests.map(chest => {
        const rank = Math.max(0, Math.floor(Number(savedVault?.ranks?.[chest.id] || 0)));
        return [chest.id, Math.min(chest.max, rank)];
      })
    ),
    pity: Object.fromEntries(
      treasureChests.map(chest => [chest.id, Math.max(0, Math.floor(Number(savedVault?.pity?.[chest.id] || 0)))])
    ),
    lastReward: normalizeReward(savedVault?.lastReward),
    history
  };
}

function normalizeChronicleLibrary(savedLibrary = {}) {
  const validEntries = new Set(chronicleEntries.map(entry => entry.id));
  const validNodes = new Set(chronicleNodes.map(node => node.id));
  const claimed = {};
  Object.entries(savedLibrary?.claimed || {}).forEach(([id, value]) => {
    if (validEntries.has(id) && value) claimed[id] = true;
  });
  const normalizeEntry = entry => {
    if (!entry || typeof entry !== "object" || !validEntries.has(entry.id)) return null;
    return {
      id: entry.id,
      title: String(entry.title || chronicleEntries.find(row => row.id === entry.id)?.title || entry.id),
      reward: String(entry.reward || ""),
      at: Math.max(0, Number(entry.at || 0))
    };
  };
  const history = Array.isArray(savedLibrary?.history)
    ? savedLibrary.history.map(normalizeEntry).filter(Boolean).slice(0, 8)
    : [];
  return {
    pages: Math.max(0, Math.floor(Number(savedLibrary?.pages || 0))),
    totalPages: Math.max(0, Math.floor(Number(savedLibrary?.totalPages || 0))),
    spentPages: Math.max(0, Math.floor(Number(savedLibrary?.spentPages || 0))),
    claimed,
    nodes: Object.fromEntries(
      chronicleNodes.map(node => {
        const rank = Math.max(0, Math.floor(Number(savedLibrary?.nodes?.[node.id] || 0)));
        return [node.id, Math.min(node.max, rank)];
      })
    ),
    claims: Math.max(0, Math.floor(Number(savedLibrary?.claims || 0))),
    purchases: Math.max(0, Math.floor(Number(savedLibrary?.purchases || 0))),
    lastEntry: normalizeEntry(savedLibrary?.lastEntry),
    history
  };
}

function normalizeRiftGates(savedRifts = {}) {
  const validIds = new Set(riftGates.map(rift => rift.id));
  const normalizeResult = result => {
    if (!result || typeof result !== "object" || !validIds.has(result.id)) return null;
    const rift = riftGates.find(entry => entry.id === result.id);
    return {
      id: result.id,
      name: String(result.name || rift?.name || result.id),
      reward: String(result.reward || ""),
      rank: Math.max(0, Math.min(rift?.max || 999, Math.floor(Number(result.rank || 0)))),
      at: Math.max(0, Number(result.at || 0))
    };
  };
  const active = riftGates.find(rift => rift.id === savedRifts?.activeId);
  const history = Array.isArray(savedRifts?.history)
    ? savedRifts.history.map(normalizeResult).filter(Boolean).slice(0, 8)
    : [];
  return {
    energy: Math.max(0, Math.floor(Number(savedRifts?.energy || 0))),
    totalEnergy: Math.max(0, Math.floor(Number(savedRifts?.totalEnergy || 0))),
    spentEnergy: Math.max(0, Math.floor(Number(savedRifts?.spentEnergy || 0))),
    activeId: active ? active.id : "",
    remaining: active ? Math.max(0, Math.min(getRiftGateDuration({ ...freshState(), riftGates: savedRifts }, active), Math.floor(Number(savedRifts?.remaining || 0)))) : 0,
    duration: active ? Math.max(0, Math.floor(Number(savedRifts?.duration || active.duration || 0))) : 0,
    completions: Object.fromEntries(
      riftGates.map(rift => {
        const rank = Math.max(0, Math.floor(Number(savedRifts?.completions?.[rift.id] || 0)));
        return [rift.id, Math.min(rift.max, rank)];
      })
    ),
    opened: Math.max(0, Math.floor(Number(savedRifts?.opened || 0))),
    completed: Math.max(0, Math.floor(Number(savedRifts?.completed || 0))),
    lastResult: normalizeResult(savedRifts?.lastResult),
    history
  };
}

function normalizeStarfallAtlas(savedAtlas = {}) {
  const validIds = new Set(constellationNodes.map(node => node.id));
  const normalizePurchase = purchase => {
    if (!purchase || typeof purchase !== "object" || !validIds.has(purchase.id)) return null;
    const node = constellationNodes.find(entry => entry.id === purchase.id);
    return {
      id: purchase.id,
      name: String(purchase.name || node?.name || purchase.id),
      rank: Math.max(0, Math.min(node?.max || 999, Math.floor(Number(purchase.rank || 0)))),
      bonus: String(purchase.bonus || ""),
      at: Math.max(0, Number(purchase.at || 0))
    };
  };
  const history = Array.isArray(savedAtlas?.history)
    ? savedAtlas.history.map(normalizePurchase).filter(Boolean).slice(0, 8)
    : [];
  return {
    stardust: Math.max(0, Math.floor(Number(savedAtlas?.stardust || 0))),
    totalStardust: Math.max(0, Math.floor(Number(savedAtlas?.totalStardust || 0))),
    spentStardust: Math.max(0, Math.floor(Number(savedAtlas?.spentStardust || 0))),
    nodes: Object.fromEntries(
      constellationNodes.map(node => {
        const rank = Math.max(0, Math.floor(Number(savedAtlas?.nodes?.[node.id] || 0)));
        return [node.id, Math.min(node.max, rank)];
      })
    ),
    purchases: Math.max(0, Math.floor(Number(savedAtlas?.purchases || 0))),
    lastPurchase: normalizePurchase(savedAtlas?.lastPurchase),
    history
  };
}

function normalizeDreamObservatory(savedDreams = {}) {
  const validIds = new Set(dreamWeaves.map(dream => dream.id));
  const normalizeResult = result => {
    if (!result || typeof result !== "object" || !validIds.has(result.id)) return null;
    const dream = dreamWeaves.find(entry => entry.id === result.id);
    return {
      id: result.id,
      name: String(result.name || dream?.name || result.id),
      reward: String(result.reward || ""),
      rank: Math.max(0, Math.min(dream?.max || 999, Math.floor(Number(result.rank || 0)))),
      at: Math.max(0, Number(result.at || 0))
    };
  };
  const active = dreamWeaves.find(dream => dream.id === savedDreams?.activeId);
  const history = Array.isArray(savedDreams?.history)
    ? savedDreams.history.map(normalizeResult).filter(Boolean).slice(0, 8)
    : [];
  return {
    shards: Math.max(0, Math.floor(Number(savedDreams?.shards || 0))),
    totalShards: Math.max(0, Math.floor(Number(savedDreams?.totalShards || 0))),
    spentShards: Math.max(0, Math.floor(Number(savedDreams?.spentShards || 0))),
    activeId: active ? active.id : "",
    remaining: active ? Math.max(0, Math.min(getDreamWeaveDuration({ ...freshState(), dreamObservatory: savedDreams }, active), Math.floor(Number(savedDreams?.remaining || 0)))) : 0,
    duration: active ? Math.max(0, Math.floor(Number(savedDreams?.duration || active.duration || 0))) : 0,
    completions: Object.fromEntries(
      dreamWeaves.map(dream => {
        const rank = Math.max(0, Math.floor(Number(savedDreams?.completions?.[dream.id] || 0)));
        return [dream.id, Math.min(dream.max, rank)];
      })
    ),
    started: Math.max(0, Math.floor(Number(savedDreams?.started || 0))),
    completed: Math.max(0, Math.floor(Number(savedDreams?.completed || 0))),
    lastResult: normalizeResult(savedDreams?.lastResult),
    history
  };
}

function normalizeGlyphWorkshop(savedWorkshop = {}) {
  const validIds = new Set(glyphPatterns.map(pattern => pattern.id));
  const normalizeInscription = inscription => {
    if (!inscription || typeof inscription !== "object" || !validIds.has(inscription.id)) return null;
    const pattern = glyphPatterns.find(entry => entry.id === inscription.id);
    return {
      id: inscription.id,
      name: String(inscription.name || pattern?.name || inscription.id),
      rank: Math.max(0, Math.min(pattern?.max || 999, Math.floor(Number(inscription.rank || 0)))),
      bonus: String(inscription.bonus || ""),
      at: Math.max(0, Number(inscription.at || 0))
    };
  };
  const history = Array.isArray(savedWorkshop?.history)
    ? savedWorkshop.history.map(normalizeInscription).filter(Boolean).slice(0, 8)
    : [];
  return {
    ink: Math.max(0, Math.floor(Number(savedWorkshop?.ink || 0))),
    totalInk: Math.max(0, Math.floor(Number(savedWorkshop?.totalInk || 0))),
    spentInk: Math.max(0, Math.floor(Number(savedWorkshop?.spentInk || 0))),
    patterns: Object.fromEntries(
      glyphPatterns.map(pattern => {
        const rank = Math.max(0, Math.floor(Number(savedWorkshop?.patterns?.[pattern.id] || 0)));
        return [pattern.id, Math.min(pattern.max, rank)];
      })
    ),
    inscribed: Math.max(0, Math.floor(Number(savedWorkshop?.inscribed || 0))),
    lastInscription: normalizeInscription(savedWorkshop?.lastInscription),
    history
  };
}

function normalizeCurioMuseum(savedMuseum = {}) {
  const validIds = new Set(museumExhibits.map(exhibit => exhibit.id));
  const normalizeRestoration = restoration => {
    if (!restoration || typeof restoration !== "object" || !validIds.has(restoration.id)) return null;
    const exhibit = museumExhibits.find(entry => entry.id === restoration.id);
    return {
      id: restoration.id,
      name: String(restoration.name || exhibit?.name || restoration.id),
      rank: Math.max(0, Math.min(exhibit?.max || 999, Math.floor(Number(restoration.rank || 0)))),
      bonus: String(restoration.bonus || ""),
      at: Math.max(0, Number(restoration.at || 0))
    };
  };
  const history = Array.isArray(savedMuseum?.history)
    ? savedMuseum.history.map(normalizeRestoration).filter(Boolean).slice(0, 8)
    : [];
  return {
    shards: Math.max(0, Math.floor(Number(savedMuseum?.shards || 0))),
    totalShards: Math.max(0, Math.floor(Number(savedMuseum?.totalShards || 0))),
    spentShards: Math.max(0, Math.floor(Number(savedMuseum?.spentShards || 0))),
    exhibits: Object.fromEntries(
      museumExhibits.map(exhibit => {
        const rank = Math.max(0, Math.floor(Number(savedMuseum?.exhibits?.[exhibit.id] || 0)));
        return [exhibit.id, Math.min(exhibit.max, rank)];
      })
    ),
    restored: Math.max(0, Math.floor(Number(savedMuseum?.restored || 0))),
    lastRestoration: normalizeRestoration(savedMuseum?.lastRestoration),
    history
  };
}

function normalizeFestivalBoard(savedBoard = {}) {
  const validIds = new Set(festivalEvents.map(event => event.id));
  const normalizeResult = result => {
    if (!result || typeof result !== "object" || !validIds.has(result.id)) return null;
    const event = festivalEvents.find(entry => entry.id === result.id);
    return {
      id: result.id,
      name: String(result.name || event?.name || result.id),
      rank: Math.max(0, Math.min(event?.max || 999, Math.floor(Number(result.rank || 0)))),
      reward: String(result.reward || ""),
      at: Math.max(0, Number(result.at || 0))
    };
  };
  const active = festivalEvents.find(event => event.id === savedBoard?.activeId);
  const activeDuration = active ? getFestivalEventDuration({ ...freshState(), festivalBoard: savedBoard }, active) : 0;
  const history = Array.isArray(savedBoard?.history)
    ? savedBoard.history.map(normalizeResult).filter(Boolean).slice(0, 8)
    : [];
  return {
    tickets: Math.max(0, Math.floor(Number(savedBoard?.tickets || 0))),
    totalTickets: Math.max(0, Math.floor(Number(savedBoard?.totalTickets || 0))),
    spentTickets: Math.max(0, Math.floor(Number(savedBoard?.spentTickets || 0))),
    activeId: active ? active.id : "",
    remaining: active ? Math.max(0, Math.min(activeDuration, Math.floor(Number(savedBoard?.remaining || 0)))) : 0,
    duration: active ? Math.max(0, Math.floor(Number(savedBoard?.duration || activeDuration || 0))) : 0,
    completions: Object.fromEntries(
      festivalEvents.map(event => {
        const rank = Math.max(0, Math.floor(Number(savedBoard?.completions?.[event.id] || 0)));
        return [event.id, Math.min(event.max, rank)];
      })
    ),
    started: Math.max(0, Math.floor(Number(savedBoard?.started || 0))),
    completed: Math.max(0, Math.floor(Number(savedBoard?.completed || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(savedBoard?.totalSeconds || 0))),
    lastResult: normalizeResult(savedBoard?.lastResult),
    history
  };
}

function normalizeAuraStudio(savedStudio = {}) {
  const validIds = new Set(auraStyles.map(aura => aura.id));
  const normalizeAttunement = attunement => {
    if (!attunement || typeof attunement !== "object" || !validIds.has(attunement.id)) return null;
    const aura = auraStyles.find(entry => entry.id === attunement.id);
    return {
      id: attunement.id,
      name: String(attunement.name || aura?.name || attunement.id),
      rank: Math.max(0, Math.min(aura?.max || 999, Math.floor(Number(attunement.rank || 0)))),
      bonus: String(attunement.bonus || ""),
      at: Math.max(0, Number(attunement.at || 0))
    };
  };
  const styles = Object.fromEntries(
    auraStyles.map(aura => {
      const rank = Math.max(0, Math.floor(Number(savedStudio?.styles?.[aura.id] || 0)));
      return [aura.id, Math.min(aura.max, rank)];
    })
  );
  const activeId = validIds.has(savedStudio?.activeId) && styles[savedStudio.activeId] > 0 ? savedStudio.activeId : "";
  const history = Array.isArray(savedStudio?.history)
    ? savedStudio.history.map(normalizeAttunement).filter(Boolean).slice(0, 8)
    : [];
  return {
    essence: Math.max(0, Math.floor(Number(savedStudio?.essence || 0))),
    totalEssence: Math.max(0, Math.floor(Number(savedStudio?.totalEssence || 0))),
    spentEssence: Math.max(0, Math.floor(Number(savedStudio?.spentEssence || 0))),
    activeId,
    styles,
    attuned: Math.max(0, Math.floor(Number(savedStudio?.attuned || 0))),
    lastAttunement: normalizeAttunement(savedStudio?.lastAttunement),
    history
  };
}

function normalizeBattleRhythm(savedRhythm = {}) {
  const validIds = new Set(battleRhythms.map(rhythm => rhythm.id));
  const normalizeTune = tune => {
    if (!tune || typeof tune !== "object" || !validIds.has(tune.id)) return null;
    const rhythm = battleRhythms.find(entry => entry.id === tune.id);
    return {
      id: tune.id,
      name: String(tune.name || rhythm?.name || tune.id),
      rank: Math.max(0, Math.min(rhythm?.max || 999, Math.floor(Number(tune.rank || 0)))),
      bonus: String(tune.bonus || ""),
      at: Math.max(0, Number(tune.at || 0))
    };
  };
  const rhythms = Object.fromEntries(
    battleRhythms.map(rhythm => {
      const rank = Math.max(0, Math.floor(Number(savedRhythm?.rhythms?.[rhythm.id] || 0)));
      return [rhythm.id, Math.min(rhythm.max, rank)];
    })
  );
  const activeId = validIds.has(savedRhythm?.activeId) && rhythms[savedRhythm.activeId] > 0 ? savedRhythm.activeId : "";
  const history = Array.isArray(savedRhythm?.history)
    ? savedRhythm.history.map(normalizeTune).filter(Boolean).slice(0, 8)
    : [];
  return {
    sparks: Math.max(0, Math.floor(Number(savedRhythm?.sparks || 0))),
    totalSparks: Math.max(0, Math.floor(Number(savedRhythm?.totalSparks || 0))),
    spentSparks: Math.max(0, Math.floor(Number(savedRhythm?.spentSparks || 0))),
    activeId,
    rhythms,
    tuned: Math.max(0, Math.floor(Number(savedRhythm?.tuned || 0))),
    lastTune: normalizeTune(savedRhythm?.lastTune),
    history
  };
}

function normalizeCombatMomentum(savedMomentum = {}) {
  const validIds = new Set(momentumPerks.map(perk => perk.id));
  const normalizePurchase = purchase => {
    if (!purchase || typeof purchase !== "object" || !validIds.has(purchase.id)) return null;
    const perk = momentumPerks.find(entry => entry.id === purchase.id);
    return {
      id: purchase.id,
      name: String(purchase.name || perk?.name || purchase.id),
      rank: Math.max(0, Math.min(perk?.max || 999, Math.floor(Number(purchase.rank || 0)))),
      bonus: String(purchase.bonus || ""),
      at: Math.max(0, Number(purchase.at || 0))
    };
  };
  const perks = Object.fromEntries(
    momentumPerks.map(perk => {
      const rank = Math.max(0, Math.floor(Number(savedMomentum?.perks?.[perk.id] || 0)));
      return [perk.id, Math.min(perk.max, rank)];
    })
  );
  const history = Array.isArray(savedMomentum?.history)
    ? savedMomentum.history.map(normalizePurchase).filter(Boolean).slice(0, 8)
    : [];
  return {
    charge: Math.max(0, Math.floor(Number(savedMomentum?.charge || 0))),
    bestCharge: Math.max(0, Math.floor(Number(savedMomentum?.bestCharge || 0))),
    totalCharge: Math.max(0, Math.floor(Number(savedMomentum?.totalCharge || 0))),
    spentCharge: Math.max(0, Math.floor(Number(savedMomentum?.spentCharge || 0))),
    streak: Math.max(0, Math.floor(Number(savedMomentum?.streak || 0))),
    bestStreak: Math.max(0, Math.floor(Number(savedMomentum?.bestStreak || 0))),
    kills: Math.max(0, Math.floor(Number(savedMomentum?.kills || 0))),
    lastKillAt: Math.max(0, Number(savedMomentum?.lastKillAt || 0)),
    perks,
    purchases: Math.max(0, Math.floor(Number(savedMomentum?.purchases || 0))),
    lastPurchase: normalizePurchase(savedMomentum?.lastPurchase),
    history
  };
}

function getLocalDayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function normalizePrey(savedPrey = {}) {
  const rotationIndex = Math.max(0, Math.floor(Number(savedPrey?.rotationIndex || 0)));
  const validIds = new Set(preyCards.map(card => card.id));
  const offerIds = Array.isArray(savedPrey?.offerIds)
    ? savedPrey.offerIds.filter(id => validIds.has(id)).slice(0, 6)
    : [];
  const sourceSlots = Array.isArray(savedPrey?.active) ? savedPrey.active : [];
  const active = Array.from({ length: PREY_SLOT_COUNT }, (_, index) => {
    const source = sourceSlots[index] || {};
    const card = preyCards.find(entry => entry.id === source.cardId);
    if (!card) return { cardId: "", remaining: 0 };
    return {
      cardId: card.id,
      remaining: Math.max(0, Math.min(card.duration, Math.floor(Number(source.remaining || 0))))
    };
  });
  return {
    rotationIndex,
    remaining: Math.max(0, Math.min(PREY_ROTATION_SECONDS, Math.floor(Number(savedPrey?.remaining || PREY_ROTATION_SECONDS)))),
    offerIds: offerIds.length ? offerIds : getPreyRotationIds(rotationIndex),
    active,
    activations: Math.max(0, Math.floor(Number(savedPrey?.activations || 0))),
    rotations: Math.max(0, Math.floor(Number(savedPrey?.rotations || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(savedPrey?.totalSeconds || 0))),
    completed: Math.max(0, Math.floor(Number(savedPrey?.completed || 0))),
    spentGold: Math.max(0, Math.floor(Number(savedPrey?.spentGold || 0)))
  };
}

function normalizeUi(savedUi = {}) {
  const themeIds = new Set(["aurora", "ember", "arcane", "verdant", "candy", "midnight"]);
  const motionIds = new Set(["full", "calm", "off"]);
  const densityIds = new Set(["comfortable", "compact"]);
  const themeId = themeIds.has(savedUi?.themeId) ? savedUi.themeId : "aurora";
  const motion = motionIds.has(savedUi?.motion) ? savedUi.motion : "full";
  const density = densityIds.has(savedUi?.density) ? savedUi.density : "comfortable";
  return { themeId, motion, density };
}

function normalizeOutfits(savedOutfits = {}) {
  const owned = {};
  outfitSets.forEach(outfit => {
    const rank = Math.max(0, Math.min(outfit.max, Math.floor(Number(savedOutfits?.owned?.[outfit.id]?.rank || 0))));
    if (rank > 0) owned[outfit.id] = { rank };
  });
  if (!owned.citizen) owned.citizen = { rank: 1 };
  const equippedId = owned[savedOutfits?.equippedId] ? savedOutfits.equippedId : "citizen";
  return {
    equippedId,
    owned,
    spentGold: Math.max(0, Math.floor(Number(savedOutfits?.spentGold || 0))),
    changes: Math.max(0, Math.floor(Number(savedOutfits?.changes || 0)))
  };
}

function normalizeMounts(savedMounts = {}) {
  const owned = {};
  mountStable.forEach(mount => {
    const rank = Math.max(0, Math.min(mount.max, Math.floor(Number(savedMounts?.owned?.[mount.id]?.rank || 0))));
    if (rank > 0) owned[mount.id] = { rank };
  });
  if (!owned.donkey) owned.donkey = { rank: 1 };
  const equippedId = owned[savedMounts?.equippedId] ? savedMounts.equippedId : "donkey";
  return {
    equippedId,
    owned,
    spentGold: Math.max(0, Math.floor(Number(savedMounts?.spentGold || 0))),
    swaps: Math.max(0, Math.floor(Number(savedMounts?.swaps || 0)))
  };
}

function normalizeSupplyBelt(savedSupplyBelt = {}) {
  const normalizedItems = {};
  Object.entries(savedSupplyBelt?.items || {}).forEach(([itemId, qty]) => {
    if (!isSupplyBeltItem(itemId)) return;
    const amount = Math.max(0, Math.floor(Number(qty) || 0));
    if (amount > 0) normalizedItems[itemId] = amount;
  });
  return {
    level: Math.max(0, Math.min(5, Math.floor(Number(savedSupplyBelt?.level || 0)))),
    items: normalizedItems,
    loaded: Math.max(0, Math.floor(Number(savedSupplyBelt?.loaded || 0))),
    withdrawn: Math.max(0, Math.floor(Number(savedSupplyBelt?.withdrawn || 0))),
    consumed: Math.max(0, Math.floor(Number(savedSupplyBelt?.consumed || 0)))
  };
}

function normalizeStamina(savedStamina = {}) {
  return {
    current: Math.max(0, Math.min(STAMINA_MAX_SECONDS, Number(savedStamina?.current ?? STAMINA_MAX_SECONDS))),
    spentSeconds: Math.max(0, Math.floor(Number(savedStamina?.spentSeconds || 0))),
    recoveredSeconds: Math.max(0, Math.floor(Number(savedStamina?.recoveredSeconds || 0))),
    greenKills: Math.max(0, Math.floor(Number(savedStamina?.greenKills || 0)))
  };
}

function normalizeExpeditions(savedExpeditions = {}) {
  const activeRoute = expeditionRoutes.find(route => route.id === savedExpeditions?.activeId);
  return {
    activeId: activeRoute ? activeRoute.id : "",
    remaining: activeRoute ? Math.max(0, Math.min(activeRoute.duration, Math.floor(Number(savedExpeditions?.remaining || 0)))) : 0,
    completions: Object.fromEntries(
      expeditionRoutes.map(route => [route.id, Math.max(0, Math.floor(Number(savedExpeditions?.completions?.[route.id] || 0)))])
    ),
    totalRuns: Math.max(0, Math.floor(Number(savedExpeditions?.totalRuns || 0))),
    totalSeconds: Math.max(0, Math.floor(Number(savedExpeditions?.totalSeconds || 0))),
    spentGold: Math.max(0, Math.floor(Number(savedExpeditions?.spentGold || 0))),
    earnedGold: Math.max(0, Math.floor(Number(savedExpeditions?.earnedGold || 0)))
  };
}

function normalizeContracts(savedContracts) {
  const activeId = hunterContracts.some(contract => contract.id === savedContracts?.activeId) ? savedContracts.activeId : hunterContracts[0]?.id || "";
  return {
    activeId,
    progress: Object.fromEntries(
      hunterContracts.map(contract => [contract.id, Math.max(0, Math.min(contract.target, Number(savedContracts?.progress?.[contract.id] || 0)))])
    ),
    completions: Object.fromEntries(
      hunterContracts.map(contract => [contract.id, Math.max(0, Number(savedContracts?.completions?.[contract.id] || 0))])
    )
  };
}

function normalizeTraining(savedTraining) {
  const activeId = trainingDrills.some(drill => drill.id === savedTraining?.activeId) ? savedTraining.activeId : "";
  const staminaMax = TRAINING_STAMINA_MAX + 5 * 1800;
  return {
    activeId,
    progress: activeId ? Math.max(0, Number(savedTraining?.progress || 0)) : 0,
    stamina: Math.max(0, Math.min(staminaMax, Number(savedTraining?.stamina ?? TRAINING_STAMINA_MAX))),
    totalSeconds: Math.max(0, Math.floor(Number(savedTraining?.totalSeconds || 0))),
    drillsCompleted: Math.max(0, Math.floor(Number(savedTraining?.drillsCompleted || 0)))
  };
}

function normalizeTemple(savedTemple) {
  const blessings = Object.fromEntries(
    templeBlessings.map(blessing => [blessing.id, Boolean(savedTemple?.blessings?.[blessing.id])])
  );
  return {
    blessings,
    amuletCharges: Math.max(0, Math.min(8, Math.floor(Number(savedTemple?.amuletCharges || 0)))),
    offerings: Math.max(0, Math.floor(Number(savedTemple?.offerings || 0))),
    deathsProtected: Math.max(0, Math.floor(Number(savedTemple?.deathsProtected || 0)))
  };
}

function normalizePrayer(savedPrayer) {
  const activeId = prayers.some(prayer => prayer.id === savedPrayer?.activeId) ? savedPrayer.activeId : "";
  const prayer = prayers.find(entry => entry.id === activeId);
  return {
    activeId,
    remaining: activeId ? Math.max(0, Math.min((prayer?.duration || 600) * 3, Number(savedPrayer?.remaining || 0))) : 0
  };
}

function normalizeElites(savedElites) {
  return Object.fromEntries(eliteAffixes.map(affix => [affix.id, Math.max(0, Number(savedElites?.[affix.id] || 0))]));
}

function normalizeWorld(savedWorld) {
  const eventId = worldEvents.some(event => event.id === savedWorld?.eventId) ? savedWorld.eventId : worldEvents[0].id;
  const event = worldEvents.find(entry => entry.id === eventId) || worldEvents[0];
  return {
    eventId,
    remaining: Math.max(0, Math.min(event.duration, Number(savedWorld?.remaining || event.duration)))
  };
}

function normalizeBosses(savedBosses) {
  return Object.fromEntries(
    Object.keys(bosses).map(id => {
      const saved = savedBosses?.[id] || {};
      return [
        id,
        {
          kills: Math.max(0, Number(saved.kills || 0)),
          cooldown: Math.max(0, Number(saved.cooldown || 0))
        }
      ];
    })
  );
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
