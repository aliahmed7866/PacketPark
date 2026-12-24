(() => {
  'use strict'
  const el = id => document.getElementById(id)
  const button = el('installer'), guide = el('installGuide'), device = el('installDevice')
  const display = matchMedia('(display-mode: standalone)')
  const {ios, safari} = window.parkPlatform
  const isMacSafari = !ios && safari && /Mac/.test(navigator.userAgent)
  const platform = ios ? 'ios' : isMacSafari ? 'mac' : /Android/i.test(navigator.userAgent) ? 'android' : 'desktop'
  let pending, installed = false, prompting = false
  const running = () => installed || display.matches || !!navigator.standalone
  function sync() {
    button.hidden = running()
    if (button.hidden && guide.open) guide.close()
  }

  const symbols = {
    share: 'M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3',
    plus: 'M3 3h18v18H3zM12 7v10M7 12h10',
    check: 'M4 12l5 5L20 6',
    dots: 'M5 12h.1m6.9 0h.1m6.9 0h.1',
    dock: 'M3 4h18v13H3zM8 21h8m-4-4v4',
    app: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
  }
  const step = ([icon, text]) => '<li><span><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="'+(icon==='dots'?4:2)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[icon]+'"/></svg></span><div>'+text+'</div></li>'
  const separate = 'Study from the new icon after installing. Progress saved in Safari stays in Safari. The app saves its own progress on this device.'
  const pages = {
    ios: {
      title: 'Add to Home Screen',
      intro: ios && !safari ? 'For these steps, use a regular Safari tab. Finish joining in that browser before installing.' : '',
      steps: [
        ['share','In <b>Safari</b>, tap <b>Share</b> (the arrow leaving a square). If it’s hidden, open <b>More</b> or the page menu first.'],
        ['plus','Scroll down and tap <b>Add to Home Screen</b>.'],
        ['check','Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.']
      ],
      note: separate,
      help: ['Can’t find the option?', 'Scroll to the bottom of the Share menu, tap Edit Actions and add the Home Screen action. If you’re in a messaging app, open the original link in Safari instead.'],
      more: ['Will my pass carry over?', 'On iOS or iPadOS 17.2 or later, install from Safari while signed in so your pass can carry over. If you see the PIN screen, use your existing PIN. If you see the invitation screen, tap Link this device. Get a code from your avatar → Settings → Devices in the browser where you joined.']
    },
    mac: {
      title: 'Add to Dock',
      steps: [
        ['share','In <b>Safari</b> on macOS Sonoma or later, click <b>Share</b> in the toolbar.'],
        ['dock','Choose <b>Add to Dock</b>. You can also find it in the File menu.'],
        ['check','Keep the name <b>Packet Park</b> and click <b>Add</b>.']
      ],
      note: separate
    },
    android: {
      title: 'Install on Android',
      steps: [
        ['dots','In a regular <b>Chrome</b> tab, tap the three dots at the top right.'],
        ['plus','Choose <b>Install and create shortcut</b> or <b>Add to Home screen</b>.'],
        ['check','Tap <b>Install</b>, then open Packet Park from your apps.']
      ],
      note: 'Progress is saved in this browser on this device.',
      help: ['Only see a shortcut?', 'Open the site in a regular Chrome tab outside your messaging app. If it’s already installed, check your app drawer.']
    },
    desktop: {
      title: 'Install on computer',
      steps: [
        ['app','Open Packet Park in <b>Chrome</b> or <b>Edge</b>.'],
        ['plus','Select the install icon in the address bar or choose the install option in the browser menu.'],
        ['check','Confirm <b>Install</b> and launch Packet Park from your apps.']
      ],
      note: 'Progress is saved in this browser on this device.'
    }
  }
  function render() {
    const page = pages[device.value] || pages[platform]
    const extra = [page.help, page.more].filter(Boolean).map(([title, body]) =>
      '<details><summary>'+title+'</summary><p>'+body+'</p></details>').join('')
    el('installTitle').textContent = page.title
    el('installSteps').innerHTML = (page.intro?'<p>'+page.intro+'</p>':'')+
      '<ol>'+page.steps.map(step).join('')+'</ol><p class="installNote">'+page.note+'</p>'+extra
    guide.scrollTop = 0
  }
  function show() {
    if (running() || guide.open) return
    device.value = platform
    render()
    guide.showModal()
    guide.scrollTop = 0
  }
  device.addEventListener('change',render)
  el('installClose').addEventListener('click',()=>guide.close())
  guide.addEventListener('close',()=>{ if (!button.hidden) button.focus({preventScroll:true}) })
  sync()
  if (display.addEventListener) display.addEventListener('change',sync)
  else display.addListener?.(sync)
  window.addEventListener('pageshow',sync)
  window.addEventListener('beforeinstallprompt', event => {
    if (ios || isMacSafari) return
    event.preventDefault()
    pending = event
    sync()
  })
  window.addEventListener('appinstalled', () => {
    pending = null
    installed = true
    sync()
  })
  button.addEventListener('click', async () => {
    if (running() || prompting) return
    if (!pending) return show()
    const request = pending
    pending = null
    prompting = true
    try {
      await request.prompt()
      if ((await request.userChoice).outcome === 'accepted') {
        installed = true
        sync()
      }
    } catch {
      show()
    } finally {
      prompting = false
    }
  })
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{})
})()
