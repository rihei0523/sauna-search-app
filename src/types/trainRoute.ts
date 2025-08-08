export interface Station {
  id: string;
  name: string;
  line: string;
  prefecture: string;
  latitude: number;
  longitude: number;
  exitPositions: ExitPosition[];
}

export interface ExitPosition {
  name: string;
  carNumbers: number[];
  walkingTime: number; // minutes
  exitNumber?: string;
}

export interface TrainLine {
  id: string;
  name: string;
  color: string;
  stations: Station[];
  carCount: number;
}

export interface RouteSegment {
  id: string;
  from: Station;
  to: Station;
  line: TrainLine;
  departureTime: string;
  arrivalTime: string;
  duration: number; // minutes
  trainType: string; // 普通, 快速, 急行など
  carCount: number; // 車両数
  recommendedCar?: number; // 推奨車両
  transferInfo?: TransferInfo;
  exitInfo?: ExitInfo;
}

export interface TransferInfo {
  nextLine: string;
  walkingTime: number; // minutes
  recommendedCar: number;
  platform: string;
  direction: 'forward' | 'backward' | 'same';
}

export interface ExitInfo {
  recommendedExit: string;
  walkingTime: number; // minutes
  recommendedCar: number;
  exitNumber?: string;
}

export interface Route {
  id: string;
  segments: RouteSegment[];
  totalDuration: number; // minutes
  totalCost: number; // yen
  transferCount: number;
  createdAt: string;
}

export interface RouteSearchRequest {
  from: string;
  to: string;
  departureTime?: string;
  arrivalTime?: string;
  searchType: 'departure' | 'arrival' | 'first' | 'last';
  useExpress?: boolean;
  maxTransfers?: number;
}

export interface RouteSearchResponse {
  routes: Route[];
  searchTime: string;
  status: 'success' | 'error';
  message?: string;
}

export interface CarPositionOptimization {
  stationName: string;
  lineName: string;
  totalCars: number;
  recommendedCar: number;
  reason: 'transfer' | 'exit' | 'both';
  transferDetails?: {
    nextLine: string;
    platform: string;
    walkingTime: number;
  };
  exitDetails?: {
    exitName: string;
    walkingTime: number;
  };
}

// Legacy types for compatibility
export interface RouteStep {
  line: TrainLine;
  fromStation: Station;
  toStation: Station;
  duration: number; // minutes
  distance: number; // stations
  recommendedCar: number;
  exitInfo: string;
}

export interface RouteResult {
  id: string;
  steps: RouteStep[];
  totalDuration: number;
  totalTransfers: number;
  totalFare: number;
  departureTime: string;
  arrivalTime: string;
  walkingTime: number;
}