<script setup lang="ts">
// Определение пропсов для таблицы
const props = defineProps<{
  data: any[]
  columns: {
    key: string
    label: string
    formatter?: (value: any, row: any) => string
  }[]
  loading?: boolean
}>()

// Генерация заголовков таблицы
const headers = computed(() => {
  return props.columns.map(column => ({
    key: column.key,
    label: column.label
  }))
})

// Форматирование значений ячеек
const formatCell = (column: any, value: any, row: any) => {
  if (column.formatter && typeof column.formatter === 'function') {
    return column.formatter(value, row)
  }
  return value
}
</script>

<template>
  <div class="overflow-x-auto">
    <table class="min-w-full divide-y divide-gray-200">
      <head class="bg-gray-50">
        <tr>
          <th 
            v-for="header in headers" 
            :key="header.key"
            scope="col" 
            class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
          >
            {{ header.label }}
          </th>
        </tr>
      </head>
      <body class="bg-white divide-y divide-gray-200">
        <tr v-for="(row, index) in data" :key="index" class="hover:bg-gray-50">
          <td 
            v-for="column in columns" 
            :key="column.key"
            class="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
          >
            {{ formatCell(column, row[column.key], row) }}
          </td>
        </tr>
        <tr v-if="data.length === 0">
          <td :colspan="columns.length" class="px-6 py-4 text-center text-sm text-gray-500">
            Нет данных
          </td>
        </tr>
      </body>
    </table>
    
    <!-- Индикатор загрузки -->
    <div v-if="loading" class="flex justify-center py-4">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>
  </div>
</template>