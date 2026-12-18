// Mega Torch (Torchmaster) blocks hostile spawns in a big radius, so make it a Nether-trip
// mid-game craft instead of a day-one one.
// ponytail: placeholder balance - tweak with the rest of the custom recipes during the quest rework.
ServerEvents.recipes(event => {
  event.remove({ output: 'torchmaster:megatorch' })
  event.shaped('torchmaster:megatorch', [
    'BTB',
    'DGD',
    'OLO'
  ], {
    B: 'minecraft:blaze_rod',
    T: 'minecraft:soul_torch',
    D: 'minecraft:diamond_block',
    G: 'minecraft:ghast_tear',
    O: 'minecraft:crying_obsidian',
    L: '#minecraft:logs'
  }).id('kubejs:megatorch')
})
