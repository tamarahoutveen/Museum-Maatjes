export function fetchMuseumIcon(categoryNumber) {
    let museumIconPath;
    let categoryClassName;
    switch (categoryNumber) {
        case 1:
            museumIconPath = "moderne-kunst-icon.svg";
            categoryClassName = "museum-card-header-blue";
            break;
        case 2:
            museumIconPath = "oude-meesters-icon.svg";
            categoryClassName = "museum-card-header-blue";
            break;
        case 3:
            museumIconPath = "fotografie-film-icon.svg";
            categoryClassName = "museum-card-header-pink";
            break;
        case 4:
            museumIconPath = "design-mode-icon.svg";
            categoryClassName = "museum-card-header-pink";
            break;
        case 5:
            museumIconPath = "kastelen-icon.svg";
            categoryClassName = "museum-card-header-purple";
            break;
        case 6:
            museumIconPath = "erfgoed-icon.svg";
            categoryClassName = "museum-card-header-purple";
            break;
        case 7:
            museumIconPath = "archeologie-icon.svg";
            categoryClassName = "museum-card-header-green";
            break;
        case 8:
            museumIconPath = "natuurhistorie-icon.svg";
            categoryClassName = "museum-card-header-green";
            break;
        case 9:
            museumIconPath = "wetenschap-icon.svg";
            categoryClassName = "museum-card-header-yellow";
            break;
        case 10:
            museumIconPath = "volkenkunde-icon.svg";
            categoryClassName = "museum-card-header-yellow";
            break;
        default:
            museumIconPath = "oude-meesters-icon.svg";
            categoryClassName = "museum-card-header-blue";
            break;
    }
    return [museumIconPath, categoryClassName];
}