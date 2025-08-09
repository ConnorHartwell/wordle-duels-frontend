import { AfterContentInit, AfterViewInit, Component, Input, OnChanges, OnInit, SimpleChange, SimpleChanges } from "@angular/core";
import { Letter, WordleLetter, WordleService } from "../services/wordle.service";
import { AsyncPipe, NgClass } from "@angular/common";
import { BehaviorSubject, Observable, Subject } from "rxjs";
import { WebSocketServer } from "ws";
import { SocketService } from "../services/websocket.service";


@Component({  
    selector: 'wordle-container',
    templateUrl: './wordle.component.html',
    styleUrl: './wordle.component.scss',
    standalone: true,
    imports: [ NgClass ],
})
export class WordleComponent {
    @Input({required: true}) public letters: WordleLetter[]
}