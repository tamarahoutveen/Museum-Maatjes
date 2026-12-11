import './EventOverview.css';
import Button from "../../components/Button/Button.jsx";
import {useNavigate} from "react-router-dom";
import MuseumCard from "../../components/MuseumCard/MuseumCard.jsx";

function EventOverview() {

    const navigate = useNavigate();

    return (
            <main>
                <section className="page-section museum-filters">
                    <div className="inner-container">
                        Hier komen de filters
                    </div>
                </section>
                <section className="page-section events-list">
                    <div className="inner-container">
                        Hier komt de lijst met oproepjes!
                        <MuseumCard
                        visitStartTime="10.00"
                        visitEndTime="14.00"
                        visitDate="27-08-2027"
                        maxParticipants={10}
                        totalParticipants={3}
                        museumId={312}
                        visitTitle="Een dagje naar Stedelijk museum"
                        />
                    </div>
                </section>
                <Button
                    addShadow={true}
                    buttonLabel="Museumoproep maken"
                    buttonAction={() => navigate("/nieuwe-museumoproep") }
                    disabledButton={false}
                    buttonStyle="primary"
                    buttonType="button"
                    className="floating-button"
                    />
            </main>
    );
}
export default EventOverview;