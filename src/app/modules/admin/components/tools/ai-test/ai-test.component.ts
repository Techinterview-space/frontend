import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnDestroy,
  signal,
} from "@angular/core";
import { takeUntilDestroyed, toSignal } from "@angular/core/rxjs-interop";
import { FormBuilder, Validators } from "@angular/forms";
import { TitleService } from "@services/title.service";
import { finalize } from "rxjs";
import {
  AiApiMode,
  AiProvider,
  AiTestResult,
} from "../../../models/admin-integrations.model";
import { AdminIntegrationsService } from "../../../services/admin-integrations.service";

@Component({
  selector: "app-ai-test",
  templateUrl: "./ai-test.component.html",
  styleUrl: "../integration-details.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class AiTestComponent implements OnDestroy {
  private readonly destroyRef = inject(DestroyRef);
  private readonly title = inject(TitleService);
  private readonly integrations = inject(AdminIntegrationsService);
  private readonly formBuilder = inject(FormBuilder).nonNullable;

  readonly form = this.formBuilder.group({
    provider: this.formBuilder.control<AiProvider>("openai"),
    apiMode: this.formBuilder.control<AiApiMode>("chat"),
    model: ["", Validators.maxLength(200)],
    message: [
      "Ответь одним словом: работает.",
      [Validators.required, Validators.maxLength(4000)],
    ],
  });
  readonly provider = toSignal(this.form.controls.provider.valueChanges, {
    initialValue: this.form.controls.provider.value,
  });
  readonly isSending = signal(false);
  readonly result = signal<AiTestResult | null>(null);
  readonly requestError = signal(false);

  constructor() {
    this.title.setTitle("Проверка ИИ");
  }

  submit(): void {
    const { provider, apiMode, model, message } = this.form.getRawValue();
    if (this.form.invalid || !message.trim() || this.isSending()) {
      return;
    }

    this.isSending.set(true);
    this.result.set(null);
    this.requestError.set(false);
    this.integrations
      .testAi({
        provider,
        apiMode: provider === "claude" ? "chat" : apiMode,
        ...(model.trim() ? { model: model.trim() } : {}),
        message,
      })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSending.set(false)),
      )
      .subscribe({
        next: (result) => this.result.set(result),
        error: () => this.requestError.set(true),
      });
  }

  ngOnDestroy(): void {
    this.title.resetTitle();
  }
}
