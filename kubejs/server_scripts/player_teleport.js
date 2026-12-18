// Player-to-player teleport for XP (user, 2026-12-07; HANDOFF section 21).
//   /tpa <player>   ask to teleport to <player>      /tpaccept   accept the latest request      /tpdeny   refuse it
// Cost (paid by the one who travels, charged when the request is accepted): 1 level per 500 blocks, at least 1, at most 10;
// another dimension = flat 10 levels. Requests expire after 60 s. No cooldown. Works for every player (permission 0).
// Rhino notes (learned with skills_perks.js): only `var` inside handlers/loops; KubeJS hides some vanilla methods, so the
// XP level is read through a few fallbacks.
;(function () {
  var BLOCKS_PER_LEVEL = 500
  var MIN_LEVELS = 1
  var MAX_LEVELS = 10
  var EXPIRE_MS = 60000
  var pending = {}   // target name -> { from: requester name, at: Date.now() }

  function attempt(f) { try { return f() } catch (err) { return null } }
  function levelOf(p) {
    var v = attempt(function () { return p.experienceLevel })
    if (v == null) v = attempt(function () { return p.xpLevel })
    if (v == null) v = attempt(function () { return p.getXpLevel() })
    return v == null ? 0 : Number(v)
  }
  function findPlayer(server, name) {
    var list = server.players
    for (var i = 0; i < list.size(); i++) {
      var pl = list.get(i)
      if (String(pl.username) == name) return pl
    }
    return null
  }
  function cost(from, to) {
    if (String(from.level.dimension) != String(to.level.dimension)) return MAX_LEVELS
    var dx = from.x - to.x, dy = from.y - to.y, dz = from.z - to.z
    var lv = Math.ceil(Math.sqrt(dx * dx + dy * dy + dz * dz) / BLOCKS_PER_LEVEL)
    return Math.max(MIN_LEVELS, Math.min(MAX_LEVELS, lv))
  }
  // Text lives in kubejs/assets/ssk/lang/*.json (en_us + Spanish); the English here is only the fallback.
  function tr(key, en, a, b, c) {
    var k = 'ssk.tpa.' + key
    if (c !== undefined) return Text.translatableWithFallback(k, en, a, b, c)
    if (b !== undefined) return Text.translatableWithFallback(k, en, a, b)
    if (a !== undefined) return Text.translatableWithFallback(k, en, a)
    return Text.translatableWithFallback(k, en)
  }
  function levels(n) { return n == 1 ? tr('level', '%s level', String(n)) : tr('levels', '%s levels', String(n)) }
  function button(label, cmd, red) {
    var t = red ? Text.red(label) : Text.green(label)
    var clickable = attempt(function () { return t.clickRunCommand(cmd) })
    return clickable || Text.gray(' (' + cmd + ')')
  }

  ServerEvents.commandRegistry(function (event) {
    var Commands = event.commands, Arguments = event.arguments

    event.register(Commands.literal('tpa')
      .then(Commands.argument('target', Arguments.PLAYER.create(event)).executes(function (ctx) {
        var me = ctx.source.player
        if (!me) return 0
        var target = Arguments.PLAYER.getResult(ctx, 'target')
        if (String(target.username) == String(me.username)) { me.tell(Text.red(tr('self', 'You can\'t teleport to yourself.'))); return 0 }
        var price = cost(me, target)
        if (levelOf(me) < price) {
          me.tell(Text.red(tr('cant_afford', 'Teleporting to %s costs %s; you have %s.', String(target.username), levels(price), String(levelOf(me)))))
          return 0
        }
        pending[String(target.username)] = { from: String(me.username), at: Date.now() }
        me.tell(Text.yellow(tr('sent', 'Teleport request sent to %s (costs you %s if accepted, expires in 60 s).', String(target.username), levels(price))))
        target.tell(Text.yellow(tr('incoming', '%s wants to teleport to you. ', String(me.username))).append(button(tr('accept', '[Accept]'), '/tpaccept'))
          .append(Text.of(' ')).append(button(tr('deny', '[Deny]'), '/tpdeny', true)))
        return 1
      })))

    event.register(Commands.literal('tpaccept').executes(function (ctx) {
      var me = ctx.source.player
      if (!me) return 0
      var req = pending[String(me.username)]
      delete pending[String(me.username)]
      if (!req || Date.now() - req.at > EXPIRE_MS) { me.tell(Text.red(tr('none_accept', 'No teleport request to accept (they expire after 60 s).'))); return 0 }
      var from = findPlayer(ctx.source.server, req.from)
      if (!from) { me.tell(Text.red(tr('offline', '%s is no longer online.', req.from))); return 0 }
      var price = cost(from, me)
      if (levelOf(from) < price) {
        from.tell(Text.red(tr('failed', 'Teleport to %s failed: it now costs %s and you have %s.', String(me.username), levels(price), String(levelOf(from)))))
        me.tell(Text.red(tr('poor', '%s no longer has enough levels to teleport.', req.from)))
        return 0
      }
      ctx.source.server.runCommandSilent('xp add ' + req.from + ' -' + price + ' levels')
      ctx.source.server.runCommandSilent('tp ' + req.from + ' ' + me.username)   // vanilla /tp to a player also crosses dimensions
      from.tell(Text.green(tr('done', 'Teleported to %s for %s.', String(me.username), levels(price))))
      me.tell(Text.green(tr('arrived', '%s teleported to you.', req.from)))
      return 1
    }))

    event.register(Commands.literal('tpdeny').executes(function (ctx) {
      var me = ctx.source.player
      if (!me) return 0
      var req = pending[String(me.username)]
      delete pending[String(me.username)]
      if (!req) { me.tell(Text.red(tr('none_deny', 'No teleport request to deny.'))); return 0 }
      var from = findPlayer(ctx.source.server, req.from)
      if (from) from.tell(Text.red(tr('denied_you', '%s denied your teleport request.', String(me.username))))
      me.tell(Text.yellow(tr('denied', 'Teleport request from %s denied.', req.from)))
      return 1
    }))
  })
})()
