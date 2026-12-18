// Quality-of-life crafts for vanilla items that are otherwise loot-only (2026-12-06).
// Checked against every jar: name tags (Create), horse armour (Occultism ritual), tridents (Apothic infusion),
// chainmail (MineColonies) and enchanted golden apples (Heart Canisters) already have recipes; only the saddle had none.
ServerEvents.recipes(event => {
  event.shaped('minecraft:saddle', [
    'LLL',
    'SIS'
  ], {
    L: 'minecraft:leather',
    S: 'minecraft:string',
    I: 'minecraft:iron_ingot'
  }).id('kubejs:saddle')
})
