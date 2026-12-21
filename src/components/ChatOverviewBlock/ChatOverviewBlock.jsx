import './ChatOverviewBlock.css'
import {Link} from 'react-router-dom';
import {fetchMuseumIcon} from "../../helpers/fetchMuseumIcon.js";
import DeleteIcon from "../../assets/icons/delete-cross-icon.svg?react";

function ChatOverviewBlock({lastMessageContent, lastMessageUser, lastMessageDate, lastMessageTime, eventDate, eventName, chatId, museumCategory, deleteFunction}) {

    const iconFileName = fetchMuseumIcon(museumCategory)[0];
    const museumIconSrc = new URL(`../../assets/icons/${iconFileName}`, import.meta.url).href;

    return (
        <article className="chat-overview-block">
            <DeleteIcon className="delete-chat-button" onClick={deleteFunction}/>
            <div className={`chat-museum-category ${fetchMuseumIcon(museumCategory)[1]}`}>
                <img src={museumIconSrc} alt="" className="chat-museum-icon"/>
            </div>
            <div className="chat-museum-data">
                <Link to={`/berichten/${chatId}`}><h3>{eventName ? eventName : "Geen titel"}</h3></Link>
                <span className="chat-event-date">Datum uitje: {eventDate ? eventDate : "Geen datum"}</span>
                <span className="chat-last-message-date">Laatste bericht: {lastMessageDate}, {lastMessageTime}</span>
                <span className="chat-last-message-name"><strong>{lastMessageUser ? lastMessageUser : "Naamloos"}: </strong> {lastMessageContent ? lastMessageContent : "Geen bericht gevonden"}</span>

            </div>
        </article>
    )
}

export default ChatOverviewBlock;