import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { AdminRoutingModule } from "./admin-routing.module";
import { SharedModule } from "@shared/shared.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgSelectModule } from "@ng-select/ng-select";
import { BackgroundJobsComponent } from "./components/background-jobs/background-jobs.component";
import { HealthCheckTableComponent } from "./components/health-check-table/health-check-table.component";
import { JobsTableComponent } from "./components/jobs-table/jobs-table.component";
import { InterviewTemplatesAdminPageComponent } from "./components/interviews/interview-templates-admin-page/interview-templates-admin-page.component";
import { UsersAdminPageComponent } from "./components/users/users-admin-page/users-admin-page.component";
import { AdminStartPageComponent } from "./components/admin-start-page/admin-start-page.component";
import { SalariesAdminPageComponent } from "./components/salaries/salaries-admin-page/salaries-admin-page.component";
import { SalariesAdminPaginatedTableComponent } from "./components/salaries/salaries-admin-paginated-table/salaries-admin-paginated-table.component";
import { SalariesNotInStatsAdminPageComponent } from "./components/salaries/salaries-not-in-stat-admin-page/salaries-not-in-stat-admin-page.component";
import { SkillsPaginatedTableComponent } from "./components/label-entities/skills-paginated-table/skills-paginated-table.component";
import { WorkIndustriesPaginatedTableComponent } from "./components/label-entities/work-industries-paginated-table/work-indusrties-paginated-table.component";
import { ProfessionsPaginatedTableComponent } from "./components/label-entities/professions-paginated-table/professions-paginated-table.component";
import { TelegramUserSettingsComponent } from "./components/telegram/telegram-user-settings/telegram-user-settings.component";
import { SourcedSalariesAdminPageComponent } from "./components/salaries/sourced-salaries-admin-page/sourced-salaries-admin-page.component";
import { StatDataCacheRecordsComponent } from "./components/telegram/salaries-stat-subscriptions/stat-data-cache-records.component";
import { GenerateQrPageComponent } from "./components/generate-qr-code-page/generate-qr-page.component";
import { CurrenciesPageComponent } from "./components/currencies-page/currencies-page.component";
import { AdminDashboardService } from "./services/admin-dashboard.service";
import { GitHubAdminService } from "@services/github-admin.service";
import { OpenAiPromptsService } from "@services/openai-prompts.service";
import { CompaniesAdminPageComponent } from "./components/companies/companies-admin-page/companies-admin-page.component";
import { CompanyAdminPageComponent } from "./components/companies/company-admin-page/company-admin-page.component";
import { ReviewsToApprovePageComponent } from "./components/companies/reviews-to-approve/reviews-to-approve-page.component";
import { GitHubProfilesPageComponent } from "./components/github/github-profiles-page/github-profiles-page.component";
import { GitHubChatsPageComponent } from "./components/github/github-chats-page/github-chats-page.component";
import { GitHubJobsPageComponent } from "./components/github/github-jobs-page/github-jobs-page.component";
import { OpenAiPromptsAdminPageComponent } from "./components/openai-prompts/openai-prompts-admin-page.component";
import { CompanyReviewsTelegramSubscriptionsService } from "@services/company-reviews-telegram.service";
import { CompanyReviewsStatSubscriptionsComponent } from "./components/telegram/reviews-stat-subscriptions/reviews-stat-subscriptions.component";
import { JobPostingMessageSubscriptionsComponent } from "./components/telegram/job-posting-message-subscriptions/job-posting-message-subscriptions.component";
import { TelegramBotConfigurationsComponent } from "./components/telegram/telegram-bot-configurations/telegram-bot-configurations.component";
import { JobPostingMessageSubscriptionsService } from "@services/job-posting-message-subscriptions.service";
import { TelegramSubscriptionsService } from "@services/telegram-subscriptions.service";
import { HistoricalDataTemplatesComponent } from "./components/salaries/historical-data-templates/historical-data-templates.component";
import { SalariesHistoricalDataTemplatesService } from "@services/salaries-historical-data-templates.service";
import { AdminEmailService } from "@services/admin-email.service";
import { SendEmailPageComponent } from "./components/tools/send-email-page/send-email-page.component";
import { AiTestComponent } from "./components/tools/ai-test/ai-test.component";
import { ExternalRequestsComponent } from "./components/tools/external-requests/external-requests.component";
import { ExternalRequestDetailComponent } from "./components/tools/external-requests/external-request-detail.component";
import { IntegrationUsageComponent } from "./components/tools/integration-usage.component";
import { AdminIntegrationsService } from "./services/admin-integrations.service";
import { M2mClientsListComponent } from "./components/m2m-clients/m2m-clients-list.component";
import { M2mClientCreateComponent } from "./components/m2m-clients/m2m-client-create.component";
import { M2mClientDetailComponent } from "./components/m2m-clients/m2m-client-detail.component";
import { M2mClientsService } from "./services/m2m-clients.service";
import { SurveysAdminService } from "./services/surveys-admin.service";
import { SurveyRepliesAdminPageComponent } from "./components/surveys/survey-replies-admin-page.component";
import { ChannelStatsAdminPageComponent } from "./components/channel-stats/channel-stats-admin-page.component";
import { ChannelStatsAdminService } from "@services/channel-stats-admin.service";
import { VacanciesAdminPageComponent } from "./components/vacancies/vacancies-admin-page/vacancies-admin-page.component";

const adminServices = [
  AdminIntegrationsService,
  AdminDashboardService,
  GitHubAdminService,
  OpenAiPromptsService,
  CompanyReviewsTelegramSubscriptionsService,
  JobPostingMessageSubscriptionsService,
  TelegramSubscriptionsService,
  SalariesHistoricalDataTemplatesService,
  AdminEmailService,
  M2mClientsService,
  SurveysAdminService,
  ChannelStatsAdminService,
];

@NgModule({
  declarations: [
    BackgroundJobsComponent,
    HealthCheckTableComponent,
    JobsTableComponent,
    InterviewTemplatesAdminPageComponent,
    UsersAdminPageComponent,
    AdminStartPageComponent,
    SalariesAdminPageComponent,
    SalariesAdminPaginatedTableComponent,
    SalariesNotInStatsAdminPageComponent,
    SourcedSalariesAdminPageComponent,
    SkillsPaginatedTableComponent,
    WorkIndustriesPaginatedTableComponent,
    ProfessionsPaginatedTableComponent,
    TelegramUserSettingsComponent,
    StatDataCacheRecordsComponent,
    CurrenciesPageComponent,
    GenerateQrPageComponent,
    CompaniesAdminPageComponent,
    CompanyAdminPageComponent,
    ReviewsToApprovePageComponent,
    GitHubProfilesPageComponent,
    GitHubChatsPageComponent,
    GitHubJobsPageComponent,
    OpenAiPromptsAdminPageComponent,
    CompanyReviewsStatSubscriptionsComponent,
    JobPostingMessageSubscriptionsComponent,
    TelegramBotConfigurationsComponent,
    HistoricalDataTemplatesComponent,
    SendEmailPageComponent,
    AiTestComponent,
    ExternalRequestsComponent,
    ExternalRequestDetailComponent,
    IntegrationUsageComponent,
    M2mClientsListComponent,
    M2mClientCreateComponent,
    M2mClientDetailComponent,
    SurveyRepliesAdminPageComponent,
    ChannelStatsAdminPageComponent,
    VacanciesAdminPageComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    AdminRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
  ],
  providers: adminServices,
  exports: [],
})
export class AdminModule {}
