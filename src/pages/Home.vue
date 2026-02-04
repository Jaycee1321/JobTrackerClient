<template>
  <div id="home" class="container py-5">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="text-success fw-bold">My Job Tracker - Vue</h2>
      <button class="btn btn-outline-danger btn-sm rounded-pill px-3 " @click="logout">Logout</button>
    </div>
    <RouterLink to="/addJob" class="btn btn-success d-block py-2 fs-4">Add New Job</RouterLink>
    <hr>

    <!-- Loading State -->
    <div v-if="isLoading"  class="text-center my-5 py-5">
      <div class="spinner-border text-warning" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!jobs.length && !isLoading">
      <h5 class="text-center">No Jobs.</h5>
    </div>

    
    <div v-if="!isLoading">
      <div class="card p-4 mb-2" v-for="job in jobs" :key="job._id">
        <JobCard :job="job"/>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import { useUserStore } from '../stores/user'
import { RouterLink, useRouter } from 'vue-router'
import JobCard from '@/components/JobCard.vue'

const user = useUserStore()
const router = useRouter()

const jobs = ref([])
const isLoading = ref(false)

const fetchTodos = async () => {
  isLoading.value = true
  const res = await api.get('/jobs')
  jobs.value = res.data
  isLoading.value = false
}

const logout = () => {
  user.clearToken()
  router.push('/login')
}

onMounted(() => {
  // Check if the user is logged in. If not, redirect to the login page.
  if (!user.token) {
    router.push('/login')
  } else {
    fetchTodos()
  }
})
</script>


<style scoped>
  #home{
    max-width: 600px;
  }

</style>