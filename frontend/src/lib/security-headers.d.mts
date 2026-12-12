export interface SecurityHeaderOptions {
  apiUrl?: string;
  isProduction: boolean;
}

export interface SecurityHeader {
  key: string;
  value: string;
}

export declare function buildSecurityHeaders(
  options: SecurityHeaderOptions
): SecurityHeader[];

export declare function buildContentSecurityPolicy(
  options: SecurityHeaderOptions
): string;
