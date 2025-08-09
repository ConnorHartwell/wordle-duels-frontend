import { Injectable } from "@angular/core";
import { Letter, WordleLetter, WordleService } from "./wordle.service";
import { Subject } from "rxjs";

@Injectable()
export class SocketService {
    
    socket: WebSocket;
    public wordleState$: Subject<WordleLetter[]> = new Subject()
    public keyboardState$: Subject<Letter[][]> = new Subject()

    constructor(private wordleService: WordleService) {
        this.socket = this.establishConnection()
        this.socket.addEventListener('message', (message) => {
            console.log(message.data)
            this.receiveMessage(message.data)
        })
    }

    private establishConnection(): WebSocket{
        return new WebSocket('ws://127.0.0.1:80')
    }

    public sendMessageToServer(message: string) {
        this.socket.send(message)
    }

    private receiveMessage(data: string) {
        const { letterStates, keyboardLayout } = JSON.parse(data)
        this.wordleState$.next(letterStates)
        this.keyboardState$.next(this.wordleService.setKeyboardLayout(keyboardLayout))
    }
}

