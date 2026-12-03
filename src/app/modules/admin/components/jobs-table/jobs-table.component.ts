import { Component, Input, ChangeDetectionStrategy } from "@angular/core";
import { JobItem } from "./job-item";

@Component({
  selector: "app-jobs-table",
  templateUrl: "./jobs-table.component.html",
  styleUrls: ["./jobs-table.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class JobsTableComponent {
  @Input()
  items: Array<JobItem> = [];
}
