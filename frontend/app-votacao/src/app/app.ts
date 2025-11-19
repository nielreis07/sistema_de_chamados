import { Component, signal } from '@angular/core';
import { Votos } from './components/votos/votos';
import { Chamados } from './components/chamados/chamados';
import { Users } from './components/users/users';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Votos, Chamados, Users, RouterModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('votacao');

  constructor(private authService: AuthService, private router: Router) { }

  onLogout(): void {
    if (this.authService.isAuthenticated()) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      this.router.navigate(['/login']);
    }
  }

  onAbrirChamado(): void {
    this.router.navigate(['/criar-chamado']);
  }

  onVoltarParaChamados(): void {
    this.router.navigate(['/chamados']);
  }
}
