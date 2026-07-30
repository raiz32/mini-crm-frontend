<template>
  <div class="ledger">
    <!-- Header -->
    <header class="bar">
      <div class="wrap bar__row">
        <span class="mark">PIPELINE<span class="mark__dot">.</span></span>
        <nav class="bar__nav">
          <a href="#services">01 — Services</a>
          <a href="#process">02 — Process</a>
          <a href="#contact">03 — Contact</a>
        </nav>
      </div>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="wrap hero__grid">
        <div class="hero__copy">
          <p class="eyebrow">Sales operations consulting</p>
          <h1 class="hero__title">
            เราช่วยทีมขาย B2B<br />
            ปิดดีลเร็วขึ้น<br />
            <span class="accent">อย่างเป็นระบบ</span>
          </h1>
          <p class="hero__desc">
            ตรวจสุขภาพ pipeline ออกแบบขั้นตอนการขาย และวางระบบติดตามลูกค้า
            ให้ทีมขายของคุณ ปิดงานได้มากขึ้นโดยไม่ต้องเพิ่มคน
          </p>
          <a href="#contact" class="btn">คุยกับทีมงาน →</a>
        </div>
        <dl class="hero__stats">
          <div class="stat">
            <dt>Client teams</dt>
            <dd>40+</dd>
          </div>
          <div class="stat">
            <dt>Avg. sales cycle</dt>
            <dd>−28%</dd>
          </div>
          <div class="stat">
            <dt>Win rate lift</dt>
            <dd>+16pt</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Photo band -->
    <figure class="photo-band">
      <img
        src="https://picsum.photos/seed/pipeline-sales-floor/1600/560"
        alt="ทีมขายกำลังประชุมทบทวน pipeline"
        loading="lazy"
      />
      <figcaption class="photo-band__caption">
        FIG. 01 — Weekly pipeline review, client sales floor
      </figcaption>
    </figure>

    <!-- Services -->
    <section id="services" class="section">
      <div class="wrap">
        <h2 class="section__title">01 — Services</h2>
        <div class="rows">
          <div class="row">
            <span class="row__index">01</span>
            <h3 class="row__title">Pipeline audit</h3>
            <p class="row__desc">
              ตรวจสอบทุกขั้นตอนในกระบวนการขาย หาจุดที่ดีลหลุดหรือค้างนาน
              พร้อมรายงานเชิงตัวเลข
            </p>
          </div>
          <div class="row">
            <span class="row__index">02</span>
            <h3 class="row__title">Process design</h3>
            <p class="row__desc">
              ออกแบบขั้นตอนการขายและเกณฑ์ผ่านแต่ละสถานะ ให้ทีมทำตามได้จริง
              ไม่ใช่แค่ทฤษฎี
            </p>
          </div>
          <div class="row">
            <span class="row__index">03</span>
            <h3 class="row__title">CRM setup</h3>
            <p class="row__desc">
              วางระบบบันทึกและติดตามลูกค้าให้ทีมขาย ไม่ตกหล่น ค้นหาง่าย
              ดูภาพรวมได้แบบเรียลไทม์
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Process -->
    <section id="process" class="section section--muted">
      <div class="wrap">
        <h2 class="section__title">02 — Process</h2>
        <ol class="steps">
          <li class="step">
            <span class="step__index">01</span>
            <span class="step__label">พูดคุยปัญหา</span>
          </li>
          <li class="step">
            <span class="step__index">02</span>
            <span class="step__label">ตรวจ pipeline</span>
          </li>
          <li class="step">
            <span class="step__index">03</span>
            <span class="step__label">วางระบบใหม่</span>
          </li>
          <li class="step">
            <span class="step__index">04</span>
            <span class="step__label">ติดตามผล</span>
          </li>
        </ol>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section">
      <div class="wrap contact__grid">
        <div class="contact__copy">
          <h2 class="section__title">03 — Contact</h2>
          <p class="contact__desc">
            ฝากชื่อและเบอร์ติดต่อไว้ ทีมงานจะติดต่อกลับภายใน 1 วันทำการ
            เพื่อนัดคุยรายละเอียดเบื้องต้นแบบไม่มีค่าใช้จ่าย
          </p>
          <ul class="contact__list">
            <li>ไม่มีค่าใช้จ่ายสำหรับการพูดคุยครั้งแรก</li>
            <li>ใช้เวลาไม่เกิน 30 นาที</li>
            <li>ได้ข้อเสนอแนะที่เอาไปใช้ได้จริงทันที</li>
          </ul>
          <figure class="photo-inline">
            <img
              src="https://picsum.photos/seed/pipeline-callback/560/420"
              alt="ทีมงานโทรกลับหาลูกค้า"
              loading="lazy"
            />
            <figcaption class="photo-inline__caption">FIG. 02 — Follow-up call, day one</figcaption>
          </figure>
        </div>

        <form v-if="!submitted" class="form" @submit.prevent="handleSubmit">
          <label class="field">
            <span class="field__label">Name</span>
            <input
              v-model.trim="form.name"
              type="text"
              placeholder="ชื่อของคุณ"
              required
            />
          </label>
          <label class="field">
            <span class="field__label">Phone</span>
            <input
              v-model.trim="form.phone"
              type="tel"
              placeholder="เช่น 0812345678"
              pattern="[0-9\-]{9,15}"
              required
            />
          </label>

          <p v-if="errorMessage" class="form__error">{{ errorMessage }}</p>

          <button type="submit" class="btn btn--block" :disabled="loading">
            {{ loading ? 'กำลังส่ง…' : 'ส่งข้อมูล' }}
          </button>
        </form>

        <div v-else class="form__success">
          <p class="form__success-title">ได้รับข้อมูลแล้ว — #{{ createdId }}</p>
          <p>
            ขอบคุณ {{ form.name }} ทีมงานจะติดต่อกลับที่เบอร์ {{ form.phone }}
            เร็ว ๆ นี้
          </p>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="wrap footer__row">
        <span>© 2026 Pipeline — โปรเจกต์ทดสอบ</span>
        <NuxtLink to="/admin" class="footer__admin">Admin</NuxtLink>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const { createCustomer } = useCustomerApi()

