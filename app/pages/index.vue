<template>
  <div class="min-h-screen">
    <!-- Header -->
    <header class="border-b border-line sticky top-0 bg-paper z-10">
      <div class="max-w-290 mx-auto px-8 h-17 flex items-center justify-between">
        <span class="font-mono text-[15px] font-semibold tracking-[0.02em]">PIPELINE<span class="text-accent">.</span></span>
        <nav class="flex gap-8 font-mono text-[13px] tracking-[0.01em]">
          <a href="#services" class="no-underline text-ink-soft hover:text-ink">01 — Services</a>
          <a href="#process" class="no-underline text-ink-soft hover:text-ink">02 — Process</a>
          <a href="#contact" class="no-underline text-ink-soft hover:text-ink">03 — Contact</a>
        </nav>
      </div>
    </header>

    <!-- Hero -->
    <section class="border-b border-line pt-22 pb-18">
      <div class="max-w-290 mx-auto px-8 grid grid-cols-[7fr_5fr] gap-12 items-start max-[860px]:grid-cols-1">
        <div>
          <p class="font-mono text-[13px] uppercase tracking-[0.08em] text-ink-soft mb-5">Sales operations consulting</p>
          <h1 class="text-[52px] leading-[1.15] font-bold mb-6 tracking-[-0.01em] max-[860px]:text-[36px]">
            เราช่วยทีมขาย B2B<br />
            ปิดดีลเร็วขึ้น<br />
            <span class="text-accent">อย่างเป็นระบบ</span>
          </h1>
          <p class="text-[17px] leading-[1.7] text-ink-soft max-w-115 mb-8">
            ตรวจสุขภาพ pipeline ออกแบบขั้นตอนการขาย และวางระบบติดตามลูกค้า
            ให้ทีมขายของคุณ ปิดงานได้มากขึ้นโดยไม่ต้องเพิ่มคน
          </p>
          <a
            href="#contact"
            class="inline-block bg-accent text-accent-ink no-underline font-semibold text-[15px] px-6.5 py-3.5 border-none rounded-[2px] cursor-pointer transition-opacity duration-150 ease-in-out hover:opacity-85"
          >คุยกับทีมงาน →</a>
        </div>
        <dl
          class="border-l border-line pl-8 m-0 flex flex-col gap-7 max-[860px]:border-l-0 max-[860px]:pl-0 max-[860px]:border-t max-[860px]:border-line max-[860px]:pt-6 max-[860px]:flex-row max-[860px]:flex-wrap"
        >
          <div>
            <dt class="font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-1.5">Client teams</dt>
            <dd class="font-mono text-[34px] font-semibold m-0">40+</dd>
          </div>
          <div>
            <dt class="font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-1.5">Avg. sales cycle</dt>
            <dd class="font-mono text-[34px] font-semibold m-0">−28%</dd>
          </div>
          <div>
            <dt class="font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-1.5">Win rate lift</dt>
            <dd class="font-mono text-[34px] font-semibold m-0">+16pt</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Photo band -->
    <figure class="m-0 border-b border-line relative before:content-[''] before:absolute before:inset-0 before:bottom-10 before:bg-accent before:mix-blend-multiply before:opacity-[0.22] before:pointer-events-none">
      <img
        src="~/assets/img/1440.jpg"
        alt="ทีมขายกำลังประชุมทบทวน pipeline"
        loading="lazy"
        class="block w-full aspect-1000/667 object-contain grayscale contrast-[1.08]"
      />
      <figcaption class="font-mono text-xs tracking-[0.04em] text-ink-soft px-8 py-3 max-w-290 mx-auto">
        FIG. 01 — Weekly pipeline review, client sales floor
      </figcaption>
    </figure>

    <!-- Services -->
    <section id="services" class="py-18 border-b border-line">
      <div class="max-w-290 mx-auto px-8">
        <h2 class="font-mono text-sm uppercase tracking-[0.06em] text-ink-soft font-semibold mb-10">01 — Services</h2>
        <div class="border-t border-line">
          <div class="grid grid-cols-[64px_260px_1fr] gap-6 items-baseline py-7 border-b border-line max-[860px]:grid-cols-[40px_1fr]">
            <span class="font-mono text-accent text-sm">01</span>
            <h3 class="text-[19px] font-semibold m-0 max-[860px]:col-start-2">Pipeline audit</h3>
            <p class="text-[15px] leading-[1.7] text-ink-soft m-0 max-[860px]:col-start-2">
              ตรวจสอบทุกขั้นตอนในกระบวนการขาย หาจุดที่ดีลหลุดหรือค้างนาน
              พร้อมรายงานเชิงตัวเลข
            </p>
          </div>
          <div class="grid grid-cols-[64px_260px_1fr] gap-6 items-baseline py-7 border-b border-line max-[860px]:grid-cols-[40px_1fr]">
            <span class="font-mono text-accent text-sm">02</span>
            <h3 class="text-[19px] font-semibold m-0 max-[860px]:col-start-2">Process design</h3>
            <p class="text-[15px] leading-[1.7] text-ink-soft m-0 max-[860px]:col-start-2">
              ออกแบบขั้นตอนการขายและเกณฑ์ผ่านแต่ละสถานะ ให้ทีมทำตามได้จริง
              ไม่ใช่แค่ทฤษฎี
            </p>
          </div>
          <div class="grid grid-cols-[64px_260px_1fr] gap-6 items-baseline py-7 border-b border-line max-[860px]:grid-cols-[40px_1fr]">
            <span class="font-mono text-accent text-sm">03</span>
            <h3 class="text-[19px] font-semibold m-0 max-[860px]:col-start-2">CRM setup</h3>
            <p class="text-[15px] leading-[1.7] text-ink-soft m-0 max-[860px]:col-start-2">
              วางระบบบันทึกและติดตามลูกค้าให้ทีมขาย ไม่ตกหล่น ค้นหาง่าย
              ดูภาพรวมได้แบบเรียลไทม์
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Process -->
    <section id="process" class="py-18 border-b border-line bg-surface">
      <div class="max-w-290 mx-auto px-8">
        <h2 class="font-mono text-sm uppercase tracking-[0.06em] text-ink-soft font-semibold mb-10">02 — Process</h2>
        <ol class="list-none m-0 p-0 grid grid-cols-4 border-t border-l border-line max-[860px]:grid-cols-2">
          <li class="p-6 border-r border-line">
            <span class="block font-mono text-accent text-[13px] mb-2.5">01</span>
            <span class="text-[15px] font-semibold">พูดคุยปัญหา</span>
          </li>
          <li class="p-6 border-r border-line">
            <span class="block font-mono text-accent text-[13px] mb-2.5">02</span>
            <span class="text-[15px] font-semibold">ตรวจ pipeline</span>
          </li>
          <li class="p-6 border-r border-line">
            <span class="block font-mono text-accent text-[13px] mb-2.5">03</span>
            <span class="text-[15px] font-semibold">วางระบบใหม่</span>
          </li>
          <li class="p-6 border-r border-line">
            <span class="block font-mono text-accent text-[13px] mb-2.5">04</span>
            <span class="text-[15px] font-semibold">ติดตามผล</span>
          </li>
        </ol>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="py-18 border-b border-line">
      <div class="max-w-290 mx-auto px-8 grid grid-cols-[6fr_6fr] gap-16 max-[860px]:grid-cols-1">
        <div>
          <h2 class="font-mono text-sm uppercase tracking-[0.06em] text-ink-soft font-semibold mb-10">03 — Contact</h2>
          <p class="text-base leading-[1.7] text-ink-soft max-w-110">
            ฝากชื่อและเบอร์ติดต่อไว้ ทีมงานจะติดต่อกลับภายใน 1 วันทำการ
            เพื่อนัดคุยรายละเอียดเบื้องต้นแบบไม่มีค่าใช้จ่าย
          </p>
          <ul class="mt-6 p-0 list-none flex flex-col gap-3">
            <li class="text-sm text-ink-soft pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-accent">ไม่มีค่าใช้จ่ายสำหรับการพูดคุยครั้งแรก</li>
            <li class="text-sm text-ink-soft pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-accent">ใช้เวลาไม่เกิน 30 นาที</li>
            <li class="text-sm text-ink-soft pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-accent">ได้ข้อเสนอแนะที่เอาไปใช้ได้จริงทันที</li>
          </ul>
          <figure class="mt-8 border border-line">
            <img
              src="~/assets/img/2534.jpg"
              alt="ทีมงานโทรกลับหาลูกค้า"
              loading="lazy"
              class="block w-full h-55 object-cover grayscale contrast-[1.08]"
            />
            <figcaption class="font-mono text-xs text-ink-soft px-3.5 py-2.5 border-t border-line">FIG. 02 — Follow-up call, day one</figcaption>
          </figure>
        </div>

        <form v-if="!submitted" class="border border-line p-8 bg-surface" @submit.prevent="handleSubmit">
          <label class="block mb-5">
            <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">ชื่อ</span>
            <input
              v-model.trim="form.name"
              type="text"
              placeholder="ชื่อของคุณ"
              required
              class="w-full px-3.5 py-3 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] focus:outline-none focus:border-accent"
            />
          </label>
          <label class="block mb-5">
            <span class="block font-mono text-xs uppercase tracking-[0.06em] text-ink-soft mb-2">เบอร์โทร</span>
            <input
              :value="form.phone"
              type="tel"
              inputmode="numeric"
              maxlength="10"
              placeholder="เช่น 0812345678"
              required
              class="w-full px-3.5 py-3 border border-line rounded-[2px] text-[15px] bg-paper font-[inherit] focus:outline-none focus:border-accent"
              @input="form.phone = sanitizePhone(($event.target as HTMLInputElement).value)"
            />
          </label>

          <button
            type="submit"
            :disabled="loading"
            class="block w-full text-center bg-accent text-accent-ink font-semibold text-[15px] px-6.5 py-3.5 border-none rounded-[2px] cursor-pointer transition-opacity duration-150 ease-in-out hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ loading ? 'กำลังส่ง…' : 'ส่งข้อมูล' }}
          </button>
        </form>

        <div v-else class="border border-line p-8 bg-surface">
          <p class="font-mono font-semibold mb-3">ได้รับข้อมูลแล้ว — #{{ createdId }}</p>
          <p>
            ขอบคุณ {{ form.name }} ทีมงานจะติดต่อกลับที่เบอร์ {{ form.phone }}
            เร็ว ๆ นี้
          </p>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="py-6">
      <div class="max-w-290 mx-auto px-8 flex justify-between items-center text-[13px] text-ink-soft">
        <span>© 2026 Pipeline — โปรเจกต์ทดสอบ</span>
        <NuxtLink to="/admin" class="no-underline text-ink-soft font-mono hover:text-ink">Admin</NuxtLink>
      </div>
      <div class="max-w-290 mx-auto px-8 mt-2 flex gap-4 text-[11px] text-ink-soft">
        <a href="https://www.magnific.com" target="_blank" rel="noopener" class="text-ink-soft underline hover:text-ink">designed by tirachardz - Magnific.com</a>
        <a href="https://www.magnific.com" target="_blank" rel="noopener" class="text-ink-soft underline hover:text-ink">designed by Lifestylememory - Magnific.com</a>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const { createCustomer } = useCustomerApi()
const toast = useToast()

const form = reactive({
  name: '',
  phone: ''
})

const submitted = ref(false)
const loading = ref(false)
const createdId = ref<number | null>(null)

function sanitizePhone(value: string) {
  return value.replace(/\D/g, '').slice(0, 10)
}

async function handleSubmit() {
  if (!form.name || !form.phone) {
    toast.add({ title: 'กรุณากรอกชื่อและเบอร์ติดต่อให้ครบถ้วน', color: 'error' })
    return
  }

  loading.value = true
  try {
    const created = await createCustomer({ name: form.name, phone: form.phone })
    createdId.value = created.id
    submitted.value = true
  } catch (err) {
    toast.add({ title: 'ส่งข้อมูลไม่สำเร็จ', description: 'กรุณาลองใหม่อีกครั้ง', color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>
