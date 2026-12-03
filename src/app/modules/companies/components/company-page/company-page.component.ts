import {
  Component,
  OnDestroy,
  OnInit,
  ChangeDetectionStrategy,
} from "@angular/core";
import { Router } from "@angular/router";
import { ActivatedRoute } from "@angular/router";
import { ViewportScroller } from "@angular/common";
import { Company, CompanyReview } from "@models/companies.model";
import { CompaniesService } from "@services/companies.service";
import { TitleService } from "@services/title.service";
import { JsonLdService } from "@services/json-ld.service";
import { MetaTagService } from "@services/meta-tags.service";
import { AlertService } from "@shared/components/alert/services/alert.service";
import { AuthService } from "@shared/services/auth/auth.service";
import { untilDestroyed } from "@shared/subscriptions/until-destroyed";
import { CookieService } from "ngx-cookie-service";
import { GoogleAnalyticsService } from "ngx-google-analytics";
import { CompanyResolverData } from "../../resolvers/company.resolver";

@Component({
  templateUrl: "./company-page.component.html",
  styleUrls: ["./company-page.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CompanyPageComponent implements OnInit, OnDestroy {
  company: Company | null = null;
  isAuthenticated = false;

  private previousPage: number | null = null;
  private previousSearchQuery: string | null = null;
  private previousWithRating: boolean | null = null;

  constructor(
    private readonly service: CompaniesService,
    private readonly title: TitleService,
    private readonly metaTagService: MetaTagService,
    private readonly jsonLdService: JsonLdService,
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private readonly authService: AuthService,
    private readonly cookieService: CookieService,
    private readonly gtag: GoogleAnalyticsService,
    private readonly alertService: AlertService,
    private readonly viewportScroller: ViewportScroller,
  ) {
    const queryParams = this.router.getCurrentNavigation()?.extras.state;
    if (queryParams) {
      this.previousPage = queryParams["page"] || null;
      this.previousSearchQuery = queryParams["search"] || null;
      this.previousWithRating = queryParams["withRating"] === "true";
    }
  }

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated();

    // Get resolved data (fetched before component loads for SSR meta tags)
    this.activatedRoute.data
      .pipe(untilDestroyed(this))
      .subscribe((data: { companyData?: CompanyResolverData }) => {
        if (data.companyData?.company) {
          this.initializeCompany(data.companyData.company);
        }
      });
  }

  private initializeCompany(company: Company): void {
    this.company = company;
    this.company.description = this.company.description?.replace(
      /\n/g,
      "<br />",
    );

    // Set dynamic meta tags for SSR/social sharing (also sets title)
    this.metaTagService.setCompanyMetaTags({
      companyName: this.company.name,
      rating: this.company.rating,
      reviewsCount: this.company.reviewsCount,
      slug: this.company.slug,
    });

    // JSON-LD structured data for GEO
    const companyUrl = `https://techinterview.space/companies/${this.company.slug}`;
    if (this.company.reviewsCount > 0) {
      this.jsonLdService.setEmployerAggregateRating(
        this.company.name,
        companyUrl,
        this.company.rating,
        this.company.reviewsCount,
      );
    }

    if (this.company.reviews?.length > 0) {
      this.jsonLdService.setReviews(
        this.company.name,
        this.company.reviews.map((r) => ({
          rating: r.totalRating,
          datePublished: new Date(r.createdAt).toISOString().split("T")[0],
        })),
      );
    }

    this.jsonLdService.setBreadcrumbList([
      { name: "Home", url: "https://techinterview.space" },
      { name: "Companies", url: "https://techinterview.space/companies" },
      { name: this.company.name },
    ]);

    this.gtag.event(
      "company_review_company_page_viewed",
      "company_reviews",
      this.company.name,
    );

    // Handle fragment scrolling after data is loaded
    this.scrollToFragmentIfExists();
  }

  private scrollToFragmentIfExists(): void {
    this.activatedRoute.fragment
      .pipe(untilDestroyed(this))
      .subscribe((fragment: string | null) => {
        if (fragment) {
          // Delay to ensure DOM is fully rendered after async data load
          setTimeout(() => {
            this.viewportScroller.scrollToAnchor(fragment);
          }, 100);
        }
      });
  }

  goBackToList(): void {
    if (this.previousPage) {
      const queryParams: any = { page: this.previousPage };

      if (this.previousSearchQuery) {
        queryParams.search = this.previousSearchQuery;
      }

      if (this.previousWithRating) {
        queryParams.withRating = this.previousWithRating;
      }

      this.router.navigate(["/companies"], { queryParams });
    } else {
      this.router.navigate(["/companies"]);
    }
  }

  leaveReview(): void {
    if (this.company == null) {
      return;
    }

    const url = `/companies/${this.company.id}/add-review`;
    if (this.isAuthenticated) {
      this.gtag.event("company_review_add_review_clicked", "company_reviews");
      this.router.navigateByUrl(url);
      return;
    }

    this.cookieService.set("url", url);
    this.authService.login().pipe(untilDestroyed(this)).subscribe();
  }

  ngOnDestroy(): void {
    this.title.resetTitle();
    this.metaTagService.returnDefaultMetaTags();
    this.jsonLdService.removeAll();
  }

  likeClicked(review: CompanyReview): void {
    if (this.company == null) {
      return;
    }

    this.gtag.event(
      "company_review_review_liked",
      "company_reviews",
      this.company.name,
    );

    this.service
      .likeReview(this.company.id, review.id)
      .pipe(untilDestroyed(this))
      .subscribe((_x) => {
        this.alertService.success("Голос сохранен");
      });
  }

  dislikeClicked(review: CompanyReview): void {
    if (this.company == null) {
      return;
    }

    this.gtag.event(
      "company_review_review_disliked",
      "company_reviews",
      this.company.name,
    );

    this.service
      .dislikeReview(this.company.id, review.id)
      .pipe(untilDestroyed(this))
      .subscribe((_x) => {
        this.alertService.success("Голос сохранен");
      });
  }

  clickWhileDisabledForAnonymous(): void {
    this.alertService.warn("Необходимо авторизоваться, чтобы оценивать отзывы");
  }

  copyReviewLink(review: CompanyReview): void {
    const url = `${window.location.origin}/companies/${review.companyId}#review-${review.id}`;

    // Check if clipboard API is available
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => {
          this.alertService.success("Ссылка скопирована в буфер обмена");
          this.gtag.event(
            "company_review_link_copied",
            "company_reviews",
            this.company?.name ?? review.companyId,
          );
        })
        .catch(() => {
          this.alertService.error("Не удалось скопировать ссылку");
        });
    } else {
      // Fallback for browsers without clipboard API support
      this.alertService.warn(
        "Автоматическое копирование не поддерживается. Используйте кнопку 'Поделиться' браузера",
      );
    }
  }
}
