<template>
  <div class="flex flex-col gap-2">
    <notes-toolbar @create="router.push('/note/create')" />

    <notes-grid class="pt-10">
      <nuxt-link
        v-for="card in notesStore.notes"
        :key="card.id"
        :to="{ name: 'note-id', params: { id: card.id } }"
      >
        <note-card
          :title="card.title"
          :date="card.date"
          :checklist="card.checklist"
          @remove="noteIdDeletionConfirmation = card.id"
          class="transition-transform duration-200 hover:scale-101"
        />
      </nuxt-link>
    </notes-grid>
  </div>

  <confirm-deletion
    v-model="deletionModal"
    @remove="onNoteRemove"
  />
</template>

<script lang="ts" setup>
import NotesToolbar from '~/components/notes/toolbar.vue'
import NotesGrid from '~/components/notes/grid.vue'
import NoteCard from '~/components/notes/note-view.vue'

const notesStore = useNotesStore()
const router = useRouter()

const deletionModal = ref(false)
const noteIdDeletionConfirmation = ref<null | string>(null)

watch(noteIdDeletionConfirmation, (x) => {
  deletionModal.value = x !== null
})

const onNoteRemove = () => {
  if (!noteIdDeletionConfirmation.value) return
  notesStore.removeNoteById(
    noteIdDeletionConfirmation.value,
  )
  noteIdDeletionConfirmation.value = null
}
</script>
