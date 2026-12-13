import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SopService {

  private http = inject(HttpClient);

  private apiUrl =
    'http://localhost:5000/api/sops';

  uploadSop(formData: FormData) {

    return this.http.post(
      `${this.apiUrl}/upload`,
      formData
    );

  }

  getSops() {

    return this.http.get<any>(
      this.apiUrl
    );

  }

  deleteSop(id: string) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}