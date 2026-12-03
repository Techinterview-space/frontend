import { Component, Input, ChangeDetectionStrategy } from "@angular/core";
import { AbstractControl, ValidationErrors } from "@angular/forms";

@Component({
  selector: "app-field-error",
  templateUrl: "./field-error.component.html",
  styleUrls: ["./field-error.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class FieldErrorComponent {
  @Input() field: AbstractControl | null = null;
  @Input() max: string | number | null = null;
  @Input() min: string | number | null = null;

  constructor() {}

  get shouldShowError(): boolean {
    if (this.field == null) {
      return false;
    }

    return this.tryReturnValid();
  }

  get errors(): ValidationErrors | null {
    return this.field?.errors ?? null;
  }

  private tryReturnValid(): boolean {
    try {
      return (
        this.field != null &&
        this.field.invalid &&
        (this.field.dirty || this.field.touched)
      );
    } catch (e) {
      throw Error("Cannot get valid property from the field");
    }
  }
}
