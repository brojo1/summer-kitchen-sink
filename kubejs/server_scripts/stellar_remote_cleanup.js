// Backup for startup_scripts/stellar_remote_single_use.js: if a player logged out before their spent remote was removed,
// clear it when they log back in.
PlayerEvents.loggedIn(event => {
  const DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
  const inv = event.player.getInventory()
  for (let i = 0; i < inv.getContainerSize(); i++) {
    const s = inv.getItem(i)
    if (s.isEmpty() || String(s.getId()) != 'shooting_star_demo:stellar_remote') continue
    const data = s.get(DataComponents.CUSTOM_DATA)
    if (data != null && data.copyTag().getBoolean('ssk_spent')) s.setCount(0)
  }
})
