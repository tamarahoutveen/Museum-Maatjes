import './MuseumCard.css';
import {fetchMuseumIcon} from "../../helpers/fetchMuseumIcon.js";
import {Link} from "react-router-dom";
import {formatShortDate} from "../../helpers/formatDates.js";
import DateIcon from "../../assets/icons/datum-icon.svg?react";
import GroupIcon from "../../assets/icons/group-icon.svg?react";
import LocationIcon from "../../assets/icons/location-icon.svg?react";

function MuseumCard({
                        visitTitle,
                        visitDate,
                        visitStartTime,
                        visitEndTime,
                        maxParticipants,
                        totalParticipants,
                        museumLocation,
                        museumCategory,
                        visitId
                    }) {

    const iconFileName = fetchMuseumIcon(museumCategory)[0];
    const museumIconSrc = new URL(`../../assets/icons/${iconFileName}`, import.meta.url).href;

    return (
        <article className="museum-card">
            <div className={`museum-card-header ${fetchMuseumIcon(museumCategory)[1]}`}>
                <img src={museumIconSrc} alt="" className="museum-card-icon"/>

            </div>
            <div className="museum-card-body">
                <Link to={`/museumoproep/${visitId}`}><h3>{visitTitle}</h3></Link>
                <span className="museum-card-date-participants">
                <span className="museumvisit-date"><DateIcon
                    className="museum-card-meta-icon"/> {formatShortDate(visitDate)}, {visitStartTime} - {visitEndTime}</span>
                <span className="museumvisit-participants"><GroupIcon
                    className="museum-card-meta-icon"/>{totalParticipants} / {maxParticipants}</span>
                </span>
                <span className="museumvisit-location"><LocationIcon className="museum-card-meta-icon"/>{museumLocation}</span>
            </div>
        </article>
    );
}

export default MuseumCard;