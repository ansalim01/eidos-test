<template>
    <th :style="{ minWidth: minWidth ? minWidth + 'px' : undefined }">
        <div class="th__inner" :class="{ clickable: true }" @click="$emit('toggle')"
            :aria-sort="active ? (order === 'asc' ? 'ascending' : 'descending') : 'none'">
            <slot />
            <SortIcon width="16" :style="{
                transform: `rotate(${active && order === 'desc' ? 180 : 0}deg)`,
                opacity: active ? 1 : 0.4,
                transition: 'transform .2s ease, opacity .2s ease'
            }" />
        </div>
    </th>
</template>

<script setup>
import SortIcon from '@/icons/SortIcon.vue'

defineProps({
    minWidth: { type: Number, default: 0 },
    active: { type: Boolean, default: false },
    order: { type: String, default: 'desc' }
})
defineEmits(['toggle'])
</script>

<style scoped>
.th__inner {
    display: flex;
    align-items: center;
    gap: 6px;
    user-select: none;
}

.clickable {
    cursor: pointer;
}
</style>