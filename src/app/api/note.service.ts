import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { Note } from "../models/note.Interface";

@Injectable({
    providedIn: "root"
})

export class NoteService {

    private httpClient = inject(HttpClient);

    private BASE_URL = "http://localhost:5254/plus/note";
    private cores = ['#f5d082', '#eb9a73', '#e4f3a1', '#af96f6', '#67d9fd'];

    public atribuirCor(note: Note): Note {
        return {
            ...note,
            color: this.cores[Math.floor(Math.random() * this.cores.length)]
        };
    }

    public GetAll(): Observable<Note[]> {
        const result = this.httpClient.get<Note[]>(this.BASE_URL).pipe(
            // dois map: o primeiro é para transformar a resposta do backend, o segundo é para atribuir a cor a cada nota.
            map(notes => notes.map(note => this.atribuirCor(note)))
        );
        return result
    }

    public Create(descricao: string): Observable<Note> {
        const body = { descricao } //backend gerará Id e DataCriacao automaticamente
        const result = this.httpClient.post<Note>(`${this.BASE_URL}/create`, body)
        return result
    }

    public Update(id: string, descricao: string): Observable<Note> {
        const body = { id, descricao }
        const result = this.httpClient.put<Note>(`${this.BASE_URL}/update`, body)
        return result
    }

    public Delete(id: string): Observable<void> {
        const result = this.httpClient.delete<void>(`${this.BASE_URL}/delete/${id}`);
        return result
    }
}