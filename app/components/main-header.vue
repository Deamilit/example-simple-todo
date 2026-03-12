<template>
  <u-header :toggle="false" :ui="{ right: 'grow-0' }">
    <template #left>
      <div class="flex items-center gap-6">
        <nuxt-link to="/">
          <img
            src="/logo.png"
            alt="Логотип"
            class="h-10 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </nuxt-link>

        <u-breadcrumb
          :items="breadcrumbItems"
          aria-label="Навигация по разделам"
        />
      </div>
    </template>
  </u-header>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

const route = useRoute()
const notesStore = useNotesStore()

const breadcrumbOptions: Record<string, BreadcrumbItem[]> =
  {
    'note-create': [
      {
        label: 'Заметка',
        icon: 'ph:note',
      },
      {
        label: 'Создание',
        icon: 'ph:plus-circle',
      },
    ],
    'note-id': [
      {
        label: 'Заметка',
        icon: 'ph:note',
      },
      {
        label: 'Редактирование',
        icon: 'ph:pencil-line',
      },
      {
        label:
          notesStore.getNoteById(
            (route.params.id as string) ?? '',
          )?.title ?? '',
      },
    ],
  }

const breadcrumbItems = computed(() => {
  const items = breadcrumbOptions[String(route.name)]
  return items === undefined || route.name === 'index'
    ? []
    : ([
        {
          icon: 'ph:house',
          to: '/',
        },
        ...items,
      ] satisfies BreadcrumbItem[])
})
</script>
