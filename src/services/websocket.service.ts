import { Injectable } from '@angular/core';
import {
  Letter,
  WordleLetter,
  WordleService,
  LetterColor,
} from './wordle.service';
import { BehaviorSubject, Subject } from 'rxjs';
import { ChatMessage } from '../components/chat-box/chat-box.component';
// const mockData = [
//   {
//     index: 0,
//     character: 'd',
//     color: 'black',
//   },
//   {
//     index: 1,
//     character: 'u',
//     color: 'black',
//   },
//   {
//     index: 2,
//     character: 'm',
//     color: 'black',
//   },
//   {
//     index: 3,
//     character: 'm',
//     color: 'black',
//   },
//   {
//     index: 4,
//     character: 'y',
//     color: 'green',
//   },
// ];
type MessageType =
  | 'chat-message'
  | 'bestGuess'
  | 'keyboardLayout'
  | 'lastGuess'
  | 'previousGuesses'
  | 'gameWon'
  | 'scores'
  | 'joinRoom';

export interface PlayerScore {
  username: string;
  score: number;
}

interface Message {
  type: MessageType;
  room: string;
  userName: string;
  message: unknown;
}

@Injectable({ providedIn: 'root' })
export class SocketService {
  socket: Promise<WebSocket>;
  public wordleState$: Subject<WordleLetter[]> = new Subject();
  public keyboardState$: Subject<Map<string, LetterColor>> = new Subject();
  public lastGuess$: Subject<WordleLetter[]> = new BehaviorSubject(
    [] as WordleLetter[]
  );
  public previousGuesses$: Subject<WordleLetter[][]> = new BehaviorSubject(
    [] as WordleLetter[][]
  );
  public scores$: Subject<PlayerScore[]> = new BehaviorSubject(
    [] as PlayerScore[]
  );
  public messages$: Subject<ChatMessage> = new Subject();

  private name: string;
  private roomCode: string;

  constructor() {
    this.socket = this.establishConnection();
  }

  private async establishConnection(): Promise<WebSocket> {
    return new Promise(function (resolve, reject) {
      const server = new WebSocket('ws://localhost:443');
      server.onopen = function (ws) {
        resolve(server);
      };
      server.onerror = function (err) {
        reject(err);
      };
    });
  }

  public async joinRoom(userName: string, roomName: string) {
    const message: Message = {
      type: 'joinRoom',
      userName,
      room: roomName,
      message: '',
    };
    this.name = userName;
    this.roomCode = roomName;
    const socket = await this.socket;
    socket.send(JSON.stringify(message));
    socket.addEventListener('message', (message) => {
      this.receiveMessage(JSON.parse(message.data));
    });
  }

  public async sendMessageToServer(message: string) {
    const socket = await this.socket;
    const messagePayload: Message = {
      type: 'chat-message',
      userName: this.name,
      room: this.roomCode,
      message,
    };
    socket.send(JSON.stringify(messagePayload));
  }

  private receiveMessage(data: Message) {
    console.log(data);
    switch (data.type) {
      case 'chat-message':
        const { userName, message } = data;
        this.messages$.next({ userName, message } as ChatMessage);
        break;
      case 'bestGuess':
        const letterStates = JSON.parse(String(data.message));
        this.wordleState$.next(letterStates);
        break;
      case 'keyboardLayout':
        const keyboardData = JSON.parse(String(data.message)) as Record<
          string,
          LetterColor
        >;
        const keyboardMap = new Map(Object.entries(keyboardData));
        this.keyboardState$.next(keyboardMap);
        break;
      case 'lastGuess':
        const lastGuess = JSON.parse(String(data.message));
        this.lastGuess$.next(lastGuess);
        break;
      case 'previousGuesses':
        const previousGuesses = JSON.parse(String(data.message));
        this.previousGuesses$.next(previousGuesses);
        break;
      case 'gameWon':
        this.lastGuess$.next([]);
        this.previousGuesses$.next([]);
        break;
      case 'scores':
        const scores = JSON.parse(String(data.message)) as PlayerScore[];
        this.scores$.next(scores);
        break;
    }
  }
}