const form = reactive({
  name: '',
  phone: ''
})

const submitted = ref(false)
const loading = ref(false)
const errorMessage = ref('')
const createdId = ref<number | null>(null)

async function handleSubmit() {
  errorMessage.value = ''

  if (!form.name || !form.phone) {
    errorMessage.value = 'กรุณากรอกชื่อและเบอร์ติดต่อให้ครบถ้วน'
    return
  }

  loading.value = true
  try {
    const created = await createCustomer({ name: form.name, phone: form.phone })
    createdId.value = created.id
    submitted.value = true
  } catch (err) {
    errorMessage.value = 'ส่งข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.ledger {
  min-height: 100vh;
}

.wrap {
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 32px;
}

/* Header */
.bar {
  border-bottom: 1px solid var(--color-line);
  position: sticky;
  top: 0;
  background: var(--color-bg);
  z-index: 10;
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
  letter-spacing: 0.02em;
}

.mark__dot {
  color: var(--color-accent);
}

.bar__nav {
  display: flex;
  gap: 32px;
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.01em;
}

.bar__nav a {
  text-decoration: none;
  color: var(--color-ink-soft);
}

.bar__nav a:hover {
  color: var(--color-ink);
}

/* Hero */
.hero {
  border-bottom: 1px solid var(--color-line);
  padding: 88px 0 72px;
}

.hero__grid {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 48px;
  align-items: start;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-ink-soft);
  margin: 0 0 20px;
}

.hero__title {
  font-size: 52px;
  line-height: 1.15;
  font-weight: 700;
  margin: 0 0 24px;
  letter-spacing: -0.01em;
}

.accent {
  color: var(--color-accent);
}

.hero__desc {
  font-size: 17px;
  line-height: 1.7;
  color: var(--color-ink-soft);
  max-width: 460px;
  margin: 0 0 32px;
}

