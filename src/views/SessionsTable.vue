<template>
    <div class="page">
        <div class="topbar">
            <div class="title">Учебные сессии</div>
            <div class="actions">
                <div class="search">
                    <SearchIcon width="24" color="grey" />
                    <input v-model="search" type="text" placeholder="Поиск по модулю" />
                </div>

                <button class="icon-btn" title="Фильтр">
                    <FilterIcon width="24" color="grey" />
                </button>
                <button class="icon-btn" title="Сортировка">
                    <ThreeStripesIcon width="24" color="grey" />
                </button>
                <MyButton>Создать</MyButton>
            </div>
        </div>

        <div class="card">
            <div class="table-wrap">
                <table class="table">
                    <thead>
                        <tr>
                            <SortHeader :min-width="205" :active="sort.column === 'start'" :order="sort.order"
                                @toggle="toggleSort('start')">
                                Дата и время
                            </SortHeader>

                            <th style="min-width:140px">Статус</th>
                            <th style="min-width:520px">Название учебного модуля</th>
                            <th style="min-width:140px">Тип сессии</th>
                            <th style="min-width:280px">Комната</th>
                            <th style="min-width:220px">Группа</th>
                        </tr>
                    </thead>

                    <tbody v-if="pagedData.length">
                        <tr v-for="row in pagedData" :key="row.id + '|' + row.start">
                            <td class="nowrap">{{ fmtDateRange(row.start, row.end) }}</td>
                            <td>
                                <StatusBadge :status="row.status.name" />
                            </td>
                            <td class="ellipsis" :title="row.module">{{ row.module }}</td>
                            <td class="nowrap">{{ typeMap[row.type.name] }}</td>
                            <td class="ellipsis" :title="row.rooms.map(r => r.name).join(', ')">
                                {{row.rooms.map(r => r.name).join(', ')}}
                            </td>
                            <td class="nowrap">{{row.groups.map(g => g.name).join(', ')}}</td>
                        </tr>
                    </tbody>

                    <tbody v-else>
                        <tr>
                            <td colspan="6" style="padding:16px; color:#7a859a;">Ничего не найдено</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <Pagination v-model="page" :page-count="pageCount" :pages-to-show="pagesToShow" />
        </div>
    </div>
</template>

<script setup>
import FilterIcon from '@/icons/FilterIcon.vue'
import SearchIcon from '@/icons/SearchIcon.vue'
import ThreeStripesIcon from '@/icons/ThreeStripesIcon.vue'
import MyButton from '@/components/MyButton.vue'

import SortHeader from '@/components/table/SortHeader.vue'
import StatusBadge from '@/components/table/StatusBadge.vue'
import Pagination from '@/components/table/Pagination.vue'

import { ref, computed } from 'vue'
import { useSessionsTable } from '@/composables/useSessionsTable'
import sessionsData from '@/assets/data.json'

const search = ref('')
const page = ref(1)
const pageSize = ref(10)

const typeMap = {
    accreditation: 'Аккредитация',
    lesson: 'Урок',
    examination: 'Экзамен'
}

const rows = computed(() => sessionsData.sessions)

const { sort, pagedData, pageCount, pagesToShow, toggleSort } =
    useSessionsTable(rows, { search, page, pageSize, defaultSort: { column: 'start', order: 'desc' } })

function fmtDateRange(start, end) {
    const s = new Date(start), e = new Date(end)
    const t = (d) => d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    return `${s.toLocaleDateString('ru-RU')}, ${t(s)}–${t(e)}`
}
</script>

<style scoped lang="scss">
.page {
    display: flex;
    flex-direction: column;
    gap: 12px;
    height: 100%;
    min-height: 0;
    background: #fff;
    border: 1px solid #e7e9ef;
    border-radius: 12px;
}

.topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.title {
    font-size: 20px;
    font-weight: 700;
    color: #1f2430;
}

.actions {
    display: flex;
    align-items: center;
    gap: 8px;
}

.search {
    position: relative;
    width: 280px;
    height: 36px;
    background: #fff;
    border: 1px solid #e4e7ee;
    border-radius: 10px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.search input {
    width: 100%;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    color: #1f2430;
    font-size: 14px;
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

.card {
    padding: 8px 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
    height: 100%;
}

.table-wrap {
    flex: 1;
    min-height: 0;
    overflow: auto;
    border-radius: 10px;
}

.table {
    width: 100%;
    min-width: 1320px;
    border-collapse: separate;
    border-spacing: 0;
    font-size: 14px;
    color: #1f2430;
}

thead th {
    position: sticky;
    top: 0;
    z-index: 1;
    background: #f6f8fb;
    color: #3a3f55;
    font-weight: 700;
    text-align: left;
    padding: 12px 16px;
    border-bottom: 1px solid #eceef3;
}

tbody td {
    padding: 12px 16px;
    border-bottom: 1px solid #f0f2f6;
}

tbody tr:nth-child(odd) {
    background: #fafbfc;
}

tbody tr:hover {
    background: #f9fbff;
}

.nowrap {
    white-space: nowrap;
}

.ellipsis {
    max-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
</style>