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
import { ActivatedRoute } from "@angular/router";
import { TitleService } from "@services/title.service";
import { catchError, filter, map, of, switchMap, tap } from "rxjs";
import {
  ExternalRequestLogDetail,
  externalRequestOutcomeLabels,
} from "../../../models/admin-integrations.model";
import { AdminIntegrationsService } from "../../../services/admin-integrations.service";

@Component({
  selector: "app-external-request-detail",
  templateUrl: "./external-request-detail.component.html",
  styleUrl: "../integration-details.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ExternalRequestDetailComponent implements OnInit, OnDestroy {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(TitleService);
  private readonly integrations = inject(AdminIntegrationsService);

  readonly outcomeLabels = externalRequestOutcomeLabels;
  readonly detail = signal<ExternalRequestLogDetail | null>(null);
  readonly isLoading = signal(true);
  readonly requestError = signal<string | null>(null);

  constructor() {
    this.title.setTitle("Внешний запрос");
  }

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => params.get("id")),
        filter((id): id is string => id !== null),
        tap(() => {
          this.isLoading.set(true);
          this.detail.set(null);
          this.requestError.set(null);
        }),
        switchMap((id) =>
          this.integrations.getRequest(id).pipe(
            catchError((error) => {
              this.requestError.set(
                error.status === 404
                  ? "Запись не найдена или срок её хранения истёк."
                  : "Не удалось загрузить запись.",
              );
              return of(null);
            }),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((detail) => {
        this.detail.set(detail);
        this.isLoading.set(false);
      });
  }

  ngOnDestroy(): void {
    this.title.resetTitle();
  }
}
