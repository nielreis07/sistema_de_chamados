import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  loginForm: FormGroup;
  cadastroForm: FormGroup;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  loading = false;
  cadastrando = false;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false]
    });

    this.cadastroForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      password_confirmation: ['', [Validators.required]]
    }, {
      validators: this.passwordsMatchValidator
    });
  }

  private passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirm = control.get('password_confirmation')?.value;

    if (password && confirm && password !== confirm) {
      control.get('password_confirmation')?.setErrors({ mismatch: true });
      return { mismatch: true };
    }

    const confirmControl = control.get('password_confirmation');
    if (confirmControl?.hasError('mismatch')) {
      confirmControl.setErrors(null);
    }

    return null;
  }

  async onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = null;

    const { email, password } = this.loginForm.value;

    try {
      await this.authService.login(email, password);
      this.successMessage = 'Login realizado com sucesso!';

      setTimeout(() => {
        this.router.navigate(['/chamados']);
      }, 1000);
    } catch (error: any) {
      console.error('Erro no login:', error);
      this.errorMessage = error?.error?.message || error?.message || 'Credenciais inválidas';
    } finally {
      this.loading = false;
    }
  }

  async onCadastrar() {
    if (this.cadastroForm.invalid) {
      this.cadastroForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = null;
    this.successMessage = null;

    const { name, email, password, password_confirmation } = this.cadastroForm.value;

    try {
      await this.authService.register(name, email, password, password_confirmation);
      this.successMessage = 'Cadastro realizado com sucesso! Redirecionando...';
      this.cadastroForm.reset();

      setTimeout(() => {
        this.cadastrando = false;
        this.router.navigate(['/chamados']);
      }, 2000);

    } catch (error: any) {
      console.error('Erro no cadastro:', error);

      if (error?.error?.errors) {
        const firstError = Object.values(error.error.errors)[0];
        this.errorMessage = Array.isArray(firstError) ? firstError[0] : firstError;
      } else {
        this.errorMessage = error?.error?.message || error?.message || 'Erro ao cadastrar. Tente novamente.';
      }
    } finally {
      this.loading = false;
    }
  }

  toggleCadastro() {
    this.cadastrando = !this.cadastrando;
    this.errorMessage = null;
    this.successMessage = null;
    this.loginForm.reset();
    this.cadastroForm.reset();
  }

  hasError(formGroup: FormGroup, fieldName: string): boolean {
    const field = formGroup.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(formGroup: FormGroup, fieldName: string): string {
    const field = formGroup.get(fieldName);

    if (field?.hasError('required')) {
      return 'Este campo é obrigatório';
    }
    if (field?.hasError('email')) {
      return 'Email inválido';
    }
    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Mínimo de ${minLength} caracteres`;
    }
    if (field?.hasError('mismatch')) {
      return 'As senhas não coincidem';
    }

    return '';
  }

  async onLogout() {
    await this.authService.logout();
  }
}