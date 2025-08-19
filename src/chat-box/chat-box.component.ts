import { AsyncPipe, NgClass } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { SocketService } from '../services/websocket.service';
import {
  BehaviorSubject,
  Observable,
  Subject,
  combineLatest,
  map,
  mergeMap,
  of,
  startWith,
} from 'rxjs';

@Component({
  selector: 'chat-box',
  standalone: true,
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.scss'],
  imports: [FormsModule, AsyncPipe],
})
export class ChatBoxComponent implements OnInit {
  textInput = '';

  messages$: BehaviorSubject<string[]> = new BehaviorSubject([] as string[]);
  constructor(private socketService: SocketService) {}

  ngOnInit(): void {
    this.socketService.messages$.subscribe((message) => {
      this.messages$.next(this.messages$.value.concat(message));
    });
  }

  handleKeyPress(key: KeyboardEvent) {
    if (key.code === 'Enter') {
      this.socketService.sendMessageToServer(this.textInput.toUpperCase());
      this.textInput = '';
    }
  }
}
