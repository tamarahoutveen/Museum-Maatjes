import './SingleEvent.css';
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import axios from "axios";

function SingleEvent() {
    const {oproepId} = useParams();
    const [event, setEvent] = useState({
        data: {},
        error: false,
        loading: false,
    });

    useEffect(() => {
        async function fetchEvent(id) {
            //

            try {

                const response = await axios.get('/data/events.json');


                const foundEvent = response.data.find(
                    (item) => String(item.id) === String(id)
                );

                if (foundEvent) {
                    setEvent({
                        data: foundEvent,
                        error: false,
                        loading: false,
                    });
                    console.log(foundEvent);
                } else {
                    setEvent({
                        data: null,
                        error: true,
                        loading: false,
                    });
                }
            } catch (e) {

                console.log(e);
                setEvent((prevEvent) => ({
                    ...prevEvent,
                    error: true,
                    loading: false,
                }));

            } finally {
                setEvent((prevEvent) => ({
                    ...prevEvent,
                    loading: false,
                }));
            }
        }

        if (oproepId) {
            fetchEvent(oproepId);
        }
    }, [oproepId]);

    return (
        <main>
            <section className="page-section">
                <div className="inner-container">

                    {event.loading && <p>Oproepje laden...</p>}
                    {event.error && <p>Er ging iets mis bij het ophalen van het oproepje.</p>}

                    {!event.loading && !event.error && (
                        <>
                           <h1> {event.data.title}</h1>

                            <p></p>
                        </>
                        )}


                </div>
            </section>
        </main>
    )
}

export default SingleEvent;