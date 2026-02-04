<template>
    <div id="add-job" class="mx-auto my-5 px-2">
        <h1 class="text-center">Add New Job</h1>
        <div class="d-flex justify-content-end">
            <RouterLink to="/" class="btn btn-sm btn-dark mb-3">Go back</RouterLink>
        </div>
        <AddJobForm />
    </div>
</template>

<script setup>
import AddJobForm from '@/components/AddJobForm.vue';
import { useUserStore } from '@/stores/user';
import { onMounted } from 'vue';
import { RouterLink, useRouter } from 'vue-router';

const user = useUserStore()
const router = useRouter()



onMounted(() => {
  // Check if the user is logged in. If not, redirect to the login page.
  if (!user.token) {
    router.push('/login')
  } 
})

</script>

<style scoped>
  #add-job {
    max-width: 600px;
  }

</style>