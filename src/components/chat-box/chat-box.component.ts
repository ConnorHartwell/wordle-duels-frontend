import { AsyncPipe, NgClass } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { SocketService } from '../../services/websocket.service';
import { BehaviorSubject } from 'rxjs';

export interface ChatMessage {
  userName: string;
  message: string;
}

@Component({
  selector: 'chat-box',
  standalone: true,
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.scss'],
  imports: [FormsModule, AsyncPipe],
})
export class ChatBoxComponent implements OnInit {
  textInput = '';

  messages$: BehaviorSubject<ChatMessage[]> = new BehaviorSubject(
    [] as ChatMessage[]
  );
  constructor(private socketService: SocketService) {}

  ngOnInit(): void {
    this.socketService.messages$.subscribe((message: ChatMessage) => {
      const messages = [...this.messages$.value];
      messages.unshift(message);
      this.messages$.next(messages);
    });
  }

  handleKeyPress(key: KeyboardEvent) {
    if (key.code === 'Enter') {
      this.socketService.sendMessageToServer(this.textInput.toUpperCase());
      this.textInput = '';
    }
  }
}
