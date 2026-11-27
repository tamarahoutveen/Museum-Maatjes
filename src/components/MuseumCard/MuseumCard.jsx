import './MuseumCard.css';

function MuseumCard({visitTitle, visitDate, visitStartTime, visitEndTime, maxParticipants, totalParticipants, museumId}) {

    return (
        <article className="museum-card">
            <div className="museum-card-header">
                hier komt een icoontje die gehaald wordt met een helper functie! {museumId}

            </div>
            <div className="museum-card-body">
                <h3>{visitTitle}</h3>
                <span className="museumvisit-date"> {visitDate}, {visitStartTime} - {visitEndTime}</span>
                <span className="museumvisit-participants">{totalParticipants} / {maxParticipants}</span>
                <span className="museumvisit-location">{museumId} hiermee met een functie de locatie ophalen</span>
            </div>
        </article>
    );
}
export default MuseumCard;