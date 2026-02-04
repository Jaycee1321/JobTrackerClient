<template>
    <div id="edit-job" class="mx-auto my-5 px-2">
        <h1 class="text-center">Edit Job</h1>
        <div class="d-flex justify-content-end">
            <RouterLink to="/" class="btn btn-sm btn-dark mb-3">Go back</RouterLink>
        </div>
        <EditJobForm :id="id"/>
    </div>
</template>

<script setup>
import EditJobForm from "@/components/EditJobForm.vue";
import { useUserStore } from "@/stores/user";
import { onMounted } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";

const user = useUserStore()
const router = useRouter()

// To get the id from the route
const route = useRoute();
const id = route.params.id;


onMounted(() => {
  // Check if the user is logged in. If not, redirect to the login page.
  if (!user.token) {
    router.push('/login')
  } 
})

</script>

<style scoped>
#edit-job {
    max-width: 600px;
}
</style>
