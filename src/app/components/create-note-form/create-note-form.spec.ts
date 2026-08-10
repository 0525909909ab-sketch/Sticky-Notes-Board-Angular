import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateNoteForm } from './create-note-form';

describe('CreateNoteForm', () => {
  let component: CreateNoteForm;
  let fixture: ComponentFixture<CreateNoteForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateNoteForm],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateNoteForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
