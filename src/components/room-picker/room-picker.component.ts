import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SocketService } from '../../services/websocket.service';
import { Router } from '@angular/router';

@Component({
  selector: 'room-picker',
  imports: [FormsModule],
  templateUrl: './room-picker.component.html',
  styleUrl: './room-picker.component.scss',
})
export class RoomPickerComponent {
  name: string = '';
  roomCode: string = '';

  constructor(private router: Router) {}
  public joinRoom() {
    if (this.name.length > 0 && this.roomCode.length > 0) {
      this.router.navigate(['room'], {
        queryParams: { name: this.name, roomCode: this.roomCode },
      });
    }
  }
}
