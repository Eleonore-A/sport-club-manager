

export function formatCount(count: number): string {

    if (count >= 1000000) {
        return Math.floor(count / 100000) / 10 + "M"
    }
    if (count >= 1000) {
        return Math.floor(count / 100) / 10 + "k"
    }
    return String(count);

}

export function formatDate(isoDate: string): string {
    const objectDate = new Date(isoDate);
    const formattedDate = objectDate.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
    return formattedDate;
}
