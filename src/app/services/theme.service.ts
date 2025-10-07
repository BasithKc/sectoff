import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'sectoff-theme';
  
  // Signal for reactive theme changes
  public currentTheme = signal<Theme>(this.getInitialTheme());

  constructor() {
    // Only apply theme in browser environment
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      this.applyTheme(this.currentTheme());
    }
  }

  private getInitialTheme(): Theme {
    // Check if we're in browser environment
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return 'light'; // Default for SSR
    }

    // Check localStorage first
    const savedTheme = localStorage.getItem(this.THEME_KEY) as Theme;
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      return savedTheme;
    }

    // Fallback to system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    return 'light';
  }

  public toggleTheme(): void {
    const newTheme: Theme = this.currentTheme() === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  public setTheme(theme: Theme): void {
    this.currentTheme.set(theme);
    
    // Only use localStorage in browser environment
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.setItem(this.THEME_KEY, theme);
    }
    this.applyTheme(theme);
  }

  private applyTheme(theme: Theme): void {
    // Only apply theme in browser environment
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const body = document.body;
    const html = document.querySelector('html');
    
    // Remove existing theme classes
    body.classList.remove('light-theme', 'dark-theme');
    html?.classList.remove('my-app-dark');

    // Add new theme class
    body.classList.add(`${theme}-theme`);
    
    // Apply PrimeNG dark mode class
    if (theme === 'dark') {
      body.classList.add('my-app-dark');
      html?.classList.add('my-app-dark');
    } else {
      body.classList.remove('my-app-dark');
      html?.classList.remove('my-app-dark');
    }
  }

  public isDarkMode(): boolean {
    return this.currentTheme() === 'dark';
  }
}
