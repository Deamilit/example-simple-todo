<template>
  <note-edit
    v-model="form"
    mode="edit"
    creation
    @save="onSave"
    @reject="router.push('/')"
  />
</template>

<script lang="ts" setup>
import NoteEdit from '~/components/notes/note-edit.vue'

definePageMeta({
  layout: 'edit-mode',
})

const router = useRouter()

const notesStore = useNotesStore()

const form = ref<NoteDraft>({
  title: '',
  checklist: [],
})

const onSave = () => {
  notesStore.addNote(form.value)
  router.push('/')
}
</script>
