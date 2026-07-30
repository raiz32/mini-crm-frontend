<template>
  <div class="page">
    <NuxtRouteAnnouncer />

    <!-- Header -->
    <header class="header">
      <div class="container header__inner">
        <span class="logo">Mini<span class="logo__accent">CRM</span></span>
        <a href="#contact" class="header__cta">ติดต่อเรา</a>
      </div>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="container hero__inner">
        <h1 class="hero__title">
          บริหารลูกค้าให้เป็นระบบ<br />
          ด้วย <span class="logo__accent">Mini CRM</span>
        </h1>
        <p class="hero__subtitle">
          จัดการข้อมูลลูกค้า ติดตามการขาย และปิดดีลได้ง่ายขึ้น ในที่เดียว
        </p>
        <a href="#contact" class="hero__button">เริ่มต้นใช้งานฟรี</a>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <div class="container">
        <div class="features__grid">
          <div class="feature-card">
            <div class="feature-card__icon">📇</div>
            <h3 class="feature-card__title">จัดการข้อมูลลูกค้า</h3>
            <p class="feature-card__desc">
              เก็บข้อมูลลูกค้าและประวัติการติดต่อไว้ในที่เดียว ค้นหาง่าย ไม่ตกหล่น
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-card__icon">📈</div>
            <h3 class="feature-card__title">ติดตามยอดขาย</h3>
            <p class="feature-card__desc">
              ดูสถานะดีลและความคืบหน้าการขายแบบเรียลไทม์
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-card__icon">🤝</div>
            <h3 class="feature-card__title">ทำงานร่วมกันเป็นทีม</h3>
            <p class="feature-card__desc">
              แชร์ข้อมูลลูกค้าให้ทีมขายเห็นภาพเดียวกัน ลดความซ้ำซ้อน
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact form -->
    <section id="contact" class="contact">
      <div class="container contact__inner">
        <h2 class="contact__title">สนใจใช้งาน? ฝากข้อมูลไว้ได้เลย</h2>
        <p class="contact__subtitle">ทีมงานจะติดต่อกลับโดยเร็วที่สุด</p>

        <form v-if="!submitted" class="contact__form" @submit.prevent="handleSubmit">
          <div class="form-group">
            <label for="name">ชื่อ</label>
            <input
              id="name"
              v-model.trim="form.name"
              type="text"
              placeholder="กรอกชื่อของคุณ"
              required
            />
          </div>
          <div class="form-group">
            <label for="phone">เบอร์ติดต่อ</label>
            <input
              id="phone"
              v-model.trim="form.phone"
              type="tel"
              placeholder="เช่น 081-234-5678"
              pattern="[0-9\-]{9,15}"
              required
            />
          </div>
          <p v-if="errorMessage" class="contact__error">{{ errorMessage }}</p>
          <button type="submit" class="contact__submit">ส่งข้อมูล</button>
        </form>

        <div v-else class="contact__success">
          ✅ ขอบคุณ {{ form.name }}! เราได้รับข้อมูลของคุณแล้ว ทีมงานจะติดต่อกลับที่เบอร์ {{ form.phone }} เร็ว ๆ นี้
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <p>© 2026 Mini CRM — โปรเจกต์ทดสอบ</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  phone: ''
})

const submitted = ref(false)
const errorMessage = ref('')

function handleSubmit() {
  errorMessage.value = ''

  if (!form.name || !form.phone) {
    errorMessage.value = 'กรุณากรอกชื่อและเบอร์ติดต่อให้ครบถ้วน'
    return
  }

  // โปรเจกต์ทดสอบ ยังไม่มี backend รับข้อมูลจริง จึงแสดงผลสำเร็จฝั่ง client เท่านั้น
  submitted.value = true
}
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.page {
  font-family: 'Segoe UI', 'Noto Sans Thai', system-ui, sans-serif;
  color: #1f2937;
  background: #ffffff;
}

.container {
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Header */
.header {
  border-bottom: 1px solid #eef0f3;
  position: sticky;
  top: 0;
  background: #ffffff;
  z-index: 10;
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.logo {
  font-size: 20px;
  font-weight: 700;
}

.logo__accent {
  color: #4f46e5;
}

.header__cta {
  text-decoration: none;
  color: #4f46e5;
  font-weight: 600;
  border: 1px solid #4f46e5;
  padding: 8px 16px;
  border-radius: 8px;
  transition: background 0.15s ease, color 0.15s ease;
}

.header__cta:hover {
  background: #4f46e5;
  color: #ffffff;
}

/* Hero */
.hero {
  background: linear-gradient(180deg, #f5f6ff 0%, #ffffff 100%);
  padding: 96px 0 80px;
}

.hero__inner {
  text-align: center;
}

.hero__title {
  font-size: 40px;
  line-height: 1.35;
  font-weight: 800;
  margin: 0 0 20px;
}

.hero__subtitle {
  font-size: 18px;
  color: #4b5563;
  margin: 0 auto 32px;
  max-width: 520px;
}

.hero__button {
  display: inline-block;
  background: #4f46e5;
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  padding: 14px 32px;
  border-radius: 10px;
  transition: background 0.15s ease;
}

.hero__button:hover {
  background: #4338ca;
}

/* Features */
.features {
  padding: 64px 0;
}

.features__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.feature-card {
  border: 1px solid #eef0f3;
  border-radius: 14px;
  padding: 28px;
  text-align: center;
}

.feature-card__icon {
  font-size: 32px;
  margin-bottom: 12px;
}

.feature-card__title {
  font-size: 18px;
  margin: 0 0 8px;
}

.feature-card__desc {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.6;
  margin: 0;
}

/* Contact */
.contact {
  background: #f9fafb;
  padding: 72px 0;
}

.contact__inner {
  max-width: 480px;
  text-align: center;
}

.contact__title {
  font-size: 26px;
  margin: 0 0 8px;
}

.contact__subtitle {
  color: #6b7280;
  margin: 0 0 32px;
}

.contact__form {
  text-align: left;
  background: #ffffff;
  border: 1px solid #eef0f3;
  border-radius: 14px;
  padding: 28px;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 6px;
}

.form-group input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 15px;
}

.form-group input:focus {
  outline: none;
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}

.contact__error {
  color: #dc2626;
  font-size: 14px;
  margin: -8px 0 16px;
}

.contact__submit {
  width: 100%;
  background: #4f46e5;
  color: #ffffff;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease;
}

.contact__submit:hover {
  background: #4338ca;
}

.contact__success {
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  padding: 20px;
  border-radius: 12px;
  line-height: 1.6;
}

/* Footer */
.footer {
  padding: 24px 0;
  text-align: center;
  color: #9ca3af;
  font-size: 14px;
}

@media (max-width: 720px) {
  .features__grid {
    grid-template-columns: 1fr;
  }

  .hero__title {
    font-size: 30px;
  }
}
</style>
