import {
  Component,
  Input,
  AfterViewInit,
  ChangeDetectionStrategy,
} from "@angular/core";
import { SalariesChartJsObject } from "./salaries-chart-js-object";
import { SalariesByMoneyBarChart } from "@services/user-salaries.service";

@Component({
  selector: "app-salaries-by-grades-chart",
  templateUrl: "./salaries-by-grades-chart.component.html",
  styleUrl: "./salaries-by-grades-chart.component.scss",
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class SalariesByGradesChartComponent
  implements AfterViewInit
{
  @Input()
  chart: SalariesByMoneyBarChart | null = null;

  @Input()
  title: string | null = null;

  chartDataLocal: SalariesChartJsObject | null = null;

  readonly canvasId = "canvas_" + Math.random().toString(36);

  constructor() {}

  ngAfterViewInit() {
    this.initChart();
  }

  private initChart(): void {
    if (this.chart == null) {
      return;
    }

    this.chartDataLocal = new SalariesChartJsObject(this.canvasId, this.chart);

    const chartEl = document.getElementById(this.canvasId);
    if (chartEl != null && chartEl.parentElement != null) {
      chartEl.style.height = chartEl?.parentElement.style.height ?? "100%";
    }
  }
}
