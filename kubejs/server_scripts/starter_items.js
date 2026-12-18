// First join: every new player gets 16 steak in the 9th hotbar slot, once. (Mod starter books are turned off in their configs.)
PlayerEvents.loggedIn(event => {
  const player = event.player
  if (player.persistentData.getBoolean('ssk_starter_given')) return
  player.persistentData.putBoolean('ssk_starter_given', true)
  const steak = Item.of('minecraft:cooked_beef', 16)
  if (player.inventory.getItem(8).isEmpty()) {
    player.inventory.setItem(8, steak) // slot 8 = 9th hotbar slot
  } else {
    player.give(steak) // slot taken (shouldn't happen on a first join): just add it anywhere
  }
})
