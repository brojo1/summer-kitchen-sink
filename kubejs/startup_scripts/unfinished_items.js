// Items that do nothing yet (their mods tag/tooltip them "Not Yet Implemented") + the Ars Nouveau Planarium (no texture, no use).
// Used by server_scripts/disabled_items.js (recipes removed) and client_scripts/hidden_items.js (hidden from JEI).
global.SSK_UNFINISHED = [
  // Excessive Utilities: data/excessive_utilities/tags/item/not_yet_implemented.json (v1.12.0)
  'terraformer', 'climograph_base_unit', 'antenna', 'cooler', 'dehostilifier', 'dehumidifier', 'heater', 'humidifier',
  'magic_absorption', 'magic_infuser', 'trading_post', 'indexer', 'transfer_filter', 'transfer_pipe_filter',
  'ender_thermic_pump', 'player_chest', 'precision_shears', 'sonar_goggles', 'lux_saber', 'indexer_remote'
].map(id => 'excessive_utilities:' + id).concat(
  // Mystical Agriculture: Essence Staffs show Cucumber's "Not Yet Implemented" tooltip
  ['inferium', 'prudentium', 'tertium', 'imperium', 'supremium', 'awakened_supremium'].map(t => `mysticalagriculture:${t}_staff`),
  ['ars_nouveau:planarium']
)
