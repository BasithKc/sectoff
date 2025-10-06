import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ThemeService } from '../../../services/theme.service';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-header',
  imports: [RouterModule, InputTextModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  private themeService = inject(ThemeService);
  
  // Expose theme service properties to template
  currentTheme = this.themeService.currentTheme;
  isDarkMode = this.themeService.isDarkMode.bind(this.themeService);

  toggleDarkMode() {
    this.themeService.toggleTheme();
  }
}
