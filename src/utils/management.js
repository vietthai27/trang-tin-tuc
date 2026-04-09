export function normalizeManagementPayload(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload?.data)) {
    return payload.data
  }

  if (Array.isArray(payload?.data?.content)) {
    return payload.data.content
  }

  if (Array.isArray(payload?.content)) {
    return payload.content
  }

  return []
}

export function getManagementId(item, index) {
  return item?.id ?? `management-${index}`
}

export function getManagementName(item, fallback = 'Management') {
  if (typeof item?.name === 'string' && item.name.trim()) {
    return item.name.trim()
  }

  return fallback
}

export function getManagementPath(item) {
  if (typeof item?.path === 'string' && item.path.trim()) {
    return item.path.trim()
  }

  return ''
}
