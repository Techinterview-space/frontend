import {
  Component,
  OnDestroy,
  OnInit,
  ChangeDetectionStrategy,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { SalarySourceType, UserSalary } from "@models/salaries/salary.model";
import { UserSalariesService } from "@services/user-salaries.service";
import { untilDestroyed } from "@shared/subscriptions/until-destroyed";
import { SalariesChart } from "./salaries-chart";
import { AuthService } from "@shared/services/auth/auth.service";
import { CookieService } from "ngx-cookie-service";
import { StubSalariesChart } from "./stub-salaries-chart";
import { DeveloperGrade } from "@models/enums";
import { SalaryChartGlobalFiltersData } from "../shared/global-filters-form-group";
import { GoogleAnalyticsService } from "ngx-google-analytics";
import { SalariesChartActivatedRoute } from "../shared/salaries-activated-route";
import {
  ApiBackendAbsoluteUrl,
  ClipboardCopier,
} from "@shared/value-objects/clipboard-copier";
import { CurrentUserSalaryLabelData } from "./current-user-salary-label-data";
import { LabelEntityDto } from "@services/label-entity.model";
import { ConvertObjectToHttpParams } from "@shared/value-objects/convert-object-to-http";
import { FileDownloadAnchor } from "@shared/value-objects/file-download-anchor";
import { MetaTagService } from "@services/meta-tags.service";
import { DateDifference } from "@shared/value-objects/date-difference";

@Component({
  templateUrl: "./salaries-chart.component.html",
  styleUrl: "./salaries-chart.component.scss",
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class SalariesChartComponent implements OnInit, OnDestroy {
  readonly isYourSalaryWithinMarketTitle = "Ваша зарплата «в рынке»?";

  salariesChart: SalariesChart | null = null;
  currentUserSalary: CurrentUserSalaryLabelData | null = null;
  filterData = new SalaryChartGlobalFiltersData();

  readonly activatedRoute: SalariesChartActivatedRoute;
  skills: Array<LabelEntityDto> = [];
  industries: Array<LabelEntityDto> = [];
  professions: Array<LabelEntityDto> = [];

  downloadedFile: File | null = null;

  showDataStub = false;
  shouldAddOwnSalary = false;
  openEditCurrentSalaryModal = false;
  showAdjustCurrentSalaryProfessionModal = false;
  isAuthenticated = false;
  hasPredefinedFilter = false;
  shouldShowSurveyBlock = false;
  kolesaImportedSalariesWasSelected = false;
  kolesaImportedDataAnalyticsSalariesWasSelected = false;
  noImportSourceWasSelected = true;
  showSalariesPaginatedTable = false;
  showThankYouForFeedback = false;
  showAddSalaryAlert = false;

  gradeFilter: DeveloperGrade | null = null;

  private initialLoading = true;

  constructor(
    private readonly service: UserSalariesService,
    private readonly router: Router,
    private readonly authService: AuthService,
    private readonly cookieService: CookieService,
    private readonly gtag: GoogleAnalyticsService,
    private readonly metaTagService: MetaTagService,
    activatedRouteSource: ActivatedRoute,
  ) {
    this.activatedRoute = new SalariesChartActivatedRoute(activatedRouteSource);
    this.metaTagService.setPageMetaTags(
      "Зарплаты в IT в Казахстане",
      "Актуальная статистика зарплат в IT по Казахстану: медианы, средние значения, распределения по специальностям, грейдам и типам компаний.",
      "/salaries",
      MetaTagService.DEFAULT_IMAGE_URL,
    );
  }

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
    this.activatedRoute
      .getQueryParams()
      .pipe(untilDestroyed(this))
      .subscribe((x) => {
        this.filterData = x;
        this.hasPredefinedFilter =
          this.filterData.grade != null ||
          this.filterData.profsInclude?.length > 0 ||
          this.filterData.cities?.length > 0;
        this.filterData.dateTo != null;

        this.load(this.filterData);
      });
  }

  load(data: SalaryChartGlobalFiltersData | null = null): void {
    this.salariesChart = null;
    this.shouldAddOwnSalary = false;
    this.currentUserSalary = null;
    this.showSalariesPaginatedTable = false;

    const shouldLoadSelectBoxItems =
      this.skills.length === 0 ||
      this.industries.length === 0 ||
      this.initialLoading;

    if (shouldLoadSelectBoxItems) {
      this.service
        .selectBoxItems()
        .pipe(untilDestroyed(this))
        .subscribe((x) => {
          this.skills = x.skills;
          this.industries = x.industries;
          this.professions = x.professions;

          this.loadChartWithFilter(data);
          this.initialLoading = false;
        });

      return;
    }

    this.loadChartWithFilter(data);
  }

  openAddSalaryAction(): void {
    if (this.isAuthenticated) {
      this.gtag.event("salary_add_modal_opened", "salary_chart");
      this.router.navigateByUrl("/salaries/add-new");
      return;
    }

    this.cookieService.set("url", this.router.url);
    this.authService.login().pipe(untilDestroyed(this)).subscribe();
  }

  openEditSalaryAction(): void {
    if (this.salariesChart?.currentUserSalary) {
      this.openEditCurrentSalaryModal = true;
      this.gtag.event("salary_edit_modal_opened", "salary_chart");
      return;
    }
  }

  closeEditSalaryAction(): void {
    this.openEditCurrentSalaryModal = false;
    this.gtag.event("salary_edit_modal_closed_without_editing", "salary_chart");
  }

  onSalaryUpdated(_salary: UserSalary): void {
    this.openEditCurrentSalaryModal = false;
    this.gtag.event("salary_updated", "salary_chart");
    this.load();
  }

  applyGlobalFilters(data: SalaryChartGlobalFiltersData): void {
    if (this.filterData.equals(data)) {
      return;
    }

    this.filterData = data;
    const selectedGrade = data.grade ? DeveloperGrade[data.grade] : "empty";
    const selectedSourceType =
      data.salarySourceTypes.length > 0
        ? SalarySourceType[data.salarySourceTypes[0]]
        : "empty";

    this.gtag.event(
      "salaries_filters_applied_grade",
      "salary_chart",
      selectedGrade,
    );
    this.gtag.event(
      "salaries_filters_applied_sourcetype",
      "salary_chart",
      selectedSourceType,
    );

    this.load(data);
  }

  resetGlobalFilters(): void {
    const newFilterData = new SalaryChartGlobalFiltersData();
    if (this.filterData.equals(newFilterData)) {
      return;
    }

    this.filterData = newFilterData;
    this.gtag.event("salaries_filters_reset", "salary_chart");

    if (this.router.url.indexOf("?") > 0) {
      this.router.navigateByUrl(
        this.router.url.substring(0, this.router.url.indexOf("?")),
      );
      return;
    }

    this.load();
  }

  share(data: SalaryChartGlobalFiltersData): void {
    this.filterData = data;
    this.gtag.event("salaries_share_clicked", "salary_chart");

    const currentUrl = new ApiBackendAbsoluteUrl("/chart-share").asString();
    const shareUrl = `${currentUrl}?${new ConvertObjectToHttpParams(
      this.filterData,
    ).get()}`;
    new ClipboardCopier(shareUrl).execute();
  }

  ngOnDestroy(): void {
    this.metaTagService.returnDefaultMetaTags();
  }

  hideOtherBlocks(): void {
    this.showThankYouForFeedback = true;
  }

  downloadCsv(): void {
    this.gtag.event("salaries_csv_download", "salary_chart");

    if (this.downloadedFile != null) {
      new FileDownloadAnchor(this.downloadedFile).execute(null);
      return;
    }

    this.service
      .downloadCsv()
      .pipe(untilDestroyed(this))
      .subscribe((file) => {
        this.downloadedFile = file;
        new FileDownloadAnchor(this.downloadedFile).execute(null);
      });
  }

  closeSurveyBlock(): void {
    this.shouldShowSurveyBlock = false;
  }

  private loadChartWithFilter(
    data: SalaryChartGlobalFiltersData | null = null,
  ): void {
    const filterToApply = {
      grade: data?.grade ?? null,
      profsInclude: data?.profsInclude ?? null,
      cities: data?.cities ?? null,
      skills: data?.skills ?? null,
      salarySourceTypes: data?.salarySourceTypes ?? [],
      quarterTo: data?.quarterTo ?? null,
      yearTo: data?.yearTo ?? null,
      dateTo: data?.dateTo?.toISOString() ?? null,
    };

    this.service
      .charts(filterToApply)
      .pipe(untilDestroyed(this))
      .subscribe((x) => {
        this.isAuthenticated = x.hasAuthentication;
        if (x.shouldAddOwnSalary) {
          this.shouldAddOwnSalary = this.isAuthenticated;
          this.showDataStub = true;
          this.salariesChart = new StubSalariesChart(x);
        } else {
          this.salariesChart = new SalariesChart(x, this.professions);
          this.currentUserSalary =
            x.currentUserSalary != null
              ? new CurrentUserSalaryLabelData(x.currentUserSalary)
              : null;

          const now = new Date(Date.now());
          this.showDataStub = false;
          this.shouldShowSurveyBlock = !x.hasRecentSurveyReply;
          this.showSalariesPaginatedTable = true;
          this.showAddSalaryAlert =
            x.currentUserSalary != null &&
            new DateDifference(x.currentUserSalary.createdAt, now)
              .differenceInMonths >= 12;

          // mgorbatyuk: 1 is a 'Developer' which I'm going to get rid off.
          const developerProfessionId = 1;
          this.showAdjustCurrentSalaryProfessionModal =
            x.currentUserSalary != null &&
            x.currentUserSalary.professionId === developerProfessionId;

          this.noImportSourceWasSelected =
            filterToApply.salarySourceTypes == null ||
            filterToApply.salarySourceTypes.length === 0;
          this.kolesaImportedSalariesWasSelected =
            filterToApply.salarySourceTypes.length > 0 &&
            filterToApply.salarySourceTypes[0] ==
              SalarySourceType.KolesaDevelopersCsv2022;
          this.kolesaImportedDataAnalyticsSalariesWasSelected =
            filterToApply.salarySourceTypes.length > 0 &&
            filterToApply.salarySourceTypes[0] ==
              SalarySourceType.KolesaDataAnalyticsCsv2024;
        }
      });
  }
}
