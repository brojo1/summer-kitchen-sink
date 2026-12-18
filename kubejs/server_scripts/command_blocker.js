// Blocks non-essential commands for non-op players (user's request, 2026-12-06; list in the "Summer Kitchen Sink - Commands" Sheet,
// HANDOFF section 18). Ops (permission 2+), the server console, command blocks and our own scripts (runCommandSilent) are not affected.
;(function () {
  // whole command blocked (aliases listed too: an alias is parsed under its own name)
  const BLOCK_ALL = [
    'almostunified', 'ars-chunks', 'ars-dropless', 'cca_api', 'config', 'craftingtweaks', 'fdlib',
    'iska_lib_debug', 'iska_lib_marker', 'iska_lib_team', 'kubejs', 'kjs', 'ln', 'logisticsnetworks',
    'neoforge', 'occultism', 'placebo', 'ponder', 'posdebug', 'structurize', 'supplementaries', 'supp',
    'twilightforest', 'tf', 'tffeature', 'sgear', 'sgear_mats', 'sgear_parts', 'sgear_traits'
  ]
  // only these subcommands blocked
  const BLOCK_SUB = {
    advancedperipherals: ['getHashItem', 'forceload'],
    carryon: ['debug'],
    foodlist: ['clear'],
    create: ['debuginfo', 'highlight', 'util', 'u'],
    c: ['debuginfo', 'highlight', 'util', 'u'],
    catnip: ['util', 'u']
  }
  // only these subcommands allowed, everything else blocked
  const ALLOW_SUB = {
    moonlight: ['roll'],
    mnl: ['roll']
  }

  function blocked(words) {
    const root = words[0], sub = words[1]
    if (BLOCK_ALL.indexOf(root) >= 0) return true
    if (BLOCK_SUB[root] && sub && BLOCK_SUB[root].indexOf(sub) >= 0) return true
    if (ALLOW_SUB[root] && ALLOW_SUB[root].indexOf(sub) < 0) return true
    return false
  }

  ServerEvents.command(event => {
    const source = event.parseResults.getContext().getSource()
    const player = source.getPlayer()
    if (!player || source.hasPermission(2)) return
    const words = String(event.parseResults.getReader().getString()).trim().replace(/^\//, '').split(/\s+/)
    if (!blocked(words)) return
    player.tell(Text.red(Text.translatableWithFallback('ssk.command.disabled', 'That command is disabled on this server.')))  // lang: kubejs/assets/ssk/lang
    event.cancel()
  })
})()
