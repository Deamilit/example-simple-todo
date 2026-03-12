<template>
  <u-card variant="soft">
    <template #header>
      <div class="flex justify-between items-center gap-1 flex-wrap">
        <h3 v-if="mode === 'view'">
          {{ data.title }}
        </h3>
        <u-input
          v-else-if="mode === 'edit'"
          v-model="data.title"
          placeholder="Название списка"
          class="min-w-20"
        />

        <div class="flex items-center gap-3">
          <div v-if="mode === 'edit'" class="flex items-center gap-2">
            <u-button
              leading-icon="ph:arrow-arc-left-bold"
              color="neutral"
              variant="subtle"
              :disabled="!canUndo"
              size="sm"
              @click="undo"
            />
            <u-button
              leading-icon="ph:arrow-arc-right-bold"
              color="neutral"
              variant="subtle"
              :disabled="!canRedo"
              size="sm"
              @click="redo"
            />
          </div>

          <u-button
            v-if="!props.creation && mode === 'view'"
            leading-icon="ph:pencil-simple-line"
            label="Изменить"
            @click="mode = 'edit'"
          />
          <u-tooltip
            v-if="mode === 'edit'"
            :disabled="isValid"
            text="Нельзя оставлять пустые поля"
          >
            <u-button
              v-if="mode === 'edit'"
              leading-icon="ph:floppy-disk"
              label="Сохранить"
              :disabled="!isValid"
              @click="emit('save')"
            />
          </u-tooltip>

          <u-dropdown-menu :items="actionsList">
            <u-icon
              name="ph:dots-three-outline-vertical-fill"
            />
          </u-dropdown-menu>

          <!-- Modals -->
          <confirm-deletion
            v-model="deletionModal"
            @remove="emit('remove')"
          />
          <confirm-rejection
            v-model="rejectionModal"
            @reject="emit('reject')"
          />
        </div>
      </div>
    </template>

    <div class="flex flex-col gap-6">
      <u-empty
        v-if="checkboxItems.length === 0"
        variant="naked"
        :description="
          mode === 'edit'
            ? 'Начните добавлять элементы'
            : undefined
        "
        title="Нет ни одного элемента"
      />

      <u-checkbox-group
        v-else
        :model-value="checkedItems"
        :items="checkboxItems"
        :disabled="mode !== 'edit'"
        value-key="value"
        @update:model-value="onCheckboxUpdate"
        :ui="{
          item: 'items-center',
        }"
      >
        <template #label="{ item }">
          <div class="flex items-center gap-3">
            <!-- Label -->
            <span
              v-if="mode === 'view'"
              class="min-w-150"
              >{{ item.label }}</span
            >
            <u-input
              v-else-if="mode === 'edit'"
              :model-value="item.label"
              placeholder="Название пункта"
              @update:model-value="
                onItemLabelUpdate(item.value, $event)
              "
            />

            <!-- Remove -->
            <confirm-deletion
              @remove="onItemRemove(item.value)"
            >
              <u-button
                variant="ghost"
                leading-icon="ph:trash"
                color="error"
            /></confirm-deletion>
          </div>
        </template>
      </u-checkbox-group>

      <u-button
        v-if="mode === 'edit'"
        leading-icon="ph:plus"
        label="Добавить"
        class="self-center"
        @click="onItemAdd()"
      />
    </div>
  </u-card>
</template>

<script lang="ts" setup>
import {
  useMagicKeys,
  whenever,
  useDebouncedRefHistory,
} from '@vueuse/core'
import { nanoid } from 'nanoid'
import * as z from 'zod'
import type { DropdownMenuItem } from '@nuxt/ui'

defineOptions({
  name: 'NoteEdit',
})

interface Props {
  creation?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  creation: false,
})

const emit = defineEmits<{
  (e: 'remove'): void
  (e: 'reject'): void
  (e: 'save'): void
}>()

const schema = z.object({
  title: z.string().nonempty(),
  checklist: z.array(
    z.object({
      id: z.string().nonempty(),
      label: z.string().nonempty(),
      checked: z.boolean(),
    }),
  ),
})

type Data = z.output<typeof schema>
type ChecklistItem = Data['checklist'][number]

const data = defineModel<Data>({ required: true })
const mode = defineModel<'view' | 'edit'>('mode', {
  default: 'view',
})

const isValid = computed(
  () => schema.safeParse(data.value).success,
)

const checklist = computed({
  get: () => data.value.checklist,
  set: (xs) => (data.value.checklist = xs),
})

const { undo, redo, canUndo, canRedo } =
  useHistory(checklist)
const {
  checkboxItems,
  checkedItems,
  onCheckboxUpdate,
  onItemLabelUpdate,
} = useCheckboxGroupAdapter(checklist)
const { onItemAdd, onItemRemove } = useItemCRUD(checklist)

const deletionModal = ref(false)
const rejectionModal = ref(false)
const actionsList = computed(() => {
  const list = []

  if (!props.creation) {
    list.push({
      label: 'Удалить',
      icon: 'ph:trash',
      color: 'error' as const,
      onSelect: () => (deletionModal.value = true),
    })
  }

  if (mode.value === 'edit') {
    list.push({
      label: 'Сбросить изменения',
      icon: 'ph:broom',
      onSelect: () => (rejectionModal.value = true),
    })
  }

  return list satisfies DropdownMenuItem[]
})

function useHistory<T>(data: Ref<T>) {
  const { ctrl_z, ctrl_shift_z, shift } = useMagicKeys()

  const { undo, redo, canUndo, canRedo } =
    useDebouncedRefHistory(data, {
      deep: true,
      capacity: 20,
      debounce: 100,
    })

  whenever(
    () => ctrl_z?.value && !shift?.value,
    () => undo(),
  )
  whenever(
    () => ctrl_shift_z?.value,
    () => redo(),
  )

  return { undo, redo, canUndo, canRedo }
}

// TODO more actions
function useItemCRUD(items: Ref<ChecklistItem[]>) {
  const onItemAdd = () => {
    items.value.push({
      id: nanoid(),
      label: '',
      checked: false,
    })
  }

  const onItemRemove = (id: string) => {
    const itemIndex = items.value.findIndex(
      (x) => x.id === id,
    )
    if (itemIndex === -1) return
    items.value.splice(itemIndex, 1)
  }

  return { onItemAdd, onItemRemove }
}

function useCheckboxGroupAdapter(
  items: Ref<ChecklistItem[]>,
) {
  const checkboxItems = computed(() =>
    items.value.map((x) => ({
      label: x.label,
      value: x.id,
    })),
  )
  const checkedItems = computed(() =>
    items.value.filter((x) => x.checked).map((x) => x.id),
  )

  const onCheckboxUpdate = (xs: string[]) =>
    items.value.forEach(
      (x) => (x.checked = xs.includes(x.id)),
    )

  const onItemLabelUpdate = (id: string, label: string) => {
    const item = items.value.find((x) => x.id === id)
    if (!item) return
    item.label = label
  }

  return {
    checkboxItems,
    checkedItems,
    onCheckboxUpdate,
    onItemLabelUpdate,
  }
}
</script>
