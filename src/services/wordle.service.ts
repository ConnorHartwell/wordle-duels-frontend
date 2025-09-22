import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
export type LetterColor = 'white' | 'black' | 'yellow' | 'green' | 'grey';

export type Letter = {
  character: string;
  color: LetterColor;
};

export type WordleLetter = Letter & { index: number };

@Injectable()
export class WordleService {
  public letterStates = new BehaviorSubject<WordleLetter[]>([]);
  public keyboardLayout = new BehaviorSubject<Letter[][]>([]);

  private keyboardStructure: string[][] = [
    ['q', 'w', 'e', 'r', 't', 'y', 'i', 'u', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
  ];

  constructor() {
    this.letterStates.next(this.getDefaultLetters());
  }

  private getDefaultAvailableKeys(): Letter[] {
    const keyboardKeys = this.keyboardStructure.flatMap((x) => x);
    return keyboardKeys.map((x) => ({ character: x, color: 'white' }));
  }

  public setKeyboardLayout(keyboardMap: Map<string, LetterColor>): Letter[][] {
    if (keyboardMap && keyboardMap.size > 0) {
      return this.keyboardStructure.map((keyRow) =>
        keyRow.map((key) => ({
          character: key,
          color: keyboardMap.get(key) ?? 'white',
        }))
      );
    } else {
      return this.keyboardStructure.map((keyRow) =>
        keyRow.map((key) => ({
          character: key,
          color: 'white',
        }))
      );
    }
  }

  public getDefaultLetters(): WordleLetter[] {
    const initialLetterStates = new Array(5).fill({
      character: '',
      color: 'white',
    });
    const mappedArray = initialLetterStates.map((letter, index) => ({
      ...letter,
      index,
    }));
    return mappedArray;
  }
}
