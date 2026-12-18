import './NotificationBlock.css';
import {Link} from 'react-router-dom';
import DeleteIcon from "../../assets/icons/delete-cross-icon.svg?react";

function NotificationBlock({date, link, notification, deleteAction, notificationUrlName, newNotification}) {
    return (
        <article className={`notification-block ${newNotification && "new-notification"}`}>
<span className="notification-date">
{date}
</span>
            <Link to={link}><h3>{notification}</h3></Link>
            <Link to={link} className="notification-viewmore">{notificationUrlName}</Link>
            <DeleteIcon className="delete-notification" onClick={deleteAction}/>
        </article>
    )
}

export default NotificationBlock;