/** The cookie settings box, opened from the footer. */
export function useCookieChoice() {
  const id = useAppConfig().yuda.analytics.measurementId
  const open = useState('cerez-tercihleri', () => false)

  async function show() {
    open.value = true
    await nextTick()
    document.getElementById('cerez-tercihleri')?.focus()
  }

  function choose(on: boolean) {
    setMeasurement(window, id, on)
    open.value = false
  }

  return { open, show, choose }
}
