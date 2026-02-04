<template>
    <div class="d-flex justify-content-between align-items-center">

        <div>
            <h4 class="fw-bolder">{{ job.title }}</h4>
            <h5>{{ job.company }}</h5>
            <h6 class="text-muted">{{ job.location }}</h6>
            <span :class="badgeColor(job.status)">{{ job.status }}</span>
            <span class="d-block mt-3">Notes: {{ job.notes }}</span>
        </div>
        
        <RouterLink :to="`/editJob/${job._id}`" class="btn btn-sm btn-success">
            Edit
        </RouterLink> 
        
    </div>
</template>

<script setup>
import { defineProps } from 'vue';
import { RouterLink } from 'vue-router';

// define the props for this component named "job".
defineProps({
    job: Object
})

// function to add className to span based on the job status
const badgeColor = (status) => {
    switch (status) {
        case 'application submitted':
            return 'badge bg-secondary';
        case 'interview':
            return 'badge bg-primary';
        case 'rejected':
            return 'badge bg-danger';
        case 'accepted':
            return 'badge bg-success';
        default:
            return 'badge bg-secondary';
    }
}

</script>