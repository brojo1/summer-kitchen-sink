// Items disabled for this pack (no recipe = can't be obtained in survival).
// Expulsion Pylon (Pylons mod): kicks other players out of a chunk - not wanted on a friends' server.
// Magnum Torch (Excessive Utilities): same job as the Torchmaster Mega Torch, cheaper; Mega Torch is the pack's one spawn blocker.
// The Shooting Star: every recipe removed. The Stellar Remote is only obtainable as the reward of the final quest.
// Not implemented yet (the mods' own "Not Yet Implemented" tag/tooltip): every Excessive Utilities item in its
//   excessive_utilities:not_yet_implemented tag (incl. Lux Saber + Precision Shears) and Mystical Agriculture's Essence Staffs.
// Ars Nouveau Planarium: no texture, no use.
// Hidden from JEI in client_scripts/hidden_items.js.
ServerEvents.recipes(event => {
  event.remove({ output: 'pylons:expulsion_pylon' })
  event.remove({ output: 'excessive_utilities:magnum_torch' })
  event.remove({ mod: 'shooting_star_demo' })
  event.remove({ output: /^shooting_star_demo:/ })
  global.SSK_UNFINISHED.forEach(id => event.remove({ output: id }))
})
