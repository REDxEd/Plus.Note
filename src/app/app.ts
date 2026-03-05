import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop'; // Importação para converter Observable em Signal
import { NoteService } from './api/note.service';
import { Note } from './models/note.Interface';
import { DatePipe } from '@angular/common'; // Importação do DatePipe para formatar datas no template

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Plus.note-Frontend');

  private noteService = inject(NoteService);

  // 1. Transformamos o Observable diretamente em um Signal.
  // O 'initialValue' garante que o signal comece como um array vazio, 
  // evitando que o @for quebre enquanto a API carrega.
  public notes = toSignal(this.noteService.GetAll(), { initialValue: [] as Note[] });
  // 2. O ngOnInit e o constructor tornam-se desnecessários, pois o toSignal já lida com a assinatura e atualização dos dados automaticamente.

  deleteNote(id: string) {
    if (confirm('Tem certeza que deseja excluir esta nota?')) {
      this.noteService.Delete(id).subscribe(() => {

        alert('Nota excluída!');
      });
    }
  }
}