import { nanoid } from 'nanoid'

export type CheckItem = {
  id: string
  checked: boolean
  label: string
}

type NoteBase = {
  title: string
  checklist: CheckItem[]
}
export type NoteDraft = NoteBase
export type Note = NoteBase & { id: string; date: string }

export const useNotesStore = defineStore(
  'notes',
  () => {
    const notes = ref<Note[]>([])

    const getNoteIndexById = (id: string) =>
      notes.value.findIndex((n) => n.id === id)

    const getNoteById = (id: string) =>
      notes.value.find((n) => n.id === id)

    const removeNoteById = (id: string) => {
      const index = getNoteIndexById(id)
      if (index === -1) return
      notes.value.splice(index, 1)
    }

    const addNote = (x: NoteBase) => {
      notes.value.push({
        id: nanoid(),
        date: new Date().toISOString(),
        ...x,
      })
    }

    const updateNote = (x: Note) => {
      const index = getNoteIndexById(x.id)
      if (index === -1) return
      notes.value[index] = x
    }

    return { notes, getNoteById, removeNoteById, addNote, updateNote }
  },
  { persist: true },
)
