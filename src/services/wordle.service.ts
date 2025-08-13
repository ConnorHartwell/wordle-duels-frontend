import { Injectable } from "@angular/core";
import wordList from "../word-list.json"
import availableAnswerList from "../available-answer-list.json"
import { BehaviorSubject, Subject } from "rxjs";
type LetterColor = "white" | "black" | "yellow" | "green" | "grey"

export type Letter = {
    character: string
    color: LetterColor
}

export type WordleLetter = Letter & { index: number }

@Injectable()
export class WordleService {
    public letterStates = new BehaviorSubject<WordleLetter[]>([])
    public keyboardLayout = new BehaviorSubject<Letter[][]>([])
    
    
    
    private keyboardStructure: string[][] = [
                                    ["q","w","e","r","t","y","i","u","o","p"],
                                    ["a","s","d","f","g","h","k","l"],
                                    ["z","x","c","v","b","n","m"]
                                ];

    constructor() {
        this.letterStates.next(this.getDefaultLetters())
    }

    private getDefaultAvailableKeys(): Letter[] {
        const keyboardKeys = this.keyboardStructure.flatMap(x => x);
        return keyboardKeys.map(x => ({character: x, color: "white"}));
    }

    public setKeyboardLayout(letters: Letter[]): Letter[][] {
        if(letters) {
            //ISSUE: letters might not be an array here, follow back to socket
            console.log(letters)
            return this.keyboardStructure.map(keyRow => keyRow.map(key => ({character: key, color: letters.find(k => k.character === key)?.color ?? "white"})))
        }
        else {
            return this.setKeyboardLayout(this.getDefaultAvailableKeys())
        }
    }

    public getDefaultLetters(): WordleLetter[] {
        const initialLetterStates = new Array(5).fill({character: "", color: "white"})
        const mappedArray = initialLetterStates.map((letter, index) => ({ ...letter, index}))
        return mappedArray
    }
}