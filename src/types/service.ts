export type ServiceId = "rank" | "coaching";

export type SessionServiceId = Extract<ServiceId, "coaching">;
export type RankServiceId = Extract<ServiceId, "rank">;
