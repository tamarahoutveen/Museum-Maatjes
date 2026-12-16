import './HomeDashboard.css';
import dummyPhoto from '../../assets/images/dummy-portrait.jpg';
import {useNavigate, Link} from "react-router-dom";
import {useEffect, useState} from "react";
import axios from "axios";
import MuseumCard from "../../components/MuseumCard/MuseumCard.jsx";
import Button from "../../components/Button/Button.jsx";
import DashboardAgendaItem from "../../components/DashboardAgendaItem/DashboardAgendaItem.jsx";

function HomeDashboard() {
    const navigate = useNavigate();
    const [eventList, setEventList] = useState({
        data: [],
        error: false,
        loading: true,
    });

    useEffect(() => {
        console.log("hier functie uitvoeren!");

        async function fetchEventList() {
            setEventList((prevEventList) => ({
                ...prevEventList,
                loading: true,
                error: false,
            }));

            try {
                const response = await axios.get('/data/events.json');
                setEventList({
                    data: response.data,
                    error: false,
                    loading: false,
                });

                console.log(response.data);
            } catch (e) {
                console.log(e);
                setEventList((prevEventList) => ({
                    ...prevEventList,
                    error: true,
                    loading: false,
                }));
            } finally {
                setEventList((prevEventList) => ({
                    ...prevEventList,
                    loading: false,
                }));
            }
        }

        fetchEventList();

    }, []);

    return (
        <main>
            <section className="page-section dashboard-header">
                <div className="inner-container">
                    <img src={dummyPhoto} alt="Samantha" className="home-dashboard-profile-image"/>
                    <h1>Welkom Samantha</h1>
                </div>
            </section>
            <section className="page-section dashboard-agenda-section">
                <div className="inner-container">
                    <h2>Jouw agenda</h2>
                    <div className="dashboard-agenda">
                        <DashboardAgendaItem
                            date="3 nov 2026"
                            time="10:00 - 15:00"
                            title="Dagje musea in Amersfoort - Kunsthal Kade, Amersfoort"
                            url="/"
                            />
                        <DashboardAgendaItem
                            date="3 nov 2026"
                            time="10:00 - 15:00"
                            title="Dagje musea in Amersfoort - Kunsthal Kade, Amersfoort"
                            url="/"
                        />
                        <DashboardAgendaItem
                            date="3 nov 2026"
                            time="10:00 - 15:00"
                            title="Dagje musea in Amersfoort - Kunsthal Kade, Amersfoort"
                            url="/"
                        />
                        <DashboardAgendaItem
                            date="3 nov 2026"
                            time="10:00 - 15:00"
                            title="Dagje musea in Amersfoort - Kunsthal Kade, Amersfoort"
                            url="/"
                        />


                    </div>
                </div>
            </section>
            <section className="page-section events-home-dashboard">
                <div className="inner-container">
                    <h2>Voor jou</h2>
                    {eventList.loading && <p>Oproepjes laden...</p>}
                    {eventList.error && <p>Er ging iets mis bij het ophalen van de oproepjes.</p>}
                    {!eventList.loading && !eventList.error && (
                        <div className="museum-events-list">
                            {eventList.data.slice(0, 4).map((event) => (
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
                            ))}
                        </div>
                    )}
                    <Link to="/museumoproepjes" className="view-more-home">Bekijk meer &gt;</Link>
                    <Button
                        addShadow={false}
                        buttonLabel="Museumoproep maken"
                        buttonAction={() => navigate("/nieuwe-museumoproep")}
                        disabledButton={false}
                        buttonStyle="primary"
                        buttonType="button"
                        className=""
                    />
                </div>
            </section>

        </main>
    );
}

export default HomeDashboard;