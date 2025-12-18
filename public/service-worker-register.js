if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((reg) => {
        console.log("[SW] Service Worker registered:", reg)
      })
      .catch((err) => {
        console.log("[SW] Service Worker registration failed:", err)
      })
  })
}
