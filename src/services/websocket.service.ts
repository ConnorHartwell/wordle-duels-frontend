import { Injectable } from '@angular/core';
import { Letter, WordleLetter, WordleService } from './wordle.service';
import { Subject } from 'rxjs';

type MessageType =
  | 'message'
  | 'letterStates'
  | 'keyboardLayout'
  | 'previousGuesses';

interface IncomingMessage {
  type: MessageType;
  message: string;
}

@Injectable()
export class SocketService {
  socket: WebSocket;
  public wordleState$: Subject<WordleLetter[]> = new Subject();
  public keyboardState$: Subject<Letter[][]> = new Subject();
  public previousGuesses$: Subject<WordleLetter[][]> = new Subject();

  constructor(private wordleService: WordleService) {
    this.socket = this.establishConnection();
    this.socket.addEventListener('message', (message) => {
      console.log(message.data);
      this.receiveMessage(message.data);
    });
  }

  private establishConnection(): WebSocket {
    return new WebSocket('ws://localhost:443');
  }

  public sendMessageToServer(message: string) {
    this.socket.send(message);
  }

  private receiveMessage(data: IncomingMessage) {
    switch (data.type) {
      case 'message':
        break;
      case 'letterStates':
        this.wordleState$.next(JSON.parse(data.message));
        break;
      case 'keyboardLayout':
        this.keyboardState$.next(JSON.parse(data.message));
        break;
      case 'previousGuesses':
        this.previousGuesses$.next(JSON.parse(data.message));
        break;
    }
  }
}
