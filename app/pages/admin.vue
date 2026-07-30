<template>
  <div class="admin">
    <!-- Gate -->
    <div v-if="!unlocked" class="gate">
      <form class="gate__form" @submit.prevent="handleUnlock">
        <p class="eyebrow">Admin access</p>
        <h1 class="gate__title">รหัสผ่าน</h1>
        <input
          v-model="passwordInput"
          type="password"
          placeholder="Password"
          autofocus
        />
        <p v-if="gateError" class="gate__error">{{ gateError }}</p>
        <button type="submit" class="btn btn--block">เข้าสู่ระบบ</button>
        <p class="gate__note">
          เดโม่เท่านั้น — ยังไม่มี auth API จริงฝั่ง backend
        </p>
      </form>
    </div>

    <!-- Dashboard -->
    <template v-else>
      <header class="bar">
        <div class="wrap bar__row">
          <span class="mark">PIPELINE<span class="mark__dot">.</span> / ADMIN</span>
          <div class="bar__actions">
            <button class="link-btn" @click="fetchCustomers">Refresh</button>
            <button class="link-btn" @click="handleLogout">Logout</button>
          </div>
        </div>
      </header>

      <main class="wrap main">
        <div class="summary">
          <div class="summary__stat">
            <dt>Total leads</dt>
            <dd>{{ customers.length }}</dd>
          </div>
          <button class="btn" @click="showCreateForm = !showCreateForm">
            {{ showCreateForm ? 'ปิดฟอร์ม' : '+ เพิ่มลูกค้า' }}
          </button>
        </div>

        <form v-if="showCreateForm" class="create-form" @submit.prevent="handleCreate">
          <label class="field">
            <span class="field__label">Name</span>
            <input v-model.trim="createForm.name" type="text" required />
          </label>
          <label class="field">
            <span class="field__label">Phone</span>
            <input v-model.trim="createForm.phone" type="tel" required />
          </label>
          <button type="submit" class="btn" :disabled="creating">
            {{ creating ? 'กำลังบันทึก…' : 'บันทึก' }}
          </button>
        </form>

        <p v-if="errorMessage" class="error-banner">{{ errorMessage }}</p>

        <table class="ledger-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td colspan="4" class="ledger-table__empty">กำลังโหลดข้อมูล…</td>
            </tr>
            <tr v-else-if="customers.length === 0">
              <td colspan="4" class="ledger-table__empty">ยังไม่มีข้อมูลลูกค้า</td>
            </tr>
            <tr v-for="c in customers" :key="c.id">
              <template v-if="editingId === c.id">
                <td class="mono">{{ c.id }}</td>
                <td><input v-model.trim="editForm.name" type="text" /></td>
                <td><input v-model.trim="editForm.phone" type="tel" /></td>
                <td class="ledger-table__actions">
                  <button class="link-btn" :disabled="saving" @click="saveEdit(c.id)">บันทึก</button>
                  <button class="link-btn" @click="cancelEdit">ยกเลิก</button>
                </td>
              </template>
              <template v-else>
                <td class="mono">{{ c.id }}</td>
                <td>{{ c.name }}</td>
                <td class="mono">{{ c.phone }}</td>
                <td class="ledger-table__actions">
                  <button class="link-btn" @click="startEdit(c)">แก้ไข</button>
                  <button class="link-btn link-btn--danger" @click="handleDelete(c.id)">ลบ</button>
                </td>
              </template>
            </tr>
          </tbody>
        </table>
      </main>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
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
.admin {
  min-height: 100vh;
}

.wrap {
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 32px;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-ink-soft);
  margin: 0 0 12px;
}

/* Gate */
.gate {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gate__form {
  width: 320px;
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  padding: 32px;
}

.gate__title {
  font-size: 24px;
  margin: 0 0 24px;
}

.gate__form input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--color-line);
  border-radius: 2px;
  font-size: 15px;
  background: var(--color-bg);
  font-family: inherit;
  margin-bottom: 16px;
}

.gate__form input:focus {
  outline: none;
  border-color: var(--color-accent);
}

.gate__error {
  color: var(--color-accent);
  font-size: 14px;
  margin: -8px 0 16px;
}

.gate__note {
  font-size: 12px;
  color: var(--color-ink-soft);
  margin: 16px 0 0;
  text-align: center;
}

.btn {
  display: inline-block;
  background: var(--color-accent);
  color: var(--color-accent-ink);
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  padding: 12px 22px;
  border: none;
  border-radius: 2px;
  cursor: pointer;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn--block {
  display: block;
  width: 100%;
  text-align: center;
}

/* Bar */
.bar {
  border-bottom: 1px solid var(--color-line);
}

.bar__row {
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mark {
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 600;
}

.mark__dot {
  color: var(--color-accent);
}

.bar__actions {
  display: flex;
  gap: 20px;
}

.link-btn {
  background: none;
  border: none;
  padding: 0;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-ink-soft);
  cursor: pointer;
  text-decoration: underline;
}

.link-btn:hover {
  color: var(--color-ink);
}

.link-btn--danger {
  color: var(--color-accent);
}

.link-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Main */
.main {
  padding: 48px 0 80px;
}

.summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-line);
  padding-bottom: 24px;
  margin-bottom: 24px;
}

.summary__stat dt {
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-ink-soft);
  margin-bottom: 6px;
}

.summary__stat dd {
  font-family: var(--font-mono);
  font-size: 32px;
  font-weight: 600;
  margin: 0;
}

.create-form {
  display: flex;
  gap: 16px;
  align-items: end;
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  padding: 20px;
  margin-bottom: 24px;
}

.field {
  flex: 1;
}

.field__label {
  display: block;
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-ink-soft);
  margin-bottom: 8px;
}

.field input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-line);
  border-radius: 2px;
  font-size: 15px;
  background: var(--color-bg);
  font-family: inherit;
}

.field input:focus {
  outline: none;
  border-color: var(--color-accent);
}

.error-banner {
  color: var(--color-accent);
  font-size: 14px;
  margin: 0 0 16px;
}

/* Table */
.ledger-table {
  width: 100%;
  border-collapse: collapse;
  border-top: 1px solid var(--color-line);
}

.ledger-table th {
  text-align: left;
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-ink-soft);
  font-weight: 600;
  padding: 12px 8px;
  border-bottom: 1px solid var(--color-line);
}

.ledger-table td {
  padding: 14px 8px;
  border-bottom: 1px solid var(--color-line);
  font-size: 15px;
}

.ledger-table td input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--color-line);
  border-radius: 2px;
  font-size: 14px;
  background: var(--color-bg);
  font-family: inherit;
}

.mono {
  font-family: var(--font-mono);
  color: var(--color-ink-soft);
}

.ledger-table__actions {
  display: flex;
  gap: 16px;
  white-space: nowrap;
}

.ledger-table__empty {
  text-align: center;
  color: var(--color-ink-soft);
  padding: 48px 0;
}
</style>
