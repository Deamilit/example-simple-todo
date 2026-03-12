<template>
  <u-modal
    v-model:open="open"
    title="Удаление"
    :ui="{ footer: 'justify-end' }"
  >
    <slot></slot>

    <template #body>
      <p>Вы уверены, что хотите удалить?</p>
    </template>

    <template #footer="{ close }">
      <div class="flex gap-4">
        <u-button
          variant="outline"
          label="Отмена"
          @click="close"
        />

        <u-button
          color="error"
          leading-icon="ph:trash"
          label="Удалить"
          @click="onRemove()"
        />
      </div>
    </template>
  </u-modal>
</template>

<script lang="ts" setup>
const open = defineModel({ default: false })

const emit = defineEmits<{
  (e: 'remove'): void
}>()

const onRemove = () => {
  emit('remove')
  open.value = false
}
</script>
