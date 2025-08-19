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
  message: unknown;
}

@Injectable({ providedIn: 'root' })
export class SocketService {
  socket: WebSocket;
  public wordleState$: Subject<WordleLetter[]> = new Subject();
  public keyboardState$: Subject<Letter[]> = new Subject();
  public previousGuesses$: Subject<WordleLetter[][]> = new Subject();
  public messages$: Subject<string> = new Subject();

  constructor(private wordleService: WordleService) {
    this.socket = this.establishConnection();
    this.socket.addEventListener('message', (message) => {
      this.receiveMessage(JSON.parse(message.data));
    });
  }

  private establishConnection(): WebSocket {
    return new WebSocket('ws://localhost:443');
  }

  public sendMessageToServer(message: string) {
    this.socket.send(message);
  }

  private receiveMessage(data: IncomingMessage) {
    console.log('message received:', data);
    switch (data.type) {
      case 'message':
        this.messages$.next(data.message as string);
        break;
      case 'letterStates':
        this.wordleState$.next(data.message as WordleLetter[]);
        break;
      case 'keyboardLayout':
        this.keyboardState$.next(data.message as Letter[]);
        break;
      case 'previousGuesses':
        this.previousGuesses$.next(data.message as WordleLetter[][]);
        break;
    }
  }
}
