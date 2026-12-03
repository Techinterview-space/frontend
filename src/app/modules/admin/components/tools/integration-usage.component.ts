import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { AiUsage } from "../../models/admin-integrations.model";

@Component({
  selector: "app-integration-usage",
  templateUrl: "./integration-usage.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class IntegrationUsageComponent {
  readonly usage = input.required<AiUsage>();
}
