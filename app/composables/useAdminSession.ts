const ADMIN_TOKEN_KEY = 'pipeline_admin_token'

export function useAdminSession() {
  function getToken() {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY)
  }

  function setToken(token: string) {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, token)
  }

  function clearToken() {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY)
  }

  function isLoggedIn() {
    return !!getToken()
  }

  return { getToken, setToken, clearToken, isLoggedIn }
}
