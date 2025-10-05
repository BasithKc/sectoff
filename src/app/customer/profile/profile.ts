import { Component } from '@angular/core';
import { TabsModule } from 'primeng/tabs';

@Component({
  selector: 'app-profile',
  imports: [TabsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {
  activeTab: number = 0
}
