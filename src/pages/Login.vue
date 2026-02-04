<template>
  <div class="container d-flex justify-content-center align-items-center" style="min-height: 100vh;">
    <div class="card p-4" style="width: 100%; max-width: 400px;">

      <h4 class="mb-3 text-center">{{ isRegister ? 'Register' : 'Login' }}</h4>

      <form @submit.prevent="submit">
        <input type="email" v-model="form.email" class="form-control mb-2" placeholder="Email" />
        <input type="password" v-model="form.password" class="form-control mb-3" placeholder="Password" />
        <button class="btn btn-success w-100">{{ isRegister ? 'Register' : 'Login' }}</button>
      </form>

      <div class="mt-3 text-center">
        <button class="btn btn-link text-success" @click="isRegister = !isRegister">
          {{ isRegister ? 'Already have an account?' : 'Need an account?' }}
        </button>
      </div>

      <p class="text-danger text-center" v-if="error">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
import { useUserStore } from '../stores/user'

const router = useRouter()
const user = useUserStore()

const isRegister = ref(false)
const form = ref({ email: '', password: '' })
const error = ref('')

const submit = async () => {
  error.value = ''
  try {
    const route = isRegister.value ? 'register' : 'login'
    const res = await api.post(`/auth/${route}`, form.value)
    user.setToken(res.data.token)
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.error || 'Something went wrong'
  }
}

onMounted(() => {
  if (user.token) {
    router.push('/')
  } 
})
</script>
