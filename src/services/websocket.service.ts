import { Injectable, signal } from '@angular/core';
import { WordleLetter, LetterColor } from './wordle.service';
import { ChatMessage } from '../components/chat-box/chat-box.component';

type MessageType =
  | 'chat-message'
  | 'bestGuess'
  | 'keyboardLayout'
  | 'lastGuess'
  | 'player1Guesses'
  | 'player2Guesses'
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
  public wordleState = signal<WordleLetter[]>([]);
  public keyboardState = signal<Map<string, LetterColor>>(new Map());
  public lastGuess = signal<WordleLetter[]>([]);
  public player1Guesses = signal<WordleLetter[][]>([]);
  public player2Guesses = signal<WordleLetter[][]>([]);
  public scores = signal<PlayerScore[]>([]);
  public messages = signal<ChatMessage[]>([]);
  public gameWon = signal<boolean>(false);

  private name: string;
  private roomCode: string;

  constructor() {
    this.socket = this.establishConnection();
  }

  private async establishConnection(): Promise<WebSocket> {
    return new Promise(function (resolve, reject) {
      const server = new WebSocket('wss://ws.connorhartwell.com');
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
    switch (data.type) {
      case 'chat-message':
        const { userName, message } = data;
        this.messages.update((msgs) => [
          ...msgs,
          { userName, message } as ChatMessage,
        ]);
        break;
      case 'bestGuess':
        const letterStates = JSON.parse(String(data.message));
        this.wordleState.set(letterStates);
        break;
      case 'keyboardLayout':
        const keyboardData = JSON.parse(String(data.message)) as Record<
          string,
          LetterColor
        >;
        const keyboardMap = new Map(Object.entries(keyboardData));
        this.keyboardState.set(keyboardMap);
        break;
      case 'lastGuess':
        const lastGuess = JSON.parse(String(data.message));
        // this.lastGuess.set(lastGuess);
        break;
      case 'player1Guesses':
        const player1Guesses = JSON.parse(String(data.message));
        this.player1Guesses.set(player1Guesses);
        break;
      case 'player2Guesses':
        const player2Guesses = JSON.parse(String(data.message));
        this.player2Guesses.set(player2Guesses);
        break;
      case 'gameWon':
        this.gameWon.set(true);
        this.lastGuess.set([]);
        setTimeout(() => this.gameWon.set(false), 600);
        break;
      case 'scores':
        const scores = JSON.parse(String(data.message)) as PlayerScore[];
        this.scores.set(scores);
        break;
    }
  }
}
