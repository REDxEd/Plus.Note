import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Note } from "../models/note.Interface";
import { HttpClient } from "@angular/common/http";

@Injectable({
    providedIn: "root"
})

export class NoteService {

    private httpClient = inject(HttpClient);
    private BASE_URL = "http://localhost:5254/plus/note";

    public GetAll(): Observable<Note[]> {
        const result = this.httpClient.get<Note[]>(this.BASE_URL);
        return result;
    }

    public Delete(id: string): Observable<Note[]> {
        const result = this.httpClient.delete<void>(`${this.BASE_URL}/delete/${id}`);
        return this.GetAll(); // Retorna a lista atualizada após a exclusão
    }
}