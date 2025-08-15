<template>
    <div class="pager">
        <button class="icon-btn" :disabled="modelValue <= 1"
            @click="$emit('update:modelValue', modelValue - 1)">‹</button>

        <div class="pages">
            <button v-for="p in pagesToShow" :key="String(p)" class="page-btn" :class="{ active: p === modelValue }"
                :disabled="p === '…'" @click="p !== '…' && $emit('update:modelValue', p)">{{ p }}</button>
        </div>

        <button class="icon-btn" :disabled="modelValue >= pageCount"
            @click="$emit('update:modelValue', modelValue + 1)">›</button>
    </div>
</template>

<script setup>
defineProps({
    modelValue: { type: Number, required: true },
    pageCount: { type: Number, required: true },
    pagesToShow: { type: Array, required: true }
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.pager {
    display: flex;
    align-items: center;
    gap: 8px;
    justify-content: flex-start;
    padding: 4px 4px 0;
}

.pages {
    display: flex;
    gap: 4px;
}

.icon-btn {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    border: 1px solid #e4e7ee;
    background: #fff;
    display: grid;
    place-items: center;
}

.page-btn {
    min-width: 32px;
    height: 32px;
    padding: 0 8px;
    border-radius: 8px;
    border: 1px solid #e4e7ee;
    background: #fff;
}

.page-btn.active {
    background: #e8f0fe;
    border-color: #a7c4ff;
    color: #1f4dd8;
    font-weight: 700;
}
</style>