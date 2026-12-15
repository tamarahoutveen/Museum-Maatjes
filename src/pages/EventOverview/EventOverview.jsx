import './EventOverview.css';
import Button from "../../components/Button/Button.jsx";
import { useNavigate } from "react-router-dom";
import MuseumCard from "../../components/MuseumCard/MuseumCard.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import SearchField from "../../components/SearchField/SearchField.jsx";

function EventOverview() {
    const navigate = useNavigate();
    const [eventsList, setEventsList] = useState({
        data: [],
        error: false,
        loading: true,
    });

    useEffect(() => {
        async function fetchEvents() {
            setEventsList((prevEvents) => ({
                ...prevEvents,
                loading: true,
                error: false,
            }));

            try {

                const response = await axios.get('/data/events.json');
                setEventsList({
                    data: response.data,
                    error: false,
                    loading: false,
                });
                console.log(response.data);

            } catch (e) {

                console.log(e);
                setEventsList((prevEvents) => ({
                    ...prevEvents,
                    error: true,
                    loading: false,
                }));

            }
            finally {
                setEventsList((prevEvents) => ({
                    ...prevEvents,
                    loading: false,
                }));
            }
        }

        fetchEvents();
    }, []);

    return (
        <main>
            <section className="page-section museum-filters">
                <div className="inner-container">
                   <SearchField/>
                </div>
            </section>
            <section className="page-section events-list">
                <div className="inner-container">
                    {eventsList.loading && <p>Oproepjes laden...</p>}
                    {eventsList.error && <p>Er ging iets mis bij het ophalen van de oproepjes.</p>}
                    {!eventsList.loading && !eventsList.error && (
                        eventsList.data.map((event) => {
                            return (
                                <MuseumCard
                                    key={event.id}
                                    visitStartTime={event.startTime}
                                    visitEndTime={event.endTime}
                                    visitDate={event.date}
                                    maxParticipants={event.maxParticipants}
                                    totalParticipants={event.currentParticipants}
                                    visitTitle={event.title}
                                    visitId={event.id}
                                    museumLocation="Rijksmuseum van Oudheden, Leiden"
                                    museumCategory={6}
                                />
                            );
                        })
                    )}
                </div>
            </section>
            <Button
                addShadow={true}
                buttonLabel="Museumoproep maken"
                buttonAction={() => navigate("/nieuwe-museumoproep")}
                disabledButton={false}
                buttonStyle="primary"
                buttonType="button"
                className="floating-button"
            />
        </main>
    );
}

export default EventOverview;