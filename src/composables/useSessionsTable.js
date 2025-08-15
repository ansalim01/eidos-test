import { ref, computed } from 'vue'

export function useSessionsTable(rows, {
  search, page, pageSize,
  defaultSort = { column: 'start', order: 'desc' }
} = {}) {
    const sort = ref({ ...defaultSort })

  const norm = (s = '') =>
    s.toString().toLowerCase().replace(/\s+/g, ' ').replace(/ё/g, 'е').trim()

  const filtered = computed(() => {
    const q = norm(search?.value ?? '')
    if (!q) return rows.value
    return rows.value.filter(s => norm(s.module).includes(q))
  })

  const sorted = computed(() => {
    const arr = [...filtered.value]
    const { column, order } = sort.value
    const dir = order === 'asc' ? 1 : -1

    arr.sort((a, b) => {
      let av = a[column], bv = b[column]
      if (column === 'start' || column === 'end') {
        av = new Date(av).getTime()
        bv = new Date(bv).getTime()
      }
      if (typeof av === 'string' && typeof bv === 'string') {
        return av.localeCompare(bv, 'ru') * dir
      }
      if (av < bv) return -1 * dir
      if (av > bv) return  1 * dir
      return 0
    })
    return arr
  })

  const pageCount = computed(() => Math.max(1, Math.ceil(sorted.value.length / pageSize.value)))
  const currentPage = computed(() => Math.min(Math.max(page.value, 1), pageCount.value))

  const pagedData = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    return sorted.value.slice(start, start + pageSize.value)
  })

  const pagesToShow = computed(() => {
    const total = pageCount.value
    const cur   = currentPage.value
    const delta = 1
    const keep = []
    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= cur - delta && i <= cur + delta)) keep.push(i)
    }
    const out = []
    let prev = 0
    for (const p of keep) {
      if (prev && p - prev > 1) out.push('…')
      out.push(p)
      prev = p
    }
    return out
  })

  function toggleSort(column) {
    if (sort.value.column !== column) sort.value = { column, order: 'asc' }
    else sort.value.order = sort.value.order === 'asc' ? 'desc' : 'asc'
  }

  return { sort, filtered, sorted, pageCount, currentPage, pagedData, pagesToShow, toggleSort }
}
