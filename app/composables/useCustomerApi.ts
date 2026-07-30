export interface Customer {
  id: number
  name: string
  phone: string
}

interface ApiEnvelope<T> {
  message: string
  data: T
}

export function useCustomerApi() {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  function listCustomers() {
    return $fetch<ApiEnvelope<Customer[]>>('/customer/list', {
      baseURL,
      method: 'POST'
    }).then((res) => res.data)
  }

  function createCustomer(payload: { name: string; phone: string }) {
    return $fetch<ApiEnvelope<Customer>>('/customer/create', {
      baseURL,
      method: 'POST',
      body: payload
    }).then((res) => res.data)
  }

  function updateCustomer(payload: { id: number; name: string; phone: string }) {
    return $fetch<ApiEnvelope<Customer>>('/customer/update', {
      baseURL,
      method: 'POST',
      body: payload
    }).then((res) => res.data)
  }

  function deleteCustomer(id: number) {
    return $fetch<ApiEnvelope<{ message: string }>>('/customer/delete', {
      baseURL,
      method: 'POST',
      body: { id }
    }).then((res) => res.data)
  }

  return { listCustomers, createCustomer, updateCustomer, deleteCustomer }
}
