<template>
  <div class="min-h-screen">
    <header class="border-b border-line">
      <div class="max-w-[1160px] mx-auto px-8 h-[68px] flex items-center justify-between">
        <span class="font-mono text-[15px] font-semibold">PIPELINE<span class="text-accent">.</span> / เพิ่มผู้ใช้ Admin</span>
        <NuxtLink to="/admin" class="font-mono text-[13px] text-ink-soft underline hover:text-ink">
          ← กลับหน้า Admin
        </NuxtLink>
      </div>
    </header>

    <main class="max-w-[420px] mx-auto px-8 pt-12 pb-20">
      <p class="font-mono text-[13px] uppercase tracking-[0.08em] text-ink-soft mb-3">Setup</p>

      <!-- Gate: รหัส setup แยกจาก login จริง เพราะตอนสร้าง user คนแรกยังไม่มีบัญชีให้ล็อกอิน -->
      <form v-if="!unlocked" class="border border-line bg-surface p-6" @submit.prevent="handleUnlock">
        <h1 class="text-2xl mb-6">รหัส Setup</h1>
        <input
          v-model="setupPasswordInput"
          type="password"
          placeholder="Setup password"
          autofocus
          class="w-full px-3.5 py-3 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] mb-4 focus:outline-none focus:border-accent"
        />
        <p v-if="gateError" class="text-accent text-sm -mt-2 mb-4">{{ gateError }}</p>
        <button
          type="submit"
          class="block w-full text-center bg-accent text-accent-ink font-semibold text-[15px] px-[22px] py-3 border-none rounded-[2px] cursor-pointer"
        >เข้าสู่หน้า Setup</button>
      </form>

      <template v-else>
        <h1 class="text-2xl mb-6">สร้างผู้ใช้ Admin คนแรก</h1>

        <form class="border border-line bg-surface p-6" @submit.prevent="handleRegister">
          <label class="block mb-5">
            <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">ชื่อ</span>
            <input
              v-model.trim="form.name"
              type="text"
              required
              class="w-full px-3.5 py-3 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] focus:outline-none focus:border-accent"
            />
          </label>
          <label class="block mb-5">
            <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">อีเมล</span>
            <input
              v-model.trim="form.email"
              type="email"
              required
              class="w-full px-3.5 py-3 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] focus:outline-none focus:border-accent"
            />
          </label>
          <label class="block mb-6">
            <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">รหัสผ่าน</span>
            <input
              v-model="form.password"
              type="password"
              required
              minlength="8"
              class="w-full px-3.5 py-3 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] focus:outline-none focus:border-accent"
            />
          </label>

          <button
            type="submit"
            :disabled="registering"
            class="block w-full text-center bg-accent text-accent-ink font-semibold text-[15px] px-[22px] py-3 border-none rounded-[2px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ registering ? 'กำลังสร้าง…' : 'สร้างผู้ใช้' }}
          </button>
        </form>
      </template>
    </main>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

// รหัส setup แยกต่างหากจาก login จริง ใช้เฉพาะตอนสร้าง user admin คนแรกที่ยังไม่มีบัญชีในระบบ
const SETUP_PASSWORD = 'admin1234'

const { register } = useAuthApi()
const toast = useToast()

const unlocked = ref(false)
const setupPasswordInput = ref('')
const gateError = ref('')

const form = reactive({ name: '', email: '', password: '' })
const registering = ref(false)

function handleUnlock() {
  if (setupPasswordInput.value === SETUP_PASSWORD) {
    unlocked.value = true
    gateError.value = ''
  } else {
    gateError.value = 'รหัสผ่านไม่ถูกต้อง'
  }
}

async function handleRegister() {
  registering.value = true
  try {
    await register({ name: form.name, email: form.email, password: form.password })
    toast.add({ title: 'สร้างผู้ใช้ Admin สำเร็จ', description: `สามารถใช้อีเมล ${form.email} ล็อกอินได้แล้ว`, color: 'success' })
    form.name = ''
    form.email = ''
    form.password = ''
  } catch (err: any) {
    // validation error (400) ส่ง message มาเป็น array ของ class-validator, error อื่น ๆ เป็น string
    const rawMessage = err?.data?.message
    const message = Array.isArray(rawMessage) ? rawMessage.join(', ') : rawMessage || 'กรุณาลองใหม่'
    toast.add({ title: 'สร้างผู้ใช้ไม่สำเร็จ', description: message, color: 'error' })
  } finally {
    registering.value = false
  }
}
</script>
