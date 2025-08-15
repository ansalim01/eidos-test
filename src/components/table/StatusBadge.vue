<template>
    <span class="badge" :class="variantClass">{{ label }}</span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    status: { type: String, required: true }
})

const map = {
    planned: { label: 'Запланировано', class: 'badge--planned' },
    running: { label: 'Идёт', class: 'badge--running' },
    completed: { label: 'Завершено', class: 'badge--completed' },
    canceled: { label: 'Отменено', class: 'badge--canceled' }
}

const label = computed(() => (map[props.status]?.label ?? props.status))
const variantClass = computed(() => (map[props.status]?.class ?? ''))
</script>

<style scoped>
.badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
}

.badge--planned {
    background: #dce8ff;
    color: #2f5fd1;
}

.badge--running {
    background: #fdebd2;
    color: #9a5a00;
}

.badge--completed {
    background: #e2f3e6;
    color: #2f7d3c;
}

.badge--canceled {
    background: #f9e0e0;
    color: #b3261e;
}
</style>