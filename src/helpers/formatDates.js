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
export function formatLongDate(dateString) {
    if (!dateString) return "";

    const parsedDate = new Date(dateString);
    if (Number.isNaN(parsedDate.getTime())) {
        return dateString;
    }

    return parsedDate.toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}