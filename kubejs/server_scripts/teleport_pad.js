// Allthemodium Teleport Pad: diamond pickaxe surrounded by 8 obsidian (user, 2026-12-18), instead of an ender pearl + 4 Allthemodium
// nuggets. Same recipe ID, so Allthemodium's own guide book and JEI show the new recipe. Any diamond pickaxe works (worn or enchanted).
ServerEvents.recipes(event => {
  event.remove({ id: 'allthemodium:teleport_pad' })
  event.shaped('allthemodium:teleport_pad', [
    'OOO',
    'OPO',
    'OOO'
  ], {
    O: 'minecraft:obsidian',
    P: 'minecraft:diamond_pickaxe'
  }).id('allthemodium:teleport_pad')
})
