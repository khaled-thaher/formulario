import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {

  formRegistro: FormGroup;

  togglePassword: string = 'password';

  constructor() {
    this.formRegistro = new FormGroup({
      nombre: new FormControl('Mario', [
        // TODO: Hablar de esto
        Validators.required, Validators.minLength(2)
      ]),
      apellidos: new FormControl('Girón', [
        Validators.required, Validators.maxLength(15)
      ]),
      direccion: new FormControl(),
      email: new FormControl('mario@gmail.com', [
        Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,5}$/)
      ]),
      edad: new FormControl(null, [
        this.edadValidator
      ]),
      dni: new FormControl(null, [
        this.dniValidator
      ]),
      password: new FormControl('123Ab!', [
        Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{5,10}$/)
      ]),
      repite_password: new FormControl()
    }, [this.passwordValidator]);
  }

  onSubmit() {
    this.formRegistro.markAllAsTouched();
    if (this.formRegistro.valid) {
      console.log(this.formRegistro.value);
    }
  }

  checkError(controlName: string, errorName: string) {
    return this.formRegistro.get(controlName)?.hasError(errorName) && this.formRegistro.get(controlName)?.touched;
  }

  edadValidator(control: AbstractControl) {
    /* 
      Si todo va bien retornamos NULL
      Si no pasa la validación retornamos cualquier objeto diferente de NULL
    */
    const value = control.value;

    if (!value) return null;

    if (value >= 18 && value <= 65) {
      return null;
    }

    return { edadvalidator: true };
  }

  dniValidator(control: AbstractControl) {
    const dni = control.value;

    if (!dni) {
      return null;
    }

    if (!/^\d{8}[a-zA-Z]$/.test(dni)) {
      return { dnivalidator: true };
    }

    const relLetras = 'TRWAGMYFPDXBNJZSQVHLCKET';
    const numero = dni.substring(0, 8);
    const letra = dni.at(8);

    if (letra.toUpperCase() !== relLetras.at(numero % 23)) {
      return { dnivalidator: true };
    }

    return null;
  }

  passwordValidator(form: AbstractControl) {

    const passwordValue = form.get('password')?.value;
    const repitePasswordValue = form.get('repite_password')?.value;

    if (passwordValue !== repitePasswordValue) {
      form.get('repite_password')?.setErrors({ passwordvalidator: true });
      return { passwordvalidator: true };
    }

    return null;
  }

  mostrarPassword() {
    this.togglePassword = this.togglePassword === 'text' ? 'password' : 'text';
  }

}
