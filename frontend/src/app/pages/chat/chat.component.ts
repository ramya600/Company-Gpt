import {
  Component,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ChatService } from '../../services/chat.service';
import { SopService } from '../../services/sop.service';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements OnInit {

  constructor(
    private chatService: ChatService,
    private sopService: SopService
  ) {}

  
emailDraft = '';

emailSubject = '';

showEmailButton = false;


  userInput = '';

  loading = false;

  leadReady = false;

  currentLead: any = {};

  sops: any[] = [];

  showSopLibrary = false;

leads: any[] = [];

totalLeads = 0;

highPriorityLeads = 0;

  showSopModal = false;

  sopTitle = '';

  sopCategory = '';

  reviewDate = '';

  selectedFile!: File;

  messages: Message[] = [
    {
      sender: 'bot',
      text:
        '👋 Welcome to CompanyGPT.\n\nI can help with SOPs, CRM leads, HubSpot automation, checklists and follow-up emails.'
    }
  ];

  ngOnInit(): void {

  this.loadSops();

  this.loadLeads();

}

  loadSops(): void {

    this.sopService
      .getSops()
      .subscribe({

        next: (response: any) => {

          this.sops =
            response.sops || [];

        },

        error: (error) => {

          console.error(error);

        }

      });

  }

  toggleSopLibrary(): void {

  this.showSopLibrary =
    !this.showSopLibrary;

}
  deleteSop(id: string): void {

    if (
      !confirm(
        'Delete this SOP?'
      )
    ) {
      return;
    }

    this.sopService
      .deleteSop(id)
      .subscribe({

        next: () => {

          this.loadSops();

          this.messages.push({
            sender: 'bot',
            text:
              '🗑 SOP deleted successfully.'
          });

        },

        error: (error) => {

          console.error(error);

          alert(
            'Failed to delete SOP'
          );

        }

      });

  }

  sendMessage(): void {

    if (!this.userInput.trim()) {
      return;
    }

    const message =
      this.userInput;

    this.messages.push({
      sender: 'user',
      text: message
    });

    this.userInput = '';

    this.loading = true;

    this.chatService
      .sendMessage(
        message,
        this.currentLead
      )
      .subscribe({

        next: (response) => {

          if (
            response.type === 'sop'
          ) {

            this.messages.push({
              sender: 'bot',
              text:
                response.answer
            });

            this.loading = false;

            return;
          }

          const lead =
            response.lead;

          this.currentLead =
            lead;

          const missing =
            response.missingFields || [];

          this.leadReady =
            response.isComplete;

          let botResponse = '';

          if (!response.isComplete) {

            botResponse =
              '⚠️ Missing Information:\n\n' +
              missing
                .map(
                  (item: string) =>
                    `• ${item}`
                )
                .join('\n') +
              '\n\nPlease provide the missing details.';

          } else {

            botResponse =
              `✅ Lead Ready\n\n` +
              `Name: ${lead.name}\n` +
              `Company: ${lead.company}\n` +
              `Email: ${lead.email}\n` +
              `Phone: ${lead.phone}\n` +
              `Requirement: ${lead.requirement}\n` +
              `Priority: ${lead.priority}\n\n` +
              `Available Actions Below.`;

          }

          this.messages.push({
            sender: 'bot',
            text:
              botResponse
          });

          this.loading = false;

        },

       /* error: () => {

          this.messages.push({
            sender: 'bot',
            text:
              '❌ Error connecting to CompanyGPT backend.'
          });

          this.loading = false; */
          error: (error) => {

          
          console.error('CHAT API ERROR STATUS:', error.status);
          console.error('CHAT API ERROR MESSAGE:', error.message);
          console.error(
                    'CHAT API ERROR BODY:',
                  JSON.stringify(error.error, null, 2)
          );

          this.messages.push({
            sender: 'bot',
            text:
             '❌ Error connecting to CompanyGPT backend.'
          });

          this.loading = false;



        }

      });

  }

  openSopModal(): void {

    this.showSopModal = true;

  }

  closeSopModal(): void {

    this.showSopModal = false;

  }

  onFileSelected(event: any): void {

    this.selectedFile =
      event.target.files[0];

  }

  uploadSop(): void {

    if (!this.selectedFile) {

      alert(
        'Please select a file'
      );

      return;
    }

    const formData =
      new FormData();

    formData.append(
      'title',
      this.sopTitle
    );

    formData.append(
      'category',
      this.sopCategory
    );

    formData.append(
      'reviewDate',
      this.reviewDate
    );

    formData.append(
      'file',
      this.selectedFile
    );

    this.sopService
      .uploadSop(formData)
      .subscribe({

        next: () => {

          this.messages.push({
            sender: 'bot',
            text:
              `✅ SOP "${this.sopTitle}" uploaded successfully.`
          });

          this.loadSops();

          this.closeSopModal();

          this.sopTitle = '';
          this.sopCategory = '';
          this.reviewDate = '';

        },

        error: () => {

          alert(
            'Failed to upload SOP'
          );

        }

      });

  }

  createHubspotLead(): void {

  if (!this.leadReady) {

    alert(
      'Complete lead first'
    );

    return;

  }

  this.chatService
    .createHubspotContact(
      this.currentLead
    )
    .subscribe({

      next: (response) => {

        this.messages.push({

          sender: 'bot',

          text:
            `✅ HubSpot Contact Created

HubSpot ID:
${response.contactId}`

        });

      },

      error: () => {

        this.messages.push({

          sender: 'bot',

          text:
            '❌ Failed to create HubSpot contact.'

        });

      }

    });

}

  

  generateChecklist(): void {

  if (!this.leadReady) {

    alert(
      'Please complete the lead first'
    );

    return;

  }

  this.chatService
    .generateChecklist(
      this.currentLead
    )
    .subscribe({

      next: (response) => {

        const checklistText =

          '📑 Lead Checklist\n\n' +

          response.checklist
            .map(
              (item: string) =>
                `☑ ${item}`
            )
            .join('\n');

        this.messages.push({

          sender: 'bot',

          text:
            checklistText

        });

      },

      error: () => {

        this.messages.push({

          sender: 'bot',

          text:
            '❌ Failed to generate checklist.'

        });

      }

    });

}
  generateEmail(): void {

  if (!this.leadReady) {

    alert(
      'Please complete the lead first'
    );

    return;

  }

  this.emailSubject =
    `${this.currentLead.requirement} Proposal`;

  this.emailDraft =

`Hi ${this.currentLead.name},

Thank you for your interest in ${this.currentLead.requirement} for ${this.currentLead.company}.

We have reviewed your requirements and our team will contact you shortly to schedule a discovery call.

We look forward to working with you.

Best Regards,
CompanyGPT Team`;

  this.showEmailButton = true;

  this.messages.push({

    sender: 'bot',

    text:
      `✉️ Follow-up Email Generated

Subject:
${this.emailSubject}

${this.emailDraft}`

  });

}
openEmailDraft(): void {

  const email =
    this.currentLead.email;

  const subject =
    encodeURIComponent(
      this.emailSubject
    );

  const body =
    encodeURIComponent(
      this.emailDraft
    );

  const mailtoLink =

    `mailto:${email}?subject=${subject}&body=${body}`;

  window.location.href =
    mailtoLink;

}
loadLeads(): void {

  this.chatService
    .getLeads()
    .subscribe({

      next: (response) => {

        this.leads =
          response.leads || [];

        this.refreshLeadStats();

      },

      error: (error) => {

        console.error(error);

      }

    });

}

refreshLeadStats(): void {

  this.totalLeads =
    this.leads.length;

  this.highPriorityLeads =
    this.leads.filter(

      lead =>
        lead.priority === 'High'

    ).length;

}
}