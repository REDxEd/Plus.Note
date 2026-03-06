import { DatePipe } from '@angular/common'; // Importação do DatePipe para formatar datas no template
import { Component, inject, signal } from '@angular/core';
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
export class App {
  protected readonly title = signal('Plus.note-Frontend');

  private noteService = inject(NoteService);
  public notes = signal<Note[]>([]);

  ngOnInit(): void {  //retornamos ao uso do ngOnInit para poder atualizar a lista de notas após a exclusão
    this.carregarNotas();
  }

  public carregarNotas() {
    this.noteService.GetAll().subscribe(result => {
      this.notes.set(result) //metodo set pode ser usado no Signal
    })
  }

  public criarNota(input: HTMLInputElement) {
    const descricao = input.value.trim(); //necessário tratar o input recebido.

    if (descricao == "" || descricao == null || descricao == undefined) {
      alert("A descrição da nota não pode ser vazia.");
      return;
    }

    this.noteService.Create(descricao).subscribe({
      // Aplica-se o mesmo comentário em deletarNota()
      next: () => {
        this.carregarNotas(); // força a checagem do banco de dados para atualizar a lista de notas após a exclusão
        alert("Nova nota criada.")
      },
    })
  }

  public atualizarNota(id: string, descricao: string) {
    const body = { id, descricao }
    if (confirm("Confirma tualizar nota?")) {
      this.noteService.Update(id, descricao).subscribe({
        next: () => {
          this.carregarNotas()
        }
      })
    }
  }

  public deletarNota(id: string) {
    if (confirm('Tem certeza que deseja excluir esta nota?')) {
      this.noteService.Delete(id).subscribe({
        //A ideia de atualizar a view sem requisitar o Banco foi abandonada uma vez que gostaria de ter certeza que o dado foi excluido. No futuro implementar essa lógica será mais simples uma vez que this.notes foi declarado como writable signal e podemos usar o metodo .update()
        next: () => {
          this.carregarNotas(); // força a checagem do banco de dados para atualizar a lista de notas após a exclusão
        }
      });
    }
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

  saveEdit(id: string, novaDescricao: string, antigaDescricao: string) {
    const descricaoLimpa = novaDescricao.trim();
    if (descricaoLimpa !== antigaDescricao) {
      this.atualizarNota(id, descricaoLimpa);
    }
  }
}