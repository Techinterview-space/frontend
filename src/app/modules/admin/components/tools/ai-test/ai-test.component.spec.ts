import { ComponentFixture, TestBed } from "@angular/core/testing";
import { of, Subject } from "rxjs";
import { ApiService } from "@services/api.service";
import { TitleService } from "@services/title.service";
import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { provideRouter, RouterLink } from "@angular/router";
import { AiTestComponent } from "./ai-test.component";
import { AdminIntegrationsService } from "../../../services/admin-integrations.service";
import { AiTestResult } from "../../../models/admin-integrations.model";

describe("AiTestComponent", () => {
  let fixture: ComponentFixture<AiTestComponent>;
  let component: AiTestComponent;
  let post: jasmine.Spy;
  const result: AiTestResult = {
    success: true,
    text: "<b>Онлайн</b>",
    model: "custom-model-2026",
    statusCode: 200,
    error: null,
    logId: "log-123",
    inputTokens: 5,
    cachedInputTokens: 0,
    cacheWriteInputTokens: null,
    outputTokens: 2,
    reasoningTokens: null,
    totalTokens: 7,
    estimatedCostUsd: 0.000005,
  };

  beforeEach(async () => {
    post = jasmine.createSpy("post").and.returnValue(of(result));
    await TestBed.configureTestingModule({
      imports: [CommonModule, ReactiveFormsModule, RouterLink],
      declarations: [AiTestComponent],
      providers: [
        AdminIntegrationsService,
        provideRouter([]),
        { provide: ApiService, useValue: { post } },
        {
          provide: TitleService,
          useValue: jasmine.createSpyObj(["setTitle", "resetTitle"]),
        },
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(AiTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("sends a custom model and edited message through the selected API", () => {
    component.form.setValue({
      provider: "openai",
      apiMode: "responses",
      model: " custom-model-2026 ",
      message: "Мой текст",
    });
    component.submit();
    fixture.detectChanges();

    expect(post).toHaveBeenCalledOnceWith("/api/admin/ai-test", {
      provider: "openai",
      apiMode: "responses",
      model: "custom-model-2026",
      message: "Мой текст",
    });
    const responseText: HTMLElement =
      fixture.nativeElement.querySelector("pre");
    expect(responseText.textContent).toBe("<b>Онлайн</b>");
    expect(responseText.querySelector("b")).toBeNull();
    expect(
      fixture.nativeElement.querySelector('a[href$="/log-123"]'),
    ).not.toBeNull();
  });

  it("uses Claude chat and prevents a second submission while the first is running", () => {
    post.and.returnValue(new Subject<AiTestResult>());
    component.form.setValue({
      provider: "claude",
      apiMode: "responses",
      model: "",
      message: "Мой текст",
    });
    component.submit();
    component.submit();

    expect(post).toHaveBeenCalledOnceWith("/api/admin/ai-test", {
      provider: "claude",
      apiMode: "chat",
      message: "Мой текст",
    });
    expect(component.isSending()).toBeTrue();
  });

  it("does not send a blank message", () => {
    component.form.controls.message.setValue("   ");
    component.submit();
    expect(post).not.toHaveBeenCalled();
  });
});
