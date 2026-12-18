// Recipe for kubejs:infinity_lava_cell (registered in startup_scripts/infinity_lava_cell.js).
// Same shape as ExtendedAE's water cell, but lava buckets and a 64k component (infinite lava = infinite fuel, so a bit pricier).
ServerEvents.recipes(event => {
  event.shaped('kubejs:infinity_lava_cell', ['CLC', 'LXL', 'III'], {
    C: 'ae2:quartz_glass',
    L: 'minecraft:lava_bucket',
    X: 'ae2:cell_component_64k',
    I: '#c:gems/diamond'
  }).id('kubejs:infinity_lava_cell')
})
