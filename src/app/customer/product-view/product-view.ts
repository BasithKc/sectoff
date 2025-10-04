import { Component } from '@angular/core';
import { TabsModule } from 'primeng/tabs';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-product-view',
  imports: [TabsModule, ButtonModule],
  templateUrl: './product-view.html',
  styleUrl: './product-view.scss'
})
export class ProductView {

}