.btn {
  display: inline-block;
  background: var(--color-accent);
  color: var(--color-accent-ink);
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  padding: 14px 26px;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.btn:hover {
  opacity: 0.85;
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

.hero__stats {
  border-left: 1px solid var(--color-line);
  padding-left: 32px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.stat dt {
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-ink-soft);
  margin-bottom: 6px;
}

/* Photo band */
.photo-band {
  margin: 0;
  border-bottom: 1px solid var(--color-line);
  position: relative;
}

.photo-band img {
  display: block;
  width: 100%;
  height: 420px;
  object-fit: cover;
  filter: grayscale(1) contrast(1.08);
}

.photo-band::before {
  content: '';
  position: absolute;
  inset: 0;
  bottom: 40px;
  background: var(--color-accent);
  mix-blend-mode: multiply;
  opacity: 0.22;
  pointer-events: none;
}

.photo-band__caption {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--color-ink-soft);
  padding: 12px 32px;
  max-width: var(--container);
  margin: 0 auto;
}

/* Inline photo (contact section) */
.photo-inline {
  margin: 32px 0 0;
  border: 1px solid var(--color-line);
}

.photo-inline img {
  display: block;
  width: 100%;
  height: 220px;
  object-fit: cover;
  filter: grayscale(1) contrast(1.08);
}

.photo-inline__caption {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-ink-soft);
  padding: 10px 14px;
  border-top: 1px solid var(--color-line);
}

.stat dd {
  font-family: var(--font-mono);
  font-size: 34px;
  font-weight: 600;
  margin: 0;
}

/* Sections */
.section {
  padding: 72px 0;
  border-bottom: 1px solid var(--color-line);
}

.section--muted {
  background: var(--color-surface);
}

.section__title {
  font-family: var(--font-mono);
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-ink-soft);
  font-weight: 600;
  margin: 0 0 40px;
}

/* Service rows */
.rows {
  border-top: 1px solid var(--color-line);
}

.row {
  display: grid;
  grid-template-columns: 64px 260px 1fr;
  gap: 24px;
  align-items: baseline;
  padding: 28px 0;
  border-bottom: 1px solid var(--color-line);
}

.row__index {
  font-family: var(--font-mono);
  color: var(--color-accent);
  font-size: 14px;
}

.row__title {
  font-size: 19px;
  font-weight: 600;
  margin: 0;
}

.row__desc {
  font-size: 15px;
  line-height: 1.7;
  color: var(--color-ink-soft);
  margin: 0;
}

/* Steps */
.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid var(--color-line);
  border-left: 1px solid var(--color-line);
}

.step {
  padding: 24px;
  border-right: 1px solid var(--color-line);
}

.step__index {
  display: block;
  font-family: var(--font-mono);
  color: var(--color-accent);
  font-size: 13px;
  margin-bottom: 10px;
}

.step__label {
  font-size: 15px;
  font-weight: 600;
}

/* Contact */
.contact__grid {
  display: grid;
  grid-template-columns: 6fr 6fr;
  gap: 64px;
}

.contact__desc {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-ink-soft);
  max-width: 440px;
}

.contact__list {
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact__list li {
  font-size: 14px;
  color: var(--color-ink-soft);
  padding-left: 20px;
  position: relative;
}

.contact__list li::before {
  content: '—';
  position: absolute;
  left: 0;
  color: var(--color-accent);
}

.form {
  border: 1px solid var(--color-line);
  padding: 32px;
  background: var(--color-surface);
}

.field {
  display: block;
  margin-bottom: 20px;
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
  padding: 12px 14px;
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

.form__error {
  color: var(--color-accent);
  font-size: 14px;
  margin: -8px 0 16px;
}

.form__success {
  border: 1px solid var(--color-line);
  padding: 32px;
  background: var(--color-surface);
}

.form__success-title {
  font-family: var(--font-mono);
  font-weight: 600;
  margin: 0 0 12px;
}

/* Footer */
.footer {
  padding: 24px 0;
}

.footer__row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--color-ink-soft);
}

.footer__admin {
  text-decoration: none;
  color: var(--color-ink-soft);
  font-family: var(--font-mono);
}

.footer__admin:hover {
  color: var(--color-ink);
}

@media (max-width: 860px) {
  .hero__grid,
  .contact__grid {
    grid-template-columns: 1fr;
  }

  .hero__stats {
    border-left: none;
    padding-left: 0;
    border-top: 1px solid var(--color-line);
    padding-top: 24px;
    flex-direction: row;
    flex-wrap: wrap;
  }

  .hero__title {
    font-size: 36px;
  }

  .row {
    grid-template-columns: 40px 1fr;
  }

  .row__title {
    grid-column: 2;
  }

  .row__desc {
    grid-column: 2;
  }

  .steps {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
