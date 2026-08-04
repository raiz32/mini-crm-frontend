<template>
  <div class="min-h-screen">
    <!-- Gate -->
    <div v-if="!unlocked" class="min-h-screen flex items-center justify-center">
      <form class="w-80 border border-line bg-surface p-8" @submit.prevent="handleLogin">
        <p class="font-mono text-[13px] uppercase tracking-[0.08em] text-ink-soft mb-3">Admin access</p>
        <h1 class="text-2xl mb-6">เข้าสู่ระบบ</h1>
        <input
          v-model.trim="loginForm.email"
          type="email"
          placeholder="อีเมล"
          autofocus
          required
          class="w-full px-3.5 py-3 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] mb-4 focus:outline-none focus:border-accent"
        />
        <input
          v-model="loginForm.password"
          type="password"
          placeholder="รหัสผ่าน"
          required
          class="w-full px-3.5 py-3 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] mb-4 focus:outline-none focus:border-accent"
        />
        <p v-if="gateError" class="text-accent text-sm -mt-2 mb-4">{{ gateError }}</p>
        <button
          type="submit"
          :disabled="loggingIn"
          class="block w-full text-center bg-accent text-accent-ink no-underline font-semibold text-[15px] px-[22px] py-3 border-none rounded-[2px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >{{ loggingIn ? 'กำลังเข้าสู่ระบบ…' : 'เข้าสู่ระบบ' }}</button>
        <NuxtLink to="/admin-register" class="block text-xs text-ink-soft mt-4 text-center underline hover:text-ink">
          ยังไม่มีบัญชี? สร้างผู้ใช้ Admin
        </NuxtLink>
      </form>
    </div>

    <!-- Dashboard -->
    <template v-else>
      <header class="border-b border-line">
        <div class="max-w-[1160px] mx-auto px-8 h-[68px] flex items-center justify-between">
          <span class="font-mono text-[15px] font-semibold">PIPELINE<span class="text-accent">.</span> / ADMIN</span>
          <div class="flex gap-5">
            <NuxtLink
              to="/admin-register"
              class="font-mono text-[13px] text-ink-soft underline hover:text-ink"
            >+ เพิ่มผู้ใช้ Admin</NuxtLink>
            <NuxtLink
              to="/admin-create-staff"
              class="font-mono text-[13px] text-ink-soft underline hover:text-ink"
            >+ เพิ่ม Staff</NuxtLink>
            <button
              class="bg-transparent border-none p-0 font-mono text-[13px] text-ink-soft cursor-pointer underline hover:text-ink"
              @click="fetchCustomers"
            >Refresh</button>
            <button
              class="bg-transparent border-none p-0 font-mono text-[13px] text-ink-soft cursor-pointer underline hover:text-ink"
              @click="handleLogout"
            >Logout</button>
            <button
              class="bg-transparent border-none p-0 font-mono text-[13px] text-ink-soft cursor-pointer underline hover:text-accent"
              @click="handleDeleteAccount"
            >ลบบัญชีของฉัน</button>
          </div>
        </div>
      </header>

      <main class="max-w-[1160px] mx-auto px-8 pt-12 pb-20">
        <div class="flex items-center justify-between border-b border-line pb-6 mb-6">
          <div>
            <dt class="font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-1.5">Total leads</dt>
            <dd class="font-mono text-[32px] font-semibold m-0">{{ customers.length }}</dd>
          </div>
          <button
            class="inline-block bg-accent text-accent-ink no-underline font-semibold text-[15px] px-[22px] py-3 border-none rounded-[2px] cursor-pointer"
            @click="showCreateForm = !showCreateForm"
          >
            {{ showCreateForm ? 'ปิดฟอร์ม' : '+ เพิ่มลูกค้า' }}
          </button>
        </div>

        <form v-if="showCreateForm" class="flex gap-4 items-end border border-line bg-surface p-5 mb-6" @submit.prevent="handleCreate">
          <label class="flex-1">
            <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">ชื่อ</span>
            <input
              v-model.trim="createForm.name"
              type="text"
              required
              class="w-full px-3 py-2.5 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] focus:outline-none focus:border-accent"
            />
          </label>
          <label class="flex-1">
            <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">เบอร์โทร</span>
            <input
              :value="createForm.phone"
              type="tel"
              inputmode="numeric"
              maxlength="10"
              required
              class="w-full px-3 py-2.5 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] focus:outline-none focus:border-accent"
              @input="createForm.phone = sanitizePhone(($event.target as HTMLInputElement).value)"
            />
          </label>
          <button
            type="submit"
            :disabled="creating"
            class="inline-block bg-accent text-accent-ink no-underline font-semibold text-[15px] px-[22px] py-3 border-none rounded-[2px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ creating ? 'กำลังบันทึก…' : 'บันทึก' }}
          </button>
        </form>

        <UTable class="ledger-table border-t border-line" :data="customers" :columns="columns" :loading="loading" empty="ยังไม่มีข้อมูลลูกค้า">
          <template #loading>กำลังโหลดข้อมูล…</template>

          <template #id-cell="{ row }">
            <span class="font-mono text-ink-soft">{{ row.original.id }}</span>
          </template>

          <template #name-cell="{ row }">
            <input
              v-if="editingId === row.original.id"
              v-model.trim="editForm.name"
              type="text"
              class="w-full px-2.5 py-2 border border-line rounded-[2px] text-sm bg-paper font-[inherit]"
            />
            <span v-else class="text-ink font-semibold">{{ row.original.name }}</span>
          </template>

          <template #phone-cell="{ row }">
            <input
              v-if="editingId === row.original.id"
              :value="editForm.phone"
              type="tel"
              inputmode="numeric"
              maxlength="10"
              class="w-full px-2.5 py-2 border border-line rounded-[2px] text-sm bg-paper font-[inherit]"
              @input="editForm.phone = sanitizePhone(($event.target as HTMLInputElement).value)"
            />
            <span v-else class="font-mono text-ink-soft">{{ row.original.phone }}</span>
          </template>

          <template #status-cell="{ row }">
            <UDropdownMenu :items="statusMenuItems(row.original)" :content="{ align: 'start' }">
              <UBadge
                :color="statusColor(row.original.status)"
                variant="subtle"
                class="cursor-pointer font-mono"
              >
                {{ statusLabel(row.original.status) }}
              </UBadge>
            </UDropdownMenu>
          </template>

          <template #actions-cell="{ row }">
            <div class="flex gap-4 whitespace-nowrap">
              <template v-if="editingId === row.original.id">
                <button
                  class="bg-transparent border-none p-0 font-mono text-[13px] text-ink-soft cursor-pointer underline hover:text-ink disabled:opacity-50 disabled:cursor-not-allowed"
                  :disabled="saving"
                  @click="saveEdit(row.original.id)"
                >บันทึก</button>
                <button
                  class="bg-transparent border-none p-0 font-mono text-[13px] text-ink-soft cursor-pointer underline hover:text-ink"
                  @click="cancelEdit"
                >ยกเลิก</button>
              </template>
              <template v-else>
                <button
                  class="inline-flex items-center justify-center bg-transparent border-none p-1 text-ink-soft cursor-pointer text-lg hover:text-ink"
                  title="แก้ไข"
                  @click="startEdit(row.original)"
                >
                  <UIcon name="i-lucide-pencil" />
                </button>
                <button
                  class="inline-flex items-center justify-center bg-transparent border-none p-1 text-ink-soft cursor-pointer text-lg hover:text-accent"
                  title="ลบ"
                  @click="handleDelete(row.original.id)"
                >
                  <UIcon name="i-lucide-trash-2" />
                </button>
              </template>
            </div>
          </template>
        </UTable>
      </main>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import type { DropdownMenuItem, TableColumn } from '@nuxt/ui'
