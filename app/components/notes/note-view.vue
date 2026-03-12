<template>
  <u-card variant="soft" class="max-w-100" :ui="{ footer: 'flex justify-end' }">
    <template #header>
      <div class="flex justify-between items-center gap-1">
        <h3 class="font-meduim">{{ props.title }}</h3>

        <u-dropdown-menu :items="actionsList">
          <u-icon
            name="ph:dots-three-outline-vertical-fill"
          />
        </u-dropdown-menu>
      </div>
    </template>

    <div
      class="mask-[linear-gradient(to_bottom,black_calc(100%-40px),transparent)] overflow-hidden h-18"
    >
      <u-checkbox-group
        :model-value="checkedItems"
        :items="items"
      />
    </div>

    <template #footer>
      <span v-if="props.date" class="text-sm text-muted">{{
        formatDate(props.date)
      }}</span>
    </template>
  </u-card>
</template>

<script lang="ts" setup>
import type { DropdownMenuItem } from '@nuxt/ui'

import type { CheckItem } from '~/stores/notes'

defineOptions({
  name: 'NotesWorkspaceViewCard',
})

interface Props {
  title: string
  date?: string | null
  checklist?: CheckItem[]
}
const props = withDefaults(defineProps<Props>(), {
  checklist: () => [],
  date: null,
})

const emit = defineEmits<{
  (e: 'remove'): void
}>()

const items = computed(() =>
  props.checklist.map((x) => x.label),
)
const checkedItems = computed(() =>
  props.checklist
    .filter((x) => x.checked)
    .map((x) => x.label),
)

const actionsList = ref([
  {
    label: 'Удалить',
    icon: 'ph:trash',
    color: 'error' as const,
    onSelect: () => emit('remove'),
  },
] satisfies DropdownMenuItem[])
</script>
