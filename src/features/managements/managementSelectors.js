export const selectManagements = (state) => state.managements.items

export const selectManagementsStatus = (state) => state.managements.status

export const selectManagementsError = (state) => state.managements.error

export const selectManagementByPath = (state, managementPath) =>
  state.managements.items.find(
    (item) => item?.path === managementPath,
  ) || null
