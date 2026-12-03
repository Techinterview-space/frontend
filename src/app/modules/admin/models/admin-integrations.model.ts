export type ExternalRequestOutcome =
  | "pending"
  | "response"
  | "timeout"
  | "cancelled"
  | "network_error";

export const externalRequestOutcomeLabels: Record<
  ExternalRequestOutcome,
  string
> = {
  pending: "В процессе",
  response: "Получен ответ",
  timeout: "Таймаут",
  cancelled: "Отменён",
  network_error: "Ошибка соединения",
};

export interface AiUsage {
  inputTokens: number | null;
  cachedInputTokens: number | null;
  cacheWriteInputTokens: number | null;
  outputTokens: number | null;
  reasoningTokens: number | null;
  totalTokens: number | null;
  estimatedCostUsd: number | null;
}

export interface ExternalRequestLogItem extends AiUsage {
  id: string;
  service: string;
  method: string;
  url: string;
  startedAtUtc: string | Date;
  expiresAtUtc: string | Date;
  durationMs: number | null;
  statusCode: number | null;
  outcome: ExternalRequestOutcome;
  error: string | null;
  correlationId: string | null;
  providerRequestId: string | null;
  requestedModel: string | null;
  responseModel: string | null;
  priceVersion: string | null;
}

export interface ExternalRequestLogDetail extends ExternalRequestLogItem {
  requestBody: string | null;
  responseBody: string | null;
  requestBodyTruncated: boolean;
  responseBodyTruncated: boolean;
}

export interface ExternalRequestFilters {
  service?: string;
  outcome?: ExternalRequestOutcome;
  model?: string;
  fromUtc?: string;
  toUtc?: string;
}

export interface ExternalRequestPage {
  items: ExternalRequestLogItem[];
  totalCount: number;
  estimatedCostUsd: number;
  usageWithoutCostCount: number;
}

export type AiProvider = "openai" | "claude";
export type AiApiMode = "chat" | "responses";

export interface AiTestRequest {
  provider: AiProvider;
  apiMode: AiApiMode;
  model?: string;
  message: string;
}

export interface AiTestResult extends AiUsage {
  success: boolean;
  text: string | null;
  model: string | null;
  statusCode: number | null;
  error: string | null;
  logId: string | null;
}
