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
    const [museumsById, setMuseumsById] = useState({});

    useEffect(() => {
        const controller = new AbortController();

        async function fetchEventsAndMuseums() {
            setEventsList((prevEvents) => ({
                ...prevEvents,
                loading: true,
                error: false,
            }));

            try {
                const [eventsResponse, museumsResponse] = await Promise.all([
                    axios.get('/data/events.json', { signal: controller.signal }),
                    axios.get('/data/museums.json', { signal: controller.signal }),
                ]);

                const museumMap = {};
                if (Array.isArray(museumsResponse.data)) {
                    museumsResponse.data.forEach((museum) => {
                        museumMap[String(museum.id)] = museum;
                    });
                }

                setMuseumsById(museumMap);
                setEventsList({
                    data: Array.isArray(eventsResponse.data) ? eventsResponse.data : [],
                    error: false,
                    loading: false,
                });
            } catch (e) {
                if (axios.isCancel(e) || e?.name === "CanceledError" || e?.code === "ERR_CANCELED") {
                    return;
                }
                console.log(e);
                setEventsList((prevEvents) => ({
                    ...prevEvents,
                    error: true,
                    loading: false,
                }));
            } finally {
                setEventsList((prevEvents) => ({
                    ...prevEvents,
                    loading: false,
                }));
            }
        }

        fetchEventsAndMuseums();

        return function cleanup() {
            controller.abort();
        };
    }, []);

    return (
        <main>
            <section className="page-section museum-filters">
                <div className="inner-container">
                    <SearchField />
                </div>
            </section>
            <section className="page-section events-list">
                <div className="inner-container">
                    {eventsList.loading && <p>Oproepjes laden...</p>}
                    {eventsList.error && <p>Er ging iets mis bij het ophalen van de oproepjes.</p>}
                    {!eventsList.loading && !eventsList.error && (
                        eventsList.data.map((event) => {
                            const matchedMuseum = museumsById[String(event.museumId)];
                            const formattedMuseumLocation = matchedMuseum
                                ? `${matchedMuseum.name}, ${matchedMuseum.location}`
                                : "Locatie onbekend";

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
                                    museumLocation={formattedMuseumLocation}
                                    museumCategory={matchedMuseum?.categoryId ?? null}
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