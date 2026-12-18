// ME Infinity Lava Cell: ExtendedAE only ships water + cobblestone infinity cells; this adds a lava one with its
// built-in KubeJS builder (extendedae:custom_infinity_cell). Recipe in server_scripts/infinity_lava_cell.js.
// Name: item.kubejs.infinity_lava_cell in kubejs/assets/ssk/lang/*.json (English + Spanish).
// Texture: kubejs/assets/kubejs/textures/item/infinity_cell_lava.png (the water cell recoloured orange).
StartupEvents.registry('item', event => {
  event.create('infinity_lava_cell', 'extendedae:custom_infinity_cell')
    .fluidType('minecraft:lava')
    .cellModel('extendedae:block/drive/infinity_water_cell')
    .texture('layer0', 'kubejs:item/infinity_cell_lava')
    .texture('layer1', 'ae2:item/storage_cell_led')
})
