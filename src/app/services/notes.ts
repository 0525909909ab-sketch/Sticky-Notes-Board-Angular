import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Note } from '../models/note.model';

const DEFAULT_COLOR = '#FFEB3B';
const DEFAULT_X = 40;
const DEFAULT_Y = 40;
const STORAGE_KEY = 'guynotes-notes';

@Injectable({
  providedIn: 'root'
})
export class Notes {
  private notesSubject: BehaviorSubject<Note[]>;
  notes$: Observable<Note[]>;
  constructor() {
    const savedNotes = this.loadFromStorage();
    this.notesSubject = new BehaviorSubject<Note[]>(savedNotes);
    this.notes$ = this.notesSubject.asObservable();
  } 
  getNotes(): Note[] {
    return this.notesSubject.value;
  }
  addNote(partial: Partial<Omit<Note, 'id'>> = {}): void {
    let title = 'New Note';
    if (partial.title !== undefined) {
      title = partial.title;
    }

    let content = '';
    if (partial.content !== undefined) {
      content = partial.content;
    }

    let x = DEFAULT_X;
    if (partial.x !== undefined) {
      x = partial.x;
    }

    let y = DEFAULT_Y;
    if (partial.y !== undefined) {
      y = partial.y;
    }

    let color = DEFAULT_COLOR;
    if (partial.color !== undefined) {
      color = partial.color;
    }

    const newNote: Note = {
      id: this.generateId(),
      title: title,
      content: content,
      x: x,
      y: y,
      color: color
    };
    const currentNotes = this.notesSubject.value;
    const newNotesList = currentNotes.concat([newNote]);
    this.setNotes(newNotesList);
  }
  updateNote(id: string, changes: Partial<Omit<Note, 'id'>>): void {
    const currentNotes = this.notesSubject.value;
    const updatedNotes: Note[] = [];

    for (const note of currentNotes) {
      if (note.id === id) {
        const updatedNote: Note = {
          id: note.id,
          title: note.title,
          content: note.content,
          x: note.x,
          y: note.y,
          color: note.color
        };

        if (changes.title !== undefined) {
          updatedNote.title = changes.title;
        }
        if (changes.content !== undefined) {
          updatedNote.content = changes.content;
        }
        if (changes.x !== undefined) {
          updatedNote.x = changes.x;
        }
        if (changes.y !== undefined) {
          updatedNote.y = changes.y;
        }
        if (changes.color !== undefined) {
          updatedNote.color = changes.color;
        }

        updatedNotes.push(updatedNote);
      } else {
        updatedNotes.push(note);
      }
    }
    this.setNotes(updatedNotes);
  }
  deleteNote(id: string): void {
    const currentNotes = this.notesSubject.value;
    const remainingNotes: Note[] = [];

    for (const note of currentNotes) {
      if (note.id !== id) {
        remainingNotes.push(note);
      }
    }

    this.setNotes(remainingNotes);
  }
  private setNotes(notes: Note[]): void {
    this.notesSubject.next(notes);
    this.saveToStorage(notes);
  }

  private saveToStorage(notes: Note[]): void {
    try {
      const notesAsText = JSON.stringify(notes);
      localStorage.setItem(STORAGE_KEY, notesAsText);
    } catch (error) {
      console.error('Saving notes failed-localStorage ', error);
    }
  }

  private loadFromStorage(): Note[] {
    try {
      const savedText = localStorage.getItem(STORAGE_KEY);
      if (savedText === null) {
        return [];
      }
      const parsedNotes = JSON.parse(savedText);
      if (Array.isArray(parsedNotes)) {
        return parsedNotes;
      }
      return [];
    } catch (error) {
      console.error('Loading notes failed-localStorage ', error);
      return [];
    }
  }
  private generateId(): string {
    return crypto.randomUUID();
  }
}