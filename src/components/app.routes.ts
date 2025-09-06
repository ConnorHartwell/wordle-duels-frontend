import { Routes } from '@angular/router';
import { HomeScreenComponent } from './home-screen/home-screen.component';
import { TurdleRoom } from './turdle-room/turdle-room.component';
import { RoomPickerComponent } from './room-picker/room-picker.component';

export const routes: Routes = [
  {
    path: '',
    component: RoomPickerComponent,
  },
  {
    path: 'room',
    component: TurdleRoom,
  },
];
