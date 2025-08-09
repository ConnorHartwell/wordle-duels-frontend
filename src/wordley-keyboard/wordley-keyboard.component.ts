import { AsyncPipe, NgClass } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";
import { Letter, WordleService } from "../services/wordle.service";
import { BehaviorSubject, Subject } from "rxjs";

@Component({  
    selector: 'wordley-keyboard',
    standalone: true,
    templateUrl: './wordley-keyboard.component.html',
    styleUrl: './wordley-keyboard.component.scss',
    imports: [NgClass]
})
export class WordleyKeyboardComponent {
    @Input() keyboard: Letter[][]
    
}