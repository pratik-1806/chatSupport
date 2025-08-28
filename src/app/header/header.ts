import { Component } from '@angular/core';
import { ChatPopup } from '../chat-popup/chat-popup';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [ChatPopup, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
   isChatOpen = false;

  openChat() {
    this.isChatOpen = true;
  }

  closeChat() {
    this.isChatOpen = false;
  }
}
