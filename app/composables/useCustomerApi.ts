export type CustomerStatus = 'new' | 'contacted' | 'qualified' | 'negotiating' | 'won' | 'lost'

type CustomerStatusColor = 'neutral' | 'info' | 'primary' | 'warning' | 'success' | 'error'

export const CUSTOMER_STATUS_OPTIONS: { value: CustomerStatus; label: string; color: CustomerStatusColor }[] = [
  { value: 'new', label: 'ลูกค้าใหม่', color: 'neutral' },
  { value: 'contacted', label: 'ติดต่อแล้ว', color: 'info' },
  { value: 'qualified', label: 'มีแนวโน้ม', color: 'primary' },
  { value: 'negotiating', label: 'กำลังเจรจา', color: 'warning' },
  { value: 'won', label: 'ปิดการขาย', color: 'success' },
  { value: 'lost', label: 'ไม่สำเร็จ', color: 'error' }
]

export interface Customer {
  id: number
  name: string
  phone: string
  status: CustomerStatus
}

interface ApiEnvelope<T> {
  message: string
  data: T
}

export function useCustomerApi() {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase
  const { getToken } = useAdminSession()

  function listCustomers() {
    return $fetch<ApiEnvelope<Customer[]>>('/customer/list', {
      baseURL,
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` }
    }).then((res) => res.data)
  }

  function createCustomer(payload: { name: string; phone: string }) {
    return $fetch<ApiEnvelope<Customer>>('/customer/create', {
      baseURL,
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` },
      body: payload
    }).then((res) => res.data)
  }

  function updateCustomer(payload: { id: number; name: string; phone: string; status: CustomerStatus }) {
    return $fetch<ApiEnvelope<Customer>>('/customer/update', {
      baseURL,
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` },
      body: payload
    }).then((res) => res.data)
  }

  function deleteCustomer(id: number) {
    return $fetch<ApiEnvelope<{ message: string }>>('/customer/delete', {
      baseURL,
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` },
      body: { id }
    }).then((res) => res.data)
  }

  return { listCustomers, createCustomer, updateCustomer, deleteCustomer }
}
