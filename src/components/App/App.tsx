import { useState, type ChangeEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useDebouncedCallback } from 'use-debounce'
import css from './App.module.css'
import SearchBox from '../SearchBox/SearchBox'
import Pagination from '../Pagination/Pagination'
import NoteList from '../NoteList/NoteList'
import Modal from '../Modal/Modal'
import NoteForm from '../NoteForm/NoteForm'
import {
  createNote,
  deleteNote,
  fetchNotes,
} from '../../services/noteService'
import type { NewNote } from '../../types/note'

const PER_PAGE = 12

function App() {
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const queryClient = useQueryClient()

  const notesQuery = useQuery({
    queryKey: ['notes', page, search],
    queryFn: () =>
      fetchNotes({
        page,
        perPage: PER_PAGE,
        search: search || undefined,
      }),
  })

  const createMutation = useMutation({
    mutationFn: (note: NewNote) => createNote(note),
    onSuccess: () => {
      setIsModalOpen(false)
      setPage(1)
      void queryClient.invalidateQueries({ queryKey: ['notes'] })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['notes'] })
    },
  })

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setSearch(value)
    setPage(1)
  }, 300)

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setSearchInput(value)
    debouncedSearch(value)
  }

  const handleCreate = (values: NewNote) => {
    createMutation.mutate(values)
  }

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id)
  }

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchInput} onChange={handleSearchChange} />
        <Pagination
          pageCount={notesQuery.data?.totalPages ?? 0}
          currentPage={page}
          onPageChange={setPage}
        />
        <button
          className={css.button}
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          Create note +
        </button>
      </header>

      {notesQuery.isPending && <p>Loading notes...</p>}
      {notesQuery.isError && <p>Could not load notes.</p>}
      {notesQuery.data && (
        <NoteList
          notes={notesQuery.data.notes}
          onDelete={handleDelete}
          isDeleting={deleteMutation.isPending}
        />
      )}
      {createMutation.isError && <p>Could not create note.</p>}
      {deleteMutation.isError && <p>Could not delete note.</p>}

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <NoteForm
            onSubmit={handleCreate}
            onCancel={() => setIsModalOpen(false)}
            isSubmitting={createMutation.isPending}
          />
        </Modal>
      )}
    </div>
  )
}

export default App
