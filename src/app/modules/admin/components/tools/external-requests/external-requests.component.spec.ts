import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ReactiveFormsModule } from "@angular/forms";
import { provideRouter, RouterLink } from "@angular/router";
import { of } from "rxjs";
import { ApiService } from "@services/api.service";
import { TitleService } from "@services/title.service";
import { ExternalRequestsComponent } from "./external-requests.component";
import { AdminIntegrationsService } from "../../../services/admin-integrations.service";

describe("ExternalRequestsComponent", () => {
  let fixture: ComponentFixture<ExternalRequestsComponent>;
  let component: ExternalRequestsComponent;
  let get: jasmine.Spy;

  beforeEach(async () => {
    get = jasmine.createSpy("get").and.returnValue(
      of({
        items: [],
        totalCount: 56,
        estimatedCostUsd: 0.003,
        usageWithoutCostCount: 2,
      }),
    );
    await TestBed.configureTestingModule({
      imports: [CommonModule, ReactiveFormsModule, RouterLink],
      declarations: [ExternalRequestsComponent],
      providers: [
        AdminIntegrationsService,
        provideRouter([]),
        { provide: ApiService, useValue: { get } },
        {
          provide: TitleService,
          useValue: jasmine.createSpyObj(["setTitle", "resetTitle"]),
        },
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(ExternalRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("resets to page one on search and paginates only the filters applied by the user", () => {
    component.changePage(2);
    component.filters.setValue({
      service: " OpenAI ",
      model: "gpt-custom",
      outcome: "timeout",
      from: "2026-12-01",
      to: "2026-12-03",
    });
    component.applyFilters();

    const [url, options] = get.calls.mostRecent().args;
    expect(url).toBe("/api/admin/external-requests");
    expect(options.params.get("service")).toBe("OpenAI");
    expect(options.params.get("outcome")).toBe("timeout");
    expect(options.params.get("model")).toBe("gpt-custom");
    expect(options.params.get("fromUtc")).toBe(
      new Date(2026, 11, 1).toISOString(),
    );
    expect(options.params.get("toUtc")).toBe(
      new Date(2026, 11, 4).toISOString(),
    );
    expect(options.params.get("page")).toBe("1");

    component.filters.controls.service.setValue("Claude");
    component.changePage(2);
    const [, nextPageOptions] = get.calls.mostRecent().args;
    expect(nextPageOptions.params.get("service")).toBe("OpenAI");
    expect(nextPageOptions.params.get("page")).toBe("2");
  });

  it("does not request an invalid period", () => {
    component.filters.patchValue({ from: "2026-12-03", to: "2026-12-01" });
    component.applyFilters();
    expect(get).toHaveBeenCalledTimes(1);
    expect(component.filterError()).toBeTruthy();
  });
});