import type { Customer, CustomerStatus } from '~/composables/useCustomerApi'
import { CUSTOMER_STATUS_OPTIONS } from '~/composables/useCustomerApi'

const { listCustomers, createCustomer, updateCustomer, deleteCustomer } = useCustomerApi()
const { login, remove } = useAuthApi()
const { getToken, setToken, clearToken } = useAdminSession()
const toast = useToast()

const unlocked = ref(false)
const loginForm = reactive({ email: '', password: '' })
const loggingIn = ref(false)
const gateError = ref('')

const customers = ref<Customer[]>([])
const loading = ref(false)

const showCreateForm = ref(false)
const creating = ref(false)
const createForm = reactive({ name: '', phone: '' })

const editingId = ref<number | null>(null)
const editForm = reactive({ name: '', phone: '', status: 'new' as CustomerStatus })
const saving = ref(false)

const columns: TableColumn<Customer>[] = [
  { accessorKey: 'id', header: 'รหัส' },
  { accessorKey: 'name', header: 'ชื่อ' },
  { accessorKey: 'phone', header: 'เบอร์โทร' },
  { accessorKey: 'status', header: 'สถานะ' },
  { id: 'actions', header: '' }
]

function statusColor(status: CustomerStatus) {
  return CUSTOMER_STATUS_OPTIONS.find((opt) => opt.value === status)?.color ?? 'neutral'
}

function statusLabel(status: CustomerStatus) {
  return CUSTOMER_STATUS_OPTIONS.find((opt) => opt.value === status)?.label ?? status
}

