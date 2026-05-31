export interface CalculateRequest {
  area_sqm: number;
  light_fixtures: number;
}

export interface CalculateResponse {
  area_sqm: number;
  light_fixtures: number;
  area_cost: number;
  fixtures_cost: number;
  total_price: number;
  currency: string;
}

export interface LeadRequest {
  name: string;
  phone: string;
  callback_time?: string;
}

export interface LeadResponse {
  id: number;
  name: string;
  phone: string;
  callback_time: string | null;
  message: string;
}

export interface ApiError {
  detail: string | { msg: string; type: string }[];
}

export interface FinishOption {
  id: string;
  name: string;
  description: string;
}
