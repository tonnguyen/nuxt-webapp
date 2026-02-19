<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-4">
          Welcome to Our Platform
        </h1>
        <p class="text-xl md:text-2xl mb-8 opacity-90">
          Building the future of web applications with Nuxt 3
        </p>
        <UButton
          size="xl"
          color="neutral"
          variant="solid"
          @click="scrollToContact"
        >
          Get Started
        </UButton>
      </div>
    </section>

    <!-- Contact Form Section -->
    <section id="contact" class="py-20 px-4">
      <div class="max-w-2xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          Contact Us
        </h2>
        
        <UForm :state="form" @submit="handleSubmit" class="space-y-6">
          <UFormGroup label="Name" name="name" required>
            <UInput v-model="form.name" placeholder="Your name" />
          </UFormGroup>

          <UFormGroup label="Email" name="email" required>
            <UInput v-model="form.email" type="email" placeholder="your@email.com" />
          </UFormGroup>

          <UFormGroup label="Message" name="message" required>
            <UTextarea v-model="form.message" placeholder="Your message..." :rows="4" />
          </UFormGroup>

          <UButton type="submit" color="primary" size="lg" block :loading="submitting">
            Send Message
          </UButton>
        </UForm>

        <UAlert
          v-if="showSuccess"
          color="success"
          title="Success!"
          description="Your message has been sent successfully."
          class="mt-6"
        />

        <UAlert
          v-if="showError"
          color="error"
          title="Error"
          description="Something went wrong. Please try again."
          class="mt-6"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const form = ref({
  name: '',
  email: '',
  message: ''
})

const submitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)

const scrollToContact = () => {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}

const handleSubmit = async () => {
  submitting.value = true
  showSuccess.value = false
  showError.value = false

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (!form.value.name || !form.value.email || !form.value.message) {
      throw new Error('All fields are required')
    }

    showSuccess.value = true
    form.value = { name: '', email: '', message: '' }
  } catch (error) {
    showError.value = true
  } finally {
    submitting.value = false
  }
}
</script>
