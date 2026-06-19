<template>
    <div class="page">
        <h1>Project Detail</h1>
        <span>Project Name: {{project.title}}</span><br>
        <span>Project Description: {{project.description}}</span><br>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
const route =useRoute()

const projects =ref([
    {
        id: 1,
        title: 'Vehicle Rental System',
        date: '2026-01-15',
        description: 'A full-stack vehicle rental application.'
    },
    {
        id: 2,
        title: 'Expense Tracker',
        date: '2026-03-10',
        description: 'Track daily income and expenses.'
    },
    {
        id: 3,
        title: 'E-Commerce Website',
        date: '2026-05-20',
        description: 'Online shopping platform using Vue and Laravel.'
    }
    
])

const project = projects.value.find(
    p => p.id === Number(route.params.id)
)
</script>

<style lang="scss" scoped>

</style>