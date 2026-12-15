export function formatShortDate(dateInput) {
    if (!dateInput) return "";

    const date = new Date(dateInput);

    if (Number.isNaN(date.getTime())) return "";

    return new Intl.DateTimeFormat("nl-NL", {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
    }).format(date);
}