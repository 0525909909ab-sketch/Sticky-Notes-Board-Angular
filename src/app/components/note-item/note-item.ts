import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDragEnd } from '@angular/cdk/drag-drop';
import { Note } from '../../models/note.model';
import { Notes } from '../../services/notes';

@Component({
  selector: 'app-note-item',
  imports: [CommonModule, FormsModule, DragDropModule],
  templateUrl: './note-item.html',
  styleUrl: './note-item.css'
})
export class NoteItem {
  @Input({ required: true }) note!: Note;
  @Input({ required: true }) boundary!: HTMLElement;
  isEditing = false;
  editTitle = '';
  editContent = '';

  constructor(private readonly notesService: Notes) {}

  onDragEnded(event: CdkDragEnd): void {
    const position = event.source.getFreeDragPosition();
    this.notesService.updateNote(this.note.id, {
      x: position.x,
      y: position.y
    });
  }
  startEdit(): void {
    this.editTitle = this.note.title;
    this.editContent = this.note.content;
    this.isEditing = true;
  }
  saveEdit(): void {
    this.notesService.updateNote(this.note.id, {
      title: this.editTitle,
      content: this.editContent
    });
    this.isEditing = false;
  }
  cancelEdit(): void {
    this.isEditing = false;
  }
  deleteNote(): void {
    this.notesService.deleteNote(this.note.id);
  }
  onColorChange(event: Event): void {
    const color = (event.target as HTMLInputElement).value;
    this.notesService.updateNote(this.note.id, { color });
  }
}