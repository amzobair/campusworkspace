// Only institutional emails ending in ac.bd are allowed,
// e.g. student@ac.bd or student@iiuc.ac.bd
const INSTITUTIONAL_EMAIL = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i

export function isInstitutionalEmail(email) {
  return INSTITUTIONAL_EMAIL.test((email || '').trim())
}

// A user may enter the private workspace only if all checks pass.
export function canEnterWorkspace(user) {
  return Boolean(user && user.emailVerified && isInstitutionalEmail(user.email))
}

// Turn a Firebase error code into a friendly message in the current language.
// `t` is the translate function from useLanguage().
export function friendlyAuthError(error, t) {
  const key = `errors.${error?.code}`
  const text = t(key)
  if (text !== key) return text
  // Unknown error: log it and show the real Firebase code so it can be fixed.
  if (error) console.error('Firebase error:', error)
  return error?.code ? `${t('errors.generic')} (${error.code})` : t('errors.generic')
}
