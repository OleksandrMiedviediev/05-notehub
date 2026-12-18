import axios, { type AxiosResponse } from 'axios'
import type { NewNote, Note } from '../types/note'

export interface FetchNotesParams {
  page: number
  perPage: number
  search?: string
}

export interface FetchNotesResponse {
  notes: Note[]
  totalPages: number
  totalResults?: number
}

export interface CreateNoteResponse {
  note: Note
}

export interface DeleteNoteResponse {
  note: Note
}

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
  },
})

export async function fetchNotes(
  params: FetchNotesParams,
): Promise<FetchNotesResponse> {
  const response: AxiosResponse<FetchNotesResponse> = await api.get('/notes', {
    params,
  })
  return response.data
}

export async function createNote(note: NewNote): Promise<Note> {
  const response: AxiosResponse<CreateNoteResponse | Note> =
    await api.post('/notes', note)
  return 'note' in response.data ? response.data.note : response.data
}

export async function deleteNote(id: string): Promise<Note> {
  const response: AxiosResponse<DeleteNoteResponse | Note> =
    await api.delete(`/notes/${id}`)
  return 'note' in response.data ? response.data.note : response.data
}
