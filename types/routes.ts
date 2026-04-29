export interface Stop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  barangay?: string;
  landmark?: string;
  sequenceNumber: number;
}

export interface Route {
  id: string;
  name: string;
  routeNumber: string;
  color: string;
  description?: string;
  inboundDistance?: number;
  outboundDistance?: number;
  roundtripDistance?: number;
  stops: Stop[];
  verified: boolean;
  dataSource: "official" | "crowdsourced" | "test";
  crowdsourceEdits: CrowdsourceEdit[];
}

export interface ReportedIssue {
  id: string;
  routeId: string;
  stopId?: string;
  issueType: "missing_stop" | "wrong_location" | "wrong_name" | "other";
  description: string;
  submittedBy: string;
  timestamp: number;
  status: "open" | "reviewed" | "resolved";
}

export interface CrowdsourceEdit {
  id: string;
  routeId: string;
  changeType: "add_stop" | "remove_stop" | "edit_stop";
  stopDetails: Partial<Stop>;
  submittedBy: string;
  timestamp: number;
  status: "pending" | "approved" | "rejected";
}

export interface SearchResult {
  route: Route;
  startStop: Stop;
  endStop: Stop;
  distanceKm: number;
  estimatedMinutes: number;
}
