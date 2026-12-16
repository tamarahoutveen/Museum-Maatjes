import './DashboardAgendaItem.css'
import {Link} from "react-router-dom";
import ArrowIcon from "../../assets/icons/arrow-icon.svg?react";

function DashboardAgendaItem({date, time, title, url}) {
    return (
        <article className="dashboard-agendaitem">
                            <span>
                               {date} <br/> {time}
                            </span>
            <Link to={url}><h3>{title}</h3></Link>
            <Link to={url}><ArrowIcon className="arrow-icon" /></Link>
        </article>
    )
}
export default DashboardAgendaItem