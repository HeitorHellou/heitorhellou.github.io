export const domains = ["essays", "projects"] as const;

export type Domain = (typeof domains)[number];
