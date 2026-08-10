import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Notes } from '../../services/notes';
import { Note } from '../../models/note.model';
import { NoteItem } from '../note-item/note-item';
import { CreateNoteForm, NewNoteData } from '../create-note-form/create-note-form';
const NOTE_WIDTH = 200;
const NOTE_HEIGHT = 160;

@Component({
  selector: 'app-board',
  imports: [CommonModule, NoteItem, CreateNoteForm],
  templateUrl: './board.html',
  styleUrl: './board.css'
})
export class Board {
  notes$: Observable<Note[]>;
  isFormOpen = false;

  @ViewChild('board') boardElementRef!: ElementRef<HTMLElement>;

  constructor(private readonly notesService: Notes) {
    this.notes$ = this.notesService.notes$;
  }

  openCreateForm(): void {
    this.isFormOpen = true;
  }

  closeCreateForm(): void {
    this.isFormOpen = false;
  }

  onCreateNote(newNoteData: NewNoteData): void {
    const centerPosition = this.calculateBoardCenter();

    this.notesService.addNote({
      title: newNoteData.title,
      content: newNoteData.content,
      color: newNoteData.color,
      x: centerPosition.x,
      y: centerPosition.y
    });

    this.isFormOpen = false;
  }

  private calculateBoardCenter(): { x: number; y: number } {
    if (!this.boardElementRef || !this.boardElementRef.nativeElement) {
      return { x: 40, y: 40 };
    }

    const boardWidth = this.boardElementRef.nativeElement.clientWidth;
    const boardHeight = this.boardElementRef.nativeElement.clientHeight;

    const centerX = boardWidth / 2 - NOTE_WIDTH / 2;
    const centerY = boardHeight / 2 - NOTE_HEIGHT / 2;

    return { x: centerX, y: centerY };
  }
}