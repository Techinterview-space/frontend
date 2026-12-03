import { Component, Input, ChangeDetectionStrategy } from "@angular/core";

@Component({
  selector: "app-data-loader",
  templateUrl: "./data-loading-info-block.component.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class DataLoadingInfoBlockComponent {
  @Input()
  title = "Загрузка данных";
}
