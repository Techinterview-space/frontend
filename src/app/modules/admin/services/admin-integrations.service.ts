import { HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService } from "@services/api.service";
import {
  AiTestRequest,
  AiTestResult,
  ExternalRequestFilters,
  ExternalRequestLogDetail,
  ExternalRequestPage,
} from "../models/admin-integrations.model";

@Injectable()
export class AdminIntegrationsService {
  constructor(private readonly api: ApiService) {}

  getRequests(filters: ExternalRequestFilters, page: number, pageSize: number) {
    let params = new HttpParams().set("page", page).set("pageSize", pageSize);
    for (const [key, value] of Object.entries(filters)) {
      if (value) {
        params = params.set(key, value);
      }
    }

    return this.api.get<ExternalRequestPage>("/api/admin/external-requests", {
      params,
    });
  }

  getRequest(id: string) {
    return this.api.get<ExternalRequestLogDetail>(
      `/api/admin/external-requests/${encodeURIComponent(id)}`,
    );
  }

  testAi(request: AiTestRequest) {
    return this.api.post<AiTestResult>("/api/admin/ai-test", request);
  }
}
