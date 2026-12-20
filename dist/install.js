(() => {
  const button = document.getElementById('installer')
  const guide = document.getElementById('installGuide')
  const status = document.getElementById('offlineState')
  const standalone = matchMedia('(display-mode: standalone)')
  let pending, installed = false
  function sync() {
    button.hidden = installed || standalone.matches || !!navigator.standalone
  }
  sync()
  standalone.addEventListener?.('change', sync)
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault()
    pending = event
    sync()
  })
  window.addEventListener('appinstalled', () => {
    pending = null
    installed = true
    sync()
    if (guide.open) guide.close()
  })
  button.addEventListener('click', async () => {
    if (!pending) return guide.showModal()
    const request = pending
    pending = null
    try {
      await request.prompt()
      if ((await request.userChoice).outcome === 'accepted') button.hidden = true
    } catch {
      guide.showModal()
    }
  })
  const unavailable = () => {status.textContent = 'Offline access unavailable. Stay online and reload to try again.'}
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js', {updateViaCache:'none'}).then(reg => {
      reg.installing?.addEventListener('statechange', e => {
        if (e.target.state === 'redundant' && !reg.active) unavailable()
      })
      return navigator.serviceWorker.ready
    }).then(() => {status.textContent = 'Lessons and simulations are ready offline.'}).catch(unavailable)
  } else unavailable()
})()
