// Skip RimuLib's (The Shooting Star) shader warm-up screen ("[Space] to continue") so the game opens straight on the title screen.
// RimuLib has no config for it. Its effect shaders then compile the first time they're used (a short hitch at the first cast).
// Client only: the event class doesn't exist on a dedicated server.
if (Platform.isClientEnvironment()) {
  NativeEvents.onEvent('net.neoforged.neoforge.client.event.ScreenEvent$Opening', event => {
    const screen = event.newScreen
    if (screen != null && String(screen).indexOf('ShaderWarmupScreen') !== -1) {
      event.setCanceled(true) // stay on the title screen RimuLib was opened from
    }
  })
}
