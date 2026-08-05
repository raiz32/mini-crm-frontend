export interface RegisterPayload {
  name: string
  email: string
  password: string
  setupPassword: string
}

export interface CreateStaffPayload {
  name: string
  email: string
  password: string
}

export interface AuthUser {
  id: number
  name: string
  email: string
  role: 'ADMIN' | 'STAFF'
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
  const { getToken } = useAdminSession()

  function register(payload: RegisterPayload) {
    return $fetch<ApiEnvelope<AuthUser>>('/auth/register', {
      baseURL,
      method: 'POST',
      body: payload
    }).then((res) => res.data)
  }

  function createStaff(payload: CreateStaffPayload) {
    return $fetch('/auth/create-staff', {
      baseURL,
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` },
      body: payload
    })
  }

  function listStaff() {
    return $fetch<ApiEnvelope<AuthUser[]>>('/auth/staff', {
      baseURL,
      method: 'GET',
      headers: { Authorization: `Bearer ${getToken()}` }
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
      headers: { Authorization: `Bearer ${getToken()}` },
      body: { email }
    }).then((res) => res.data)
  }

  return { register, login, remove, createStaff, listStaff }
}
