// The Stellar Remote (The Shooting Star) can be used ONCE.
// RimuLib runs every "gate" registered on a skill set before each cast, on the server. Ours lets the first cast through,
// marks that remote as spent (custom data "ssk_spent") and removes it 60 s later, after the attack has played out.
// Any further cast with a spent remote is blocked. Spent remotes are also cleared on login (server_scripts/stellar_remote_cleanup.js).
;(function () {
  const SkillApi = Java.loadClass('cyou.rimuru.rimulib.mc1211.api.SkillApi')
  const DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
  const CustomData = Java.loadClass('net.minecraft.world.item.component.CustomData')
  const CompoundTag = Java.loadClass('net.minecraft.nbt.CompoundTag')
  const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  const Component = Java.loadClass('net.minecraft.network.chat.Component')
  const REMOTE = 'shooting_star_demo:stellar_remote'

  const isRemote = stack => !stack.isEmpty() && String(BuiltInRegistries.ITEM.getKey(stack.getItem())) == REMOTE
  const isSpent = stack => {
    const data = stack.get(DataComponents.CUSTOM_DATA)
    return data != null && data.copyTag().getBoolean('ssk_spent')
  }
  const spend = stack => {
    const tag = new CompoundTag()
    tag.putBoolean('ssk_spent', true)
    stack.set(DataComponents.CUSTOM_DATA, CustomData.of(tag))
  }
  // the remote doing the casting: hands first, then the rest of the inventory
  const freshRemote = player => {
    const hands = [player.getMainHandItem(), player.getOffhandItem()]
    for (const s of hands) if (isRemote(s) && !isSpent(s)) return s
    const inv = player.getInventory()
    for (let i = 0; i < inv.getContainerSize(); i++) {
      const s = inv.getItem(i)
      if (isRemote(s) && !isSpent(s)) return s
    }
    return null
  }
  const removeSpent = player => {
    const inv = player.getInventory()
    for (let i = 0; i < inv.getContainerSize(); i++) {
      const s = inv.getItem(i)
      if (isRemote(s) && isSpent(s)) s.setCount(0)
    }
  }

  SkillApi.whenRegistered('shooting_star_demo', set => {
    SkillApi.gate(set, (player, skill, tuning) => {
      const remote = freshRemote(player)
      if (remote == null) {
        player.displayClientMessage(Component.translatableWithFallback('ssk.remote.already_used', '§cThe Stellar Remote has already been used.'), true)
        removeSpent(player)
        return null // block the cast
      }
      spend(remote)
      player.displayClientMessage(Component.translatableWithFallback('ssk.remote.used', '§6The Stellar Remote has been used. It will crumble soon.'), true)
      player.getServer().scheduleInTicks(1200, () => removeSpent(player))
      return tuning // let this one cast through
    })
    console.info('[SSK] Stellar Remote single-use gate registered on ' + set.id)
  })
})()
