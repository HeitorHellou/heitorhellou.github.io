const formatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatDate(isoDate: string): string {
  return formatter.format(new Date(isoDate));
}
