import {
  Component,
  Input,
  AfterViewInit,
  ChangeDetectionStrategy,
} from "@angular/core";
import { ItemsPerDayChartData } from "@shared/value-objects/items-per-day-chart-data";
import { ItemsPerDayChart } from "./items-per-day-chart";

@Component({
  selector: "app-items-per-day-chart",
  templateUrl: "./items-per-day-chart.component.html",
  styleUrl: "./items-per-day-chart.component.scss",
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ItemsPerDayChartComponent implements AfterViewInit {
  @Input()
  title: string | null = null;

  @Input()
  datasetTitle: string | null = null;

  @Input()
  source: ItemsPerDayChartData | null = null;

  chartData: ItemsPerDayChart | null = null;

  readonly canvasId = "canvas_" + Math.random().toString(36);

  constructor() {}

  ngAfterViewInit() {
    this.initChart();
  }

  private initChart(): void {
    if (this.source == null) {
      return;
    }

    this.chartData = new ItemsPerDayChart(
      this.canvasId,
      this.datasetTitle ?? "Тренд данных",
      this.source,
    );

    const chartEl = document.getElementById(this.canvasId);
    if (chartEl != null && chartEl.parentElement != null) {
      chartEl.style.height = chartEl?.parentElement.style.height ?? "100%";
    }
  }
}
