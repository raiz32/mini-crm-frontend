<template>
  <div class="min-h-screen">
    <header class="border-b border-line">
      <div class="max-w-[1160px] mx-auto px-8 h-[68px] flex items-center justify-between">
        <span class="font-mono text-[15px] font-semibold">PIPELINE<span class="text-accent">.</span> / เพิ่ม Staff</span>
        <NuxtLink to="/admin" class="font-mono text-[13px] text-ink-soft underline hover:text-ink">
          ← กลับหน้า Admin
        </NuxtLink>
      </div>
    </header>

    <main class="max-w-[420px] mx-auto px-8 pt-12 pb-20">
      <p class="font-mono text-[13px] uppercase tracking-[0.08em] text-ink-soft mb-3">Staff</p>
      <h1 class="text-2xl mb-6">สร้างผู้ใช้ Staff</h1>

      <form class="border border-line bg-surface p-6" @submit.prevent="handleCreateStaff">
        <label class="block mb-5">
          <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">ชื่อ</span>
          <input
            v-model.trim="form.name"
            type="text"
            required
            autofocus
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
          :disabled="creating"
          class="block w-full text-center bg-accent text-accent-ink font-semibold text-[15px] px-[22px] py-3 border-none rounded-[2px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ creating ? 'กำลังสร้าง…' : 'สร้างผู้ใช้ Staff' }}
        </button>
      </form>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'

const { createStaff } = useAuthApi()
const { getToken } = useAdminSession()
const toast = useToast()
const router = useRouter()

const form = reactive({ name: '', email: '', password: '' })
const creating = ref(false)

onMounted(() => {
  if (!getToken()) {
    router.replace('/admin')
  }
})

async function handleCreateStaff() {
  creating.value = true
  try {
    await createStaff({ name: form.name, email: form.email, password: form.password })
    toast.add({ title: 'สร้างผู้ใช้ Staff สำเร็จ', description: `สามารถใช้อีเมล ${form.email} ล็อกอินได้แล้ว`, color: 'success' })
    form.name = ''
    form.email = ''
    form.password = ''
  } catch (err: any) {
    // validation error (400) ส่ง message มาเป็น array ของ class-validator, error อื่น ๆ เป็น string
    const rawMessage = err?.data?.message
    const message = Array.isArray(rawMessage) ? rawMessage.join(', ') : rawMessage || 'กรุณาลองใหม่'
    toast.add({ title: 'สร้างผู้ใช้ไม่สำเร็จ', description: message, color: 'error' })
  } finally {
    creating.value = false
  }
}
</script>
