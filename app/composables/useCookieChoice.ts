/** The cookie notice and the visitor's choice. The footer button reopens the notice. */
export function useCookieChoice() {
  const id = useAppConfig().yuda.analytics.measurementId
  const open = useState('cerez-bildirimi', () => false)
  const storage = () => window.localStorage

  function init() {
    const choice = readChoice(storage)
    if (choice === 'kabul') startAnalytics(window, id)
    else if (!choice && id) open.value = true
  }

  function choose(choice: CookieChoice) {
    saveChoice(storage, choice)
    open.value = false
    if (choice === 'kabul') startAnalytics(window, id)
    else stopAnalytics(window, id)
  }

  async function reopen() {
    open.value = true
    await nextTick()
    document.getElementById('cerez-bildirimi')?.focus()
  }

  return { open, init, choose, reopen }
}
