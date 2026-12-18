// Hide disabled items from JEI (their recipes are removed in server_scripts/disabled_items.js).
RecipeViewerEvents.removeEntries('item', event => {
  event.remove('pylons:expulsion_pylon')
  event.remove('excessive_utilities:magnum_torch')
  global.SSK_UNFINISHED.forEach(id => event.remove(id))
  // The Shooting Star: the remote is a quest reward only, so none of its items show in JEI
  // (1.6.0: gravitia_space_block and shield_plate are blocks without an item, so they're not listed; one missing ID used to throw and
  // stop the whole list, so each one is tried on its own)
  ;['gungnir_hull', 'gungnir_seam', 'lattice_edge', 'shield_module', 'shield_module_cracked', 'shield_module_fractured',
    'star_core', 'star_trace', 'stellar_core', 'stellar_remote']
    .forEach(id => { try { event.remove('shooting_star_demo:' + id) } catch (e) { console.warn('[SSK] cannot hide ' + id + ': ' + e) } })
})
