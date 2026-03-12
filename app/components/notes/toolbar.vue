<template>
  <div class="px-6 py-4 bg-slate-100 rounded-xl">
    <u-button
      leading-icon="ph:plus"
      label="Создать заметку"
      @click="emit('create')"
    />
  </div>
</template>

<script lang="ts" setup>
defineOptions({
  name: 'NotesWorkspaceToolbar'
})

const emit = defineEmits<{
  (e: 'create'): void
}>()
</script>
