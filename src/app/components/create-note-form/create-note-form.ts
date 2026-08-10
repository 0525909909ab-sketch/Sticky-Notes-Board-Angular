import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface NewNoteData {
  title: string;
  content: string;
  color: string;
}

const DEFAULT_COLOR = '#FFEB3B';

@Component({
  selector: 'app-create-note-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './create-note-form.html',
  styleUrl: './create-note-form.css'
})
export class CreateNoteForm {
  @Output() save = new EventEmitter<NewNoteData>();
  @Output() cancel = new EventEmitter<void>();

  title = '';
  content = '';
  color = DEFAULT_COLOR;

  colorOptions: string[] = [
    '#FFEB3B',
    '#FF8A80',
    '#80D8FF',
    '#B9F6CA',
    '#EA80FC',
    '#FFD180'
  ];

  selectColor(chosenColor: string): void {
    this.color = chosenColor;
  }

  onCustomColorChange(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.color = inputElement.value;
  }

  onSaveClick(): void {
    let finalTitle = this.title.trim();
    if (finalTitle.length === 0) {
      finalTitle = 'New Note';
    }

    this.save.emit({
      title: finalTitle,
      content: this.content,
      color: this.color
    });
  }

  onCancelClick(): void {
    this.cancel.emit();
  }
}