function statusMenuItems(customer: Customer): DropdownMenuItem[] {
  return CUSTOMER_STATUS_OPTIONS.map((opt) => ({
    label: opt.label,
    color: opt.color,
    icon: 'i-lucide-circle',
    onSelect: () => handleStatusChange(customer, opt.value)
  }))
}

function sanitizePhone(value: string) {
  return value.replace(/\D/g, '').slice(0, 10)
}

onMounted(() => {
  if (getToken()) {
    unlocked.value = true
    fetchCustomers()
  }
})

async function handleLogin() {
  loggingIn.value = true
  gateError.value = ''
  try {
    const result = await login({ email: loginForm.email, password: loginForm.password })
    setToken(result.access_token)
    unlocked.value = true
    loginForm.password = ''
    fetchCustomers()
  } catch (err: any) {
    const rawMessage = err?.data?.message
    gateError.value = Array.isArray(rawMessage) ? rawMessage.join(', ') : rawMessage || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'
  } finally {
    loggingIn.value = false
  }
}

function handleLogout() {
  unlocked.value = false
  loginForm.email = ''
  loginForm.password = ''
  clearToken()
}

async function handleDeleteAccount() {
  if (!confirm(`ยืนยันลบบัญชี ${loginForm.email}? การกระทำนี้ไม่สามารถย้อนกลับได้`)) return
  try {
    await remove(loginForm.email)
    toast.add({ title: 'ลบบัญชีสำเร็จ', color: 'success' })
    handleLogout()
  } catch (err: any) {
    const rawMessage = err?.data?.message
    const message = Array.isArray(rawMessage) ? rawMessage.join(', ') : rawMessage || 'กรุณาลองใหม่'
    toast.add({ title: 'ลบบัญชีไม่สำเร็จ', description: message, color: 'error' })
  }
}

async function fetchCustomers() {
  loading.value = true
  try {
    customers.value = await listCustomers()
  } catch {
    toast.add({ title: 'โหลดข้อมูลไม่สำเร็จ', description: 'กรุณาลองใหม่', color: 'error' })
  } finally {
    loading.value = false
  }
}

async function handleCreate() {
  if (!createForm.name || !createForm.phone) return
  creating.value = true
  try {
    await createCustomer({ name: createForm.name, phone: createForm.phone })
    createForm.name = ''
    createForm.phone = ''
    showCreateForm.value = false
    toast.add({ title: 'เพิ่มลูกค้าสำเร็จ', color: 'success' })
    await fetchCustomers()
  } catch {
    toast.add({ title: 'เพิ่มลูกค้าไม่สำเร็จ', description: 'กรุณาลองใหม่', color: 'error' })
  } finally {
    creating.value = false
  }
}

function startEdit(customer: Customer) {
  editingId.value = customer.id
  editForm.name = customer.name
  editForm.phone = customer.phone
  editForm.status = customer.status
}

function cancelEdit() {
  editingId.value = null
}

async function saveEdit(id: number) {
  if (!editForm.name || !editForm.phone) return
  saving.value = true
  try {
    await updateCustomer({ id, name: editForm.name, phone: editForm.phone, status: editForm.status })
    editingId.value = null
    toast.add({ title: 'บันทึกการแก้ไขสำเร็จ', color: 'success' })
    await fetchCustomers()
  } catch {
    toast.add({ title: 'บันทึกการแก้ไขไม่สำเร็จ', description: 'กรุณาลองใหม่', color: 'error' })
  } finally {
    saving.value = false
  }
}

async function handleStatusChange(customer: Customer, status: CustomerStatus) {
  try {
    await updateCustomer({ id: customer.id, name: customer.name, phone: customer.phone, status })
    toast.add({ title: 'อัปเดตสถานะสำเร็จ', color: 'success' })
    await fetchCustomers()
  } catch {
    toast.add({ title: 'อัปเดตสถานะไม่สำเร็จ', description: 'กรุณาลองใหม่', color: 'error' })
  }
}

async function handleDelete(id: number) {
  if (!confirm('ยืนยันการลบลูกค้ารายนี้?')) return
  try {
    await deleteCustomer(id)
    toast.add({ title: 'ลบข้อมูลสำเร็จ', color: 'success' })
    await fetchCustomers()
  } catch {
    toast.add({ title: 'ลบไม่สำเร็จ', description: 'กรุณาลองใหม่', color: 'error' })
  }
}
</script>

<style scoped>
/* Nuxt UI's UTable renders th/td internally, so these need :deep() and can't be plain utility classes on the root */
.ledger-table :deep(th) {
  text-align: left;
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-ink);
  font-weight: 600;
}

.ledger-table :deep(td) {
  font-size: 15px;
}
</style>
