import { Component, OnInit } from '@angular/core';
import { WordleContainerComponent } from './wordle-container/wordle-container.component';
import { FormsModule } from '@angular/forms';
import {
  Letter,
  WordleLetter,
  WordleService,
} from '../services/wordle.service';
import { WordleyKeyboardComponent } from './wordley-keyboard/wordley-keyboard.component';
import { SocketService } from '../services/websocket.service';
import { Observable, of, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { ChatBoxComponent } from './chat-box/chat-box.component';
import { TurdleRoom } from './turdle-room/turdle-room.component';
import { RoomPickerComponent } from './room-picker/room-picker.component';
import { HomeScreenComponent } from './home-screen/home-screen.component';

@Component({
  selector: 'app-root',
  providers: [],
  imports: [HomeScreenComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'con-chat-client';
}
