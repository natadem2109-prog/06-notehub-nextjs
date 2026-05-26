import axios from 'axios';
import type { Note } from '../types/note';

export interface CreateNoteData {
  title: string;
  content: string;
  tag: 'Todo' | 'Work' | 'Personal' | 'Meeting' | 'Shopping';
}

const token = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

const notesApi = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export const fetchNotes = async (page: number, search: string) => {
  const { data } = await notesApi.get<FetchNotesResponse>('/notes', {
    params: {
      page,
      search,
      perPage: 12,
    },
  });

  return data;
};

export const fetchNoteById = async (id: string) => {
  const { data } = await notesApi.get<Note>(`/notes/${id}`);
  return data;
};

export const deleteNote = async (id: string) => {
  const { data } = await notesApi.delete<Note>(`/notes/${id}`);
  return data;
};

export const createNote = async (note: CreateNoteData) => {
  const { data } = await notesApi.post<Note>('/notes', note);
  return data;
};
