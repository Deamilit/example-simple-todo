<template>
  <u-modal
    v-model:open="open"
    title="Сброс изменений"
    :ui="{ footer: 'justify-end' }"
  >
    <slot></slot>

    <template #body>
      <p>Вы уверены, что хотите сбросить изменения?</p>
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
          leading-icon="ph:broom"
          label="Сбросить"
          @click="onReject()"
        />
      </div>
    </template>
  </u-modal>
</template>

<script lang="ts" setup>
const open = defineModel({ default: false })

const emit = defineEmits<{
  (e: 'reject'): void
}>()

const onReject = () => {
  emit('reject')
  open.value = false
}
</script>
