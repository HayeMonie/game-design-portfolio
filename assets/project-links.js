// Attach only the source links of the case the visitor asked to read.
document.currentScript.mount = project => {
  const links = [
    "https://github.com/HayeMonie/didactic-computing-machine",
    "https://github.com/HayeMonie/AI-2.5D-Game-Test",
    "https://github.com/HayeMonie/Crunch",
    "https://github.com/HayeMonie/Crunch/blob/c21b75b3ef84b0f176f68020291a533bf96a6906/Source/Crunch/Private/Inventory/InventoryComponent.cpp#L425-L449",
    "https://github.com/HayeMonie/Warrior_UE5_GAS",
    "https://github.com/HayeMonie/Warrior_UE5_GAS/blob/ce9e05643849a5bda65efb3327343b9c99da294e/Private/AbilitySystem/WarriorAbilitySystemComponent.cpp#L25-L51"
];
  for (const a of project?.querySelectorAll('[data-repo]') || []) {
    a.href = links[Number(a.dataset.repo)];
    a.hidden = false;
  }
  return 'https://hayemonie.github.io/game-design-portfolio/index.html';
};
