import type { Note } from '../../types/note'
import css from './NoteList.module.css'

export interface NoteListProps {
  notes: Note[]
  onDelete: (id: string) => void
  isDeleting?: boolean
}

function NoteList({ notes, onDelete, isDeleting = false }: NoteListProps) {
  if (notes.length === 0) {
    return null
  }

  return (
    <ul className={css.list}>
      {notes.map((note) => (
        <li className={css.listItem} key={note.id}>
          <h2 className={css.title}>{note.title}</h2>
          <p className={css.content}>{note.content}</p>
          <div className={css.footer}>
            <span className={css.tag}>{note.tag}</span>
            <button
              className={css.button}
              type="button"
              disabled={isDeleting}
              onClick={() => onDelete(note.id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default NoteList