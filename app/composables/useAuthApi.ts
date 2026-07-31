export interface RegisterPayload {
  name: string
  email: string
  password: string
}

export interface AuthUser {
  id: number
  name: string
  email: string
  createdAt: string
  updatedAt: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResult {
  access_token: string
}

interface ApiEnvelope<T> {
  message: string
  data: T
}

export function useAuthApi() {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  function register(payload: RegisterPayload) {
    return $fetch<ApiEnvelope<AuthUser>>('/auth/register', {
      baseURL,
      method: 'POST',
      body: payload
    }).then((res) => res.data)
  }

  function login(payload: LoginPayload) {
    return $fetch<ApiEnvelope<LoginResult>>('/auth/login', {
      baseURL,
      method: 'POST',
      body: payload
    }).then((res) => res.data)
  }

  function remove(email: string) {
    return $fetch<ApiEnvelope<{ message: string }>>('/auth/remove', {
      baseURL,
      method: 'POST',
      body: { email }
    }).then((res) => res.data)
  }

  return { register, login, remove }
}
