<template>
  <div class="min-h-screen">
    <!-- Gate -->
    <div v-if="!unlocked" class="min-h-screen flex items-center justify-center">
      <form class="w-80 border border-line bg-surface p-8" @submit.prevent="handleUnlock">
        <p class="font-mono text-[13px] uppercase tracking-[0.08em] text-ink-soft mb-3">Admin access</p>
        <h1 class="text-2xl mb-6">รหัสผ่าน</h1>
        <input
          v-model="passwordInput"
          type="password"
          placeholder="Password"
          autofocus
          class="w-full px-3.5 py-3 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] mb-4 focus:outline-none focus:border-accent"
        />
        <p v-if="gateError" class="text-accent text-sm -mt-2 mb-4">{{ gateError }}</p>
        <button
          type="submit"
          class="block w-full text-center bg-accent text-accent-ink no-underline font-semibold text-[15px] px-[22px] py-3 border-none rounded-[2px] cursor-pointer"
        >เข้าสู่ระบบ</button>
        <p class="text-xs text-ink-soft mt-4 text-center">
          เดโม่เท่านั้น — ยังไม่มี auth API จริงฝั่ง backend
        </p>
      </form>
    </div>

    <!-- Dashboard -->
    <template v-else>
      <header class="border-b border-line">
        <div class="max-w-[1160px] mx-auto px-8 h-[68px] flex items-center justify-between">
          <span class="font-mono text-[15px] font-semibold">PIPELINE<span class="text-accent">.</span> / ADMIN</span>
          <div class="flex gap-5">
            <button
              class="bg-transparent border-none p-0 font-mono text-[13px] text-ink-soft cursor-pointer underline hover:text-ink"
              @click="fetchCustomers"
            >Refresh</button>
            <button
              class="bg-transparent border-none p-0 font-mono text-[13px] text-ink-soft cursor-pointer underline hover:text-ink"
              @click="handleLogout"
            >Logout</button>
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
            <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">Name</span>
            <input
              v-model.trim="createForm.name"
              type="text"
              required
              class="w-full px-3 py-2.5 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] focus:outline-none focus:border-accent"
            />
          </label>
          <label class="flex-1">
            <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">Phone</span>
            <input
              v-model.trim="createForm.phone"
              type="tel"
              required
              class="w-full px-3 py-2.5 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] focus:outline-none focus:border-accent"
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

        <p v-if="errorMessage" class="text-accent text-sm mb-4">{{ errorMessage }}</p>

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
              v-model.trim="editForm.phone"
              type="tel"
              class="w-full px-2.5 py-2 border border-line rounded-[2px] text-sm bg-paper font-[inherit]"
            />
            <span v-else class="font-mono text-ink-soft">{{ row.original.phone }}</span>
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
import type { TableColumn } from '@nuxt/ui'
import type { Customer } from '~/composables/useCustomerApi'

const ADMIN_SESSION_KEY = 'pipeline_admin_unlocked'
// เดโม่เท่านั้น: ยังไม่มี auth API จริง จึงเช็กรหัสฝั่ง client แล้วเก็บสถานะไว้ใน sessionStorage
const DEMO_PASSWORD = 'admin1234'

const { listCustomers, createCustomer, updateCustomer, deleteCustomer } = useCustomerApi()

const unlocked = ref(false)
const passwordInput = ref('')
const gateError = ref('')

const customers = ref<Customer[]>([])
const loading = ref(false)
const errorMessage = ref('')

const showCreateForm = ref(false)
const creating = ref(false)
const createForm = reactive({ name: '', phone: '' })

const editingId = ref<number | null>(null)
const editForm = reactive({ name: '', phone: '' })
const saving = ref(false)

const columns: TableColumn<Customer>[] = [
  { accessorKey: 'id', header: 'รหัส' },
  { accessorKey: 'name', header: 'ชื่อ' },
  { accessorKey: 'phone', header: 'เบอร์โทร' },
  { id: 'actions', header: '' }
]

onMounted(() => {
  if (sessionStorage.getItem(ADMIN_SESSION_KEY) === '1') {
    unlocked.value = true
    fetchCustomers()
  }
})

function handleUnlock() {
  if (passwordInput.value === DEMO_PASSWORD) {
    unlocked.value = true
    gateError.value = ''
    sessionStorage.setItem(ADMIN_SESSION_KEY, '1')
    fetchCustomers()
  } else {
    gateError.value = 'รหัสผ่านไม่ถูกต้อง'
  }
}

function handleLogout() {
  unlocked.value = false
  passwordInput.value = ''
  sessionStorage.removeItem(ADMIN_SESSION_KEY)
}

async function fetchCustomers() {
  loading.value = true
  errorMessage.value = ''
  try {
    customers.value = await listCustomers()
  } catch {
    errorMessage.value = 'โหลดข้อมูลไม่สำเร็จ กรุณาลองใหม่'
  } finally {
    loading.value = false
  }
}

async function handleCreate() {
  if (!createForm.name || !createForm.phone) return
  creating.value = true
  errorMessage.value = ''
  try {
    await createCustomer({ name: createForm.name, phone: createForm.phone })
    createForm.name = ''
    createForm.phone = ''
    showCreateForm.value = false
    await fetchCustomers()
  } catch {
    errorMessage.value = 'เพิ่มลูกค้าไม่สำเร็จ กรุณาลองใหม่'
  } finally {
    creating.value = false
  }
}

function startEdit(customer: Customer) {
  editingId.value = customer.id
  editForm.name = customer.name
  editForm.phone = customer.phone
}

function cancelEdit() {
  editingId.value = null
}

async function saveEdit(id: number) {
  if (!editForm.name || !editForm.phone) return
  saving.value = true
  errorMessage.value = ''
  try {
    await updateCustomer({ id, name: editForm.name, phone: editForm.phone })
    editingId.value = null
    await fetchCustomers()
  } catch {
    errorMessage.value = 'บันทึกการแก้ไขไม่สำเร็จ กรุณาลองใหม่'
  } finally {
    saving.value = false
  }
}

async function handleDelete(id: number) {
  if (!confirm('ยืนยันการลบลูกค้ารายนี้?')) return
  errorMessage.value = ''
  try {
    await deleteCustomer(id)
    await fetchCustomers()
  } catch {
    errorMessage.value = 'ลบไม่สำเร็จ กรุณาลองใหม่'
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
