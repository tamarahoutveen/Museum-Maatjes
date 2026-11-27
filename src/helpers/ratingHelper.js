export function ratingHelper(rating) {

    //return voor als de rating niet geldig is
    if (Number.isNaN(rating)) {
        return ["empty", "empty", "empty", "empty", "empty"];
    }
    //alle hele sterren bepalen
    const wholeStars = Math.floor(rating);
    //alle overgebleven/lege sterren bepalen
    const remainingStars = Math.floor(5 - rating);
    //kijken of er halve sterren weergegeven moeten worden
    const halfStars = rating % wholeStars;

    let starsArray = [];
    for (let i = 0; i < wholeStars; i++) {
        starsArray.push("full");
    }
    if (halfStars && starsArray.length < 5) {
        starsArray.push("half");
    }
    for (let i = 0; i < remainingStars; i++) {
        starsArray.push("empty");
    }
    return starsArray;
}

export default ratingHelper;