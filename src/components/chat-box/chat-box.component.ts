import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SocketService } from '../../services/websocket.service';

export interface ChatMessage {
  userName: string;
  message: string;
}

@Component({
  selector: 'chat-box',
  standalone: true,
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.scss'],
  imports: [FormsModule],
})
export class ChatBoxComponent {
  textInput = '';
  // messages = this.socketService.messages;

  constructor(private socketService: SocketService) {}

  handleKeyPress(key: KeyboardEvent) {
    if (key.code === 'Enter') {
      this.socketService.sendMessageToServer(this.textInput);
      this.textInput = '';
    }
  }
}
