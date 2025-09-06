import { Component } from '@angular/core';
import { RoomPickerComponent } from '../room-picker/room-picker.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home-screen',
  imports: [RouterModule],
  templateUrl: './home-screen.component.html',
  styleUrl: './home-screen.component.scss',
})
export class HomeScreenComponent {}
