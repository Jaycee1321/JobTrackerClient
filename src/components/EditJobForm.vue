<template>
    <form @submit.prevent="updateJob" class="mb-3 d-flex flex-column gap-2">
        <label>
            <span>Job Title:</span>
            <input v-model="title" class="form-control" placeholder="Loading..." required />
        </label>
        <label>
            <span>Company Name:</span>
            <input v-model="company" class="form-control" placeholder="Loading..." required />
        </label>
        <label>
            <span>Location:</span>
            <input v-model="location" class="form-control" placeholder="Loading..." required />
        </label>
        <label>
            <span>Status:</span>
            <select v-model="status" class="form-select" required>
                <option value="" disabled hidden>Choose status</option>
                <option value="application submitted">Application Submitted</option>
                <option value="interview">Interview</option>
                <option value="rejected">Rejected</option>
                <option value="accepted">Accepted</option>
            </select>
        </label>
        <label>
            <span>Notes:</span>
            <textarea
                v-model="notes"
                class="form-control"
                placeholder="Loading..."
                required
            ></textarea>
        </label>

        <button type="submit" class="btn btn-success" :disabled="isLoading || !isFormValid">
            {{ isLoading ? "Saving..." : "Update" }}
        </button>

        <button type="button" class="btn btn-danger" :disabled="isLoading" @click="deleteJob">
            {{ isLoading ? "Deleting..." : "Delete Job" }}
        </button>
    </form>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import api from "../api";
import { useRouter } from "vue-router";

const router = useRouter()

const props = defineProps({
    id: {
        type: [String, Number],
        required: true,
    }
});

// form states
const title = ref("");
const company = ref("");
const location = ref("");
const status = ref("");
const notes = ref("");

const isLoading = ref(false);
const isFormValid = ref(false);

const fetchJob = async () => {
    isLoading.value = true;
    try {
        const response = await api.get(`/jobs/${props.id}`);
        title.value = response.data.title;
        company.value = response.data.company;
        location.value = response.data.location;
        status.value = response.data.status;
        notes.value = response.data.notes;
    } catch (error) {
        console.error("Failed to fetch job:", error);
        // You may want to handle this with a message or redirect
    } finally {
        isLoading.value = false;
    }
};

const updateJob = async () => {
    isLoading.value = true;
    try {
        await api.put(`/jobs/${props.id}`, { 
            title: title.value,
            company: company.value,
            location: location.value,
            status: status.value,
            notes: notes.value,
        });

        router.push("/");

    } catch (error) {
        console.error("Failed to update job:", error);
        // handle errors as needed
    } finally {
        isLoading.value = false;
    }
};



const deleteJob = async () => {
    isLoading.value = true;

    try {
        const alert = confirm('Are you sure you want to delete this job?')
        if (!alert) {
            isLoading.value = false;
            return
        }
        await api.delete(`/jobs/${props.id}`);
        router.push("/");

    } catch (error) {
        console.error("Failed to update job:", error);
        // handle errors as needed
    } finally {
        isLoading.value = false;
    }
}

// Add a watch() hook to check the value of the input states.
// This watch() hook checks the values of the input states and enables/disables our button.
watch(
    [title, company, location, status, notes],
    ([newTitle, newCompany, newLocation, newStatus, newNotes]) => {

        // Check if all input states have values
        isFormValid.value =
            newTitle !== "" &&
            newCompany !== "" &&
            newLocation !== "" &&
            newStatus !== "" &&
            newNotes !== "";
    },
    // Run the watch() hook immediately after the component is mounted
    { immediate: true } 
);

onMounted(() => {
    fetchJob();
});
</script>
