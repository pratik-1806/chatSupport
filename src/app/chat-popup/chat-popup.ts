import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
interface SupportPerson {
  name: string;
  outlook: string; // mailto link
  teams: string;   // teams link
}

@Component({
  selector: 'app-chat-popup',
  imports: [CommonModule],
  templateUrl: './chat-popup.html',
  styleUrl: './chat-popup.css'
})
export class ChatPopup {
   @Output() closePopup = new EventEmitter<void>();

  // Example support persons
  supportTeam: SupportPerson [] = [
    {
      name: 'Alice Johnson',
      outlook: 'mailto:alice.johnson@example.com',
      teams: 'https://teams.microsoft.com/l/chat/0/0?users=alice.johnson@example.com'
    },
    {
      name: 'Bob Smith',
      outlook: 'mailto:bob.smith@example.com',
      teams: 'https://teams.microsoft.com/l/chat/0/0?users=bob.smith@example.com'
    },
    {
      name: 'Alice Johnson',
      outlook: 'mailto:alice.johnson@example.com',
      teams: 'https://teams.microsoft.com/l/chat/0/0?users=alice.johnson@example.com'
    },
    {
      name: 'Bob Smith',
      outlook: 'mailto:bob.smith@example.com',
      teams: 'https://teams.microsoft.com/l/chat/0/0?users=bob.smith@example.com'
    },
    {
      name: 'Alice Johnson',
      outlook: 'mailto:alice.johnson@example.com',
      teams: 'https://teams.microsoft.com/l/chat/0/0?users=alice.johnson@example.com'
    },
    {
      name: 'Bob Smith',
      outlook: 'mailto:bob.smith@example.com',
      teams: 'https://teams.microsoft.com/l/chat/0/0?users=bob.smith@example.com'
    }
  ];

  close() {
    this.closePopup.emit();
  }

  openLink(url: string) {
    window.open(url, '_blank');
  }

}
