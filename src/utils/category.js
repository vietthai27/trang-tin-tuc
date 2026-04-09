export function normalizeCategoryPayload(payload) {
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

export function getCategoryId(category, index) {
  return category?.id ?? category?.categoryId ?? `category-${index}`
}

export function getCategoryName(category, fallback = 'Unnamed category') {
  if (typeof category?.name === 'string' && category.name.trim()) {
    return category.name.trim()
  }

  if (
    typeof category?.categoryName === 'string' &&
    category.categoryName.trim()
  ) {
    return category.categoryName.trim()
  }

  return fallback
}

export function normalizeSubCategoryPayload(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload?.data?.data)) {
    return payload.data.data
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

export function getSubCategoryResponseMeta(payload) {
  return {
    categoryName:
      typeof payload?.data?.categoryName === 'string'
        ? payload.data.categoryName
        : '',
  }
}

export function getSubCategoryId(subCategory, index) {
  return (
    subCategory?.id ??
    subCategory?.subCategoryId ??
    subCategory?.categoryId ??
    `sub-category-${index}`
  )
}

export function getSubCategoryName(
  subCategory,
  fallback = 'Unnamed sub category',
) {
  if (typeof subCategory?.name === 'string' && subCategory.name.trim()) {
    return subCategory.name.trim()
  }

  if (
    typeof subCategory?.subCategoryName === 'string' &&
    subCategory.subCategoryName.trim()
  ) {
    return subCategory.subCategoryName.trim()
  }

  return fallback
}
