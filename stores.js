// Glossa is an app on iPhone, iPad and Android. On those devices the site's sign-in and start
// buttons open the app's store page instead of the web app; computers keep the web app.
;(() => {
  const appStore = 'https://apps.apple.com/app/id6851159744'
  const googlePlay = 'https://play.google.com/store/apps/details?id=study.glossa.app'
  // iPadOS Safari presents itself as a Mac, so a touch screen on "MacIntel" means an iPad.
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const android = /Android/i.test(navigator.userAgent)
  const store = apple ? appStore : android ? googlePlay : null
  if (store === null) {
    return
  }
  document.querySelectorAll('a.sign-in, a.button[href^="https://app.glossa.study"]').forEach((link) => {
    link.href = store
  })
})()
