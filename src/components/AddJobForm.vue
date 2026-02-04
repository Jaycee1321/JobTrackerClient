<template>
    <form @submit.prevent="addJob" class="mb-3 d-flex flex-column gap-2">
        <label>
            <span>Job Title:</span>
            <input
                v-model="title"
                class="form-control"
                placeholder="Enter job title..."
                required
            />
        </label>
        <label>
            <span>Company Name:</span>
            <input
                v-model="company"
                class="form-control"
                placeholder="Enter company..."
                required
            />
        </label>
        <label>
            <span>Location:</span>
            <input
                v-model="location"
                class="form-control"
                placeholder="Enter location..."
                required
            />
        </label>
        <label>
            <span>Status:</span>
            <select v-model="status" class="form-select" required>
                <option value="" selected disabled hidden>Choose status</option>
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
                placeholder="Enter notes..."
                required
            ></textarea>
        </label>

        <button class="btn btn-success" :disabled="isLoading || !isFormValid">
            {{ isLoading ? "Saving..." : "Save" }}
        </button>
    </form>
</template>

<script setup>
import { ref, watch } from "vue";
import api from "../api";
import { useRouter } from "vue-router";

const router = useRouter();

// form states
const title = ref("");
const company = ref("");
const location = ref("");
const status = ref("");
const notes = ref("");

const isFormValid = ref(false);
const isLoading = ref(false);

// Add a watch() hook to check the value of the input states.
// This watch() hook checks the values of the input states and enables/disables our button.
watch(
    [title, company, location, status, notes],
    ([newTitle, newCompany, newLocation, newStatus, newNotes]) => {
        isFormValid.value =
            newTitle !== "" &&
            newCompany !== "" &&
            newLocation !== "" &&
            newStatus !== "" &&
            newNotes !== "";
    },
    { immediate: true }
);

const addJob = async () => {
    try {
        isLoading.value = true;

        const res = await api.post("/jobs", { 
            title: title.value,
            company: company.value,
            location: location.value,
            status: status.value,
            notes: notes.value,
        });

        // Clear the form
        title.value = "";
        company.value = "";
        location.value = "";
        status.value = "";
        notes.value = "";
        
        isLoading.value = false;

        // Navigate to the home page after adding the job
        router.push("/");

    } catch (error) {
        console.error("Failed to add job:", error);
    }
};

</script>
