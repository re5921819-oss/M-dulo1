import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[estadoProducto][ngModel]',
  standalone: false,
  providers: [{
    provide: NG_VALIDATORS,
    useExisting: forwardRef(() => EstadoProductoDirective),
    multi: true,
  }],
})

export class EstadoProductoDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    return control.value === 'Activo' || control.value === 'Inactivo'? null: { estadoProducto: true };
  }
}
