import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormBuilder } from "@angular/forms";
import { TitleService } from "@services/title.service";
import { finalize } from "rxjs";
import {
  ExternalRequestFilters,
  ExternalRequestOutcome,
  ExternalRequestPage,
  externalRequestOutcomeLabels,
} from "../../../models/admin-integrations.model";
import { AdminIntegrationsService } from "../../../services/admin-integrations.service";

@Component({
  selector: "app-external-requests",
  templateUrl: "./external-requests.component.html",
  styleUrl: "./external-requests.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ExternalRequestsComponent implements OnInit, OnDestroy {
  private readonly destroyRef = inject(DestroyRef);
  private readonly title = inject(TitleService);
  private readonly integrations = inject(AdminIntegrationsService);
  private readonly formBuilder = inject(FormBuilder).nonNullable;
  private appliedFilters: ExternalRequestFilters = {};

  readonly outcomeLabels = externalRequestOutcomeLabels;
  readonly pageSize = 25;
  readonly page = signal(1);
  readonly result = signal<ExternalRequestPage | null>(null);
  readonly isLoading = signal(true);
  readonly requestError = signal(false);
  readonly filterError = signal<string | null>(null);
  readonly filters = this.formBuilder.group({
    service: "",
    outcome: this.formBuilder.control<ExternalRequestOutcome | "">(""),
    model: "",
    from: "",
    to: "",
  });

  constructor() {
    this.title.setTitle("Внешние запросы");
  }

  ngOnInit(): void {
    this.loadPage(1);
  }

  applyFilters(): void {
    if (this.isLoading()) {
      return;
    }

    const { service, outcome, model, from, to } = this.filters.getRawValue();
    if (from && to && from > to) {
      this.filterError.set("Дата начала должна быть не позже даты окончания.");
      return;
    }

    this.filterError.set(null);
    this.appliedFilters = {
      service: service.trim(),
      model: model.trim(),
      outcome: outcome || undefined,
      fromUtc: this.dateBoundary(from),
      toUtc: this.dateBoundary(to, 1),
    };
    this.loadPage(1);
  }

  changePage(page: number): void {
    if (!this.isLoading() && page > 0) {
      this.loadPage(page);
    }
  }

  ngOnDestroy(): void {
    this.title.resetTitle();
  }

  private loadPage(page: number): void {
    this.isLoading.set(true);
    this.requestError.set(false);
    this.integrations
      .getRequests(this.appliedFilters, page, this.pageSize)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false)),
      )
      .subscribe({
        next: (result) => {
          this.page.set(page);
          this.result.set(result);
        },
        error: () => this.requestError.set(true),
      });
  }

  private dateBoundary(value: string, days = 0): string | undefined {
    if (!value) {
      return undefined;
    }

    const date = new Date(`${value}T00:00:00`);
    date.setDate(date.getDate() + days);
    return date.toISOString();
  }
}
