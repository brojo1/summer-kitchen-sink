// Hide the status-effect boxes beside the inventory (user, 2026-12-16; HANDOFF section 23).
// The skill-tree keystones keep effects on players all the time, and Minecraft can't hide only some effects from this list
// (NeoForge's isVisibleInInventory ignores the "show icon" flag), so the whole list is turned off. Effects still show as icons
// in the top-right corner; the keystone effects are added with that icon hidden too (tools/gen_skills.py, quiet()).
// JEI keeps its own copy of the effect area and leaves a gap for it; its public switch for mods that hide the list turns that off.
// Client only: the event class doesn't exist on a dedicated server. Startup script: needs a game restart.
if (Platform.isClientEnvironment()) {
  let jeiFeatures = null
  try {
    jeiFeatures = Java.loadClass('mezz.jei.common.Internal').getJeiFeatures()
  } catch (err) {
    console.warn('[SSK] JEI not found, inventory effect gap stays: ' + err)
  }
  NativeEvents.onEvent('net.neoforged.neoforge.client.event.ScreenEvent$RenderInventoryMobEffects', event => {
    event.setCanceled(true)
    if (jeiFeatures) jeiFeatures.disableInventoryEffectRendererGuiHandler()   // cheap flag set; JEI reads it every frame
  })
}
