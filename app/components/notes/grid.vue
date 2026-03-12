<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
    <slot>
      <div class="flex justify-center">
        <u-empty title="Пока нет ни одной заметки" variant="soft"/>
      </div>
    </slot>
  </div>
</template>

<script lang="ts" setup>
defineOptions({
  name: 'NotesWorkspaceGrid',
})
</script>
