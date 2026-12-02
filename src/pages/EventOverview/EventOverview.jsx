import './EventOverview.css';
import MainHeader from "../../components/MainHeader/MainHeader.jsx";
import MainFooter from "../../components/MainFooter/MainFooter.jsx";
import Button from "../../components/Button/Button.jsx";
import {useNavigate} from "react-router-dom";
import MuseumCard from "../../components/MuseumCard/MuseumCard.jsx";

function EventOverview() {

    const navigate = useNavigate();

    return (
        <>
        <MainHeader/>
            <main>
                <section className="museum-filters">
                    <div className="inner-container">
                        Hier komen de filters
                    </div>
                </section>
                <section className="events-list">
                    <div className="inner-container">
                        Hier komt de lijst met oproepjes!
                        <MuseumCard/>
                    </div>
                </section>
                <Button
                    addShadow={true}
                    buttonLabel="Museumoproep maken"
                    buttonAction={() => navigate("/nieuw-oproepje") }
                    disabledButton={false}
                    buttonStyle="primary"
                    buttonType="button"
                    className="floating-button"
                    />
            </main>
            <MainFooter/>
        </>
    );
}
export default EventOverview;