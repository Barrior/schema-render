export function sleep(time = 1000) {
  return new Promise((resolve) => setTimeout(resolve, time))
}

export function createUid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}
