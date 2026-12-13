import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private http = inject(HttpClient);

  private apiUrl =
    'http://localhost:5000/api/chat';

  sendMessage(
    message: string,
    existingLead: any
  ) {

    return this.http.post<any>(
      this.apiUrl,
      {
        message,
        existingLead
      }
    );

  }

  generateChecklist(
    lead: any
  ) {

    return this.http.post<any>(
      `${this.apiUrl}/checklist`,
      {
        lead
      }
    );

  }

  createHubspotContact(
    lead: any
  ) {

    return this.http.post<any>(
      'http://localhost:5000/api/hubspot/create-contact',
      {
        lead
      }
    );

  }

  getLeads() {

    return this.http.get<any>(
      'http://localhost:5000/api/leads'
    );

  }

  deleteLead(
    id: string
  ) {

    return this.http.delete<any>(
      `http://localhost:5000/api/leads/${id}`
    );

  }

}