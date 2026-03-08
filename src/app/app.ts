import { DatePipe } from '@angular/common'; // Importação do DatePipe para formatar datas no template
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NoteService } from './api/note.service';
import { Note } from './models/note.Interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App implements OnInit {

  private noteService = inject(NoteService);

  protected readonly title = signal('Plus.note-Frontend');
  // Usando Signal para armazenar a lista de notas, permitindo reatividade na interface sem recarregar a página.
  public notes = signal<Note[]>([]);

  ngOnInit(): void {
    this.noteService.GetAll().subscribe(result => {
      this.notes.set(result)
    })
  }

  public criarNota(input: HTMLInputElement) {
    const descricao = input.value.trim(); //necessário tratar o input recebido.
    input.blur();

    if (!descricao) {
      return alert("A descrição da nota não pode ser vazia.");
    }

    this.noteService.Create(descricao).subscribe({
      next: (novaNota) => {
        //usar signal para atualizar a lista de notas sem precisar recarregar a pagina.
        const notaColorida = this.noteService.atribuirCor(novaNota); // Atribui uma cor à nova nota usando o método do serviço
        this.notes.update(lista => [...lista, notaColorida]);
        input.value = ''; // Limpa o campo de input após criar a nota
      },
    })
  }

  public atualizarNota(note: Note, novaDescricao: string) {
    const descricaoLimpa = novaDescricao.trim();
    if (descricaoLimpa !== note.descricao) {
      this.noteService.Update(note.id, descricaoLimpa).subscribe();
    }
  }

  public deletarNota(id: string) {
    this.noteService.Delete(id).subscribe({
      next: () => {
        this.notes.update(listaAtual =>
          listaAtual.filter(nota => nota.id !== id)
        );
      }
    });
  }

  focusNote(element: HTMLElement) {
    element.focus();

    // Lógica para colocar o cursor no final do texto
    const range = document.createRange();
    const selection = window.getSelection();
    range.selectNodeContents(element);
    range.collapse(false); // false significa "colapsar para o fim"
    selection?.removeAllRanges();
    selection?.addRange(range);
  }
}