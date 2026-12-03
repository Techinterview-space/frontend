import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  ChangeDetectionStrategy,
} from "@angular/core";
import {
  SalariesAddingTrendChart,
  UserSalariesService,
} from "@services/user-salaries.service";
import { untilDestroyed } from "@shared/subscriptions/until-destroyed";
import { SalariesAddingChart } from "./salaries-adding-chart";
import { SalaryChartGlobalFiltersData } from "../../shared/global-filters-form-group";

@Component({
  selector: "app-salaries-adding-chart",
  templateUrl: "./salaries-adding-chart.component.html",
  styleUrl: "./salaries-adding-chart.component.scss",
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class SalariesAddingChartComponent implements OnInit, OnDestroy {
  @Input()
  filter: SalaryChartGlobalFiltersData | null = null;

  data: SalariesAddingTrendChart | null = null;
  chart: SalariesAddingChart | null = null;

  constructor(private readonly service: UserSalariesService) {}

  ngOnInit(): void {
    this.chart = null;
    this.service
      .addingSalariesaTrendChart({
        profsInclude: this.filter?.profsInclude ?? [],
        grade: this.filter?.grade ?? null,
        cities: this.filter?.cities ?? [],
      })
      .pipe(untilDestroyed(this))
      .subscribe((x) => {
        this.data = x;
        this.chart = new SalariesAddingChart(
          "canvas-adding-trend-chart",
          this.data,
        );
      });
  }

  // eslint-disable-next-line @angular-eslint/no-empty-lifecycle-method
  ngOnDestroy(): void {
    // Required for untilDestroyed
  }
}
