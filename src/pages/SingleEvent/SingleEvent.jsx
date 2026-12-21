import './SingleEvent.css';
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import axios from "axios";
import {formatLongDate} from "../../helpers/formatDates.js";
import Button from "../../components/Button/Button.jsx";
import dummyPhoto from "../../assets/images/dummy-portrait.jpg";
import LockIcon from "../../assets/icons/lock-icon.svg?react";
import AgendaIcon from "../../assets/icons/datum-icon.svg?react";
import TimeIcon from "../../assets/icons/time-icon.svg?react";
import LocationIcon from "../../assets/icons/location-icon.svg?react";
import GenderIcon from "../../assets/icons/gender-icon.svg?react";
import GroupIcon from "../../assets/icons/group-icon.svg?react";
import HorecaIcon from "../../assets/icons/horeca.svg?react";
import AgeIcon from "../../assets/icons/age-icon.svg?react";
import {fetchMuseumIcon} from "../../helpers/fetchMuseumIcon.js";

function SingleEvent() {
    const {oproepId} = useParams();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const [eventData, setEventData] = useState(null);
    const [museumData, setMuseumData] = useState(null);
    const [hostData, setHostData] = useState(null);
    const [participantsData, setParticipantsData] = useState([]);


    useEffect(() => {

        const controller = new AbortController();

        async function fetchEventDetails(id) {
            //eerst loading op aan zetten en error op false
            setLoading(true);
            setError(false);

            try {

                //1. het event zelf ophalen en met find de juiste entry vinden

                const eventResponse = await axios.get('/data/events.json',
                    {
                        signal: controller.signal,
                    });
                const foundEvent = eventResponse.data.find((item) => String(item.id) === String(id));
                //console.log(foundEvent);
                //als er geen event gevonden is, dan error en loading op false, later dit weghalen, want dan met de database catched hij de error
                if (!foundEvent) {
                    setError(true);
                    setLoading(false);
                }

                //2. museumdata en gebruikers ophalen op basis van de IDs uit de event data. Straks dit vervangen door echte endpoints in de database!!

                const [museumResponse, usersResponse] = await Promise.all([
                    axios.get('/data/museums.json', {
                        signal: controller.signal,
                    }),
                    axios.get('/data/users.json', {
                        signal: controller.signal,
                    }),

                ]);

                //dit later vervangen, want dan kan ik met foundEvent.museumId al direct de get request doen!
                const foundMuseum = museumResponse.data.find((museum) => String(museum.id) === String(foundEvent.museumId));

                const foundHost = usersResponse.data.find((user) => String(user.id) === String(foundEvent.userId));

                //console.log(foundHost);
                const participantIdList = foundEvent.participantIds || [];
                const foundParticipants = usersResponse.data.filter((user) => participantIdList.includes(user.id));
                //console.log(foundParticipants);

                setEventData(foundEvent);
                setMuseumData(foundMuseum);
                setHostData(foundHost);
                setParticipantsData(foundParticipants);
            } catch (e) {
                if (axios.isCancel(e) || e?.name === "CanceledError" || e?.code === "ERR_CANCELED") {
                    return;
                }
                //console.log(e);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        if (oproepId) {
            fetchEventDetails(oproepId);
        }

        return function cleanup() {
            controller.abort();

        }

    }, [oproepId]);

    function submitUserToEvent(userId) {
        console.log("nu user pushen naar de database om hem aan te melden voor het event", userId);
    }

    return (
        <main>
            {loading && (
                <section className="page-section">
                    <div className="inner-container">
                        <p>Oproepje laden...</p>
                    </div>
                </section>
            )}
            {error && (
                <section className="page-section">
                    <div className="inner-container">
                        <p>Er ging iets mis bij het ophalen van het oproepje. Probeer het nog eens.</p>
                    </div>
                </section>
            )}
            {!loading && !error && eventData && (
                <>
                    <section className={`page-section event-header ${fetchMuseumIcon(museumData.categoryId)[1]}`}>
                        <div className="inner-container">

                            <img
                                src={new URL(`../../assets/icons/${fetchMuseumIcon(museumData.categoryId)[0]}`, import.meta.url).href}
                                className="event-museum-icon"
                                alt="museum Icon"/>
                            <h1> {eventData.title}</h1>

                        </div>

                    </section>
                    <section className="page-section">
                        <div className="inner-container">
                            <h2>Informatie museumbezoek</h2>
                            <div className="event-info">
                                <div className="event-info-content">
                                        <span className="event-metadata">
                                            <AgendaIcon className="metadata-icon"/>
                                            {formatLongDate(eventData.date)}
                                        </span>
                                    <span className="event-metadata">
                                            <TimeIcon className="metadata-icon"/>
                                        {eventData.startTime} - {eventData.endTime}
                                        </span>
                                    <span className="event-metadata">
                                            <LocationIcon className="metadata-icon"/>
                                        {museumData.name}<br/>
                                        {museumData.location}
                                        </span>

                                </div>
                                <div className="event-info-content">
                                        <span className="event-metadata">
                                            <GroupIcon className="metadata-icon"/>
                                            Deelnemers: {eventData.currentParticipants}/{eventData.maxParticipants}
                                        </span>
                                    <span className="event-metadata">
                                            <GenderIcon className="metadata-icon"/>
                                        {eventData.gender}
                                        </span>
                                    <span className="event-metadata">
                                            <AgeIcon className="metadata-icon"/>
                                        {eventData.ageGroup
                                            ?.map((age) => `${age.replace("-", " - ")} jaar`)
                                            .join(", ")}

                                        </span>
                                    <span className="event-metadata">
                                            <HorecaIcon className="metadata-icon"/>
                                        {eventData.horeca === true ? "Inclusief bezoek horeca" : "Geen bezoek aan horeca"}
                                        </span>


                                </div>
                            </div>

                            <Button
                                addShadow={false}
                                buttonAction={() => submitUserToEvent(2)}
                                disabledButton={false}
                                className=""
                                buttonLabel="Aanmelden"
                                buttonStyle="primary"
                                buttonType="button"
                            />

                        </div>
                    </section>
                    <section className="page-section">
                        <div className="inner-container">
                            <h2>Deelnemers <LockIcon className="lock-icon"/></h2>
                            <div className="participants-info participants-info--isBlurred">
                                <span className="participants-info-content">
                                <img
                                    src={hostData?.profilePhoto || dummyPhoto}
                                    alt={`Profielfoto van ${hostData?.username || "de organisator"}`}
                                    className="user-avatar"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = dummyPhoto;
                                    }}
                                />
                                    Host: {hostData.username}
                                    </span>

                                {participantsData.map((user) => {
                                    return (
                                        <span className="participants-info-content" key={user.id}>
                                            <img
                                                src={user.profilePhoto || dummyPhoto}
                                                alt={`Profielfoto van ${user.username}`}
                                                className="participant-avatar"
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src = dummyPhoto;
                                                }}
                                            />
                                        {user.username}
                                    </span>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                </>
            )}
        </main>
    )
}

export default SingleEvent;