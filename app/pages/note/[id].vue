<template>
  <note-edit
    v-if="form !== undefined"
    v-model="form"
    v-model:mode="mode"
    @remove="onRemove()"
    @reject="sync()"
    @save="onSave()"
  />
  <!-- TODO handle empty -->
  <div v-else></div>
</template>

<script lang="ts" setup>
import { useCloned } from '@vueuse/core'

import NoteEdit from '~/components/notes/note-edit.vue'

definePageMeta({
  layout: 'edit-mode',
})

const router = useRouter()
const route = useRoute()
const noteId = route.params.id as string
const notesStore = useNotesStore()
const note = computed(() => notesStore.getNoteById(noteId))

const mode = ref<'view' | 'edit'>('view')

const { cloned: form, sync } = useCloned(note)

const onRemove = () => {
  notesStore.removeNoteById(noteId)
  router.push('/')
}

const onSave = () => {
  if (!form.value) return
  notesStore.updateNote(form.value)
  router.push('/')
}
</script>
