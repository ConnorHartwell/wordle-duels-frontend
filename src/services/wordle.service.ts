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
    private targetWord: string
    private bestGuess = ""
    private availableWords: Set<string>
    private keyAvailabilityMap = new Map<string, LetterColor>()

    constructor() {
        this.availableWords = new Set(wordList);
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

    private isWordValid(inputWord: string, targetWord: string, bestGuess: string): boolean {
        const bestGuessLetters = this.getLetterArray(bestGuess, targetWord);
        if(!this.availableWords.has(inputWord)) {
            return false;
        }

        if(inputWord.split('').find(char => this.keyAvailabilityMap.get(char) === "black")) {
            return false
        }

        for(const [index, letter] of bestGuessLetters.entries()) {
            /* todo: fix for multiple yellows*/

            if(letter.color === "yellow" && !inputWord.includes(letter.character)) {
                console.log(inputWord)
                console.log(letter)
                return false;
            }
            if(letter.color === "green" && inputWord[index] !== letter.character) {
                console.log(inputWord)
                console.log(letter)
                return false;
            }
        }
        return true;
    }

    public getDefaultLetters(): WordleLetter[] {
        const initialLetterStates = new Array(5).fill({character: "", color: "white"})
        const mappedArray = initialLetterStates.map((letter, index) => ({ ...letter, index}))
        return mappedArray
    }
    private getLetterArray(input: string, target: string): WordleLetter[]{
        return input.split('').map((letter, index) => ({
            index,
            character: letter.toLowerCase(),
            color: this.getColorForLetter(letter, index, target)
        }))
    }

    private getColorForLetter(letter: string, index: number, target: string): LetterColor{
        if(target[index] === letter) {
            return "green"
        }

        if(target.includes(letter)) {
            /* TODO: add logic for duplicate letters.  */
            return "yellow"
        }

        return "black"
    }

    public async makeGuess(currentGuess: string) {
        const normalisedGuess = currentGuess.toLowerCase()

        if(this.isWordValid(normalisedGuess, this.targetWord, this.bestGuess)) {
            this.bestGuess = normalisedGuess;
            this.letterStates.next(this.getLetterArray(this.bestGuess, this.targetWord));
        }

        if(this.letterStates.value.filter(x => x.color === "green").length === 5) {
            await setTimeout(() => {
            }, 2000)
        }
    }

}