const KEY = 'appliedJobs'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function save(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {}
}

export function getApplied() {
  return load()
}

export function isApplied(id) {
  return load().some(j => String(j.id) === String(id))
}

export function applyJob(job) {
  const list = load()
  if (!list.some(j => String(j.id) === String(job.id))) {
    list.push(job)
    save(list)
  }
  return list
}

export function removeJob(id) {
  const list = load().filter(j => String(j.id) !== String(id))
  save(list)
  return list
}

export function clearApplied() {
  save([])
}
