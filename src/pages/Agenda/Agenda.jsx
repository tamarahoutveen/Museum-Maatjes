import './Agenda.css';
import DashboardAgendaItem from "../../components/DashboardAgendaItem/DashboardAgendaItem.jsx";

function Agenda(){
    console.log("test");
    return(
        <main>
            <section className="page-section">
                <div className="inner-container">
                    <h1>Jouw agenda</h1>
                    <div className="dashboard-agenda">
                        <DashboardAgendaItem
                            date="20 november 2026"
                            time="11:00 - 16:00"
                            title="Dagje musea bezoeken in Leiden - Naturalis, Leiden"
                            url="/"
                            />
                        <DashboardAgendaItem
                            date="20 november 2026"
                            time="11:00 - 16:00"
                            title="Dagje musea bezoeken in Leiden - Naturalis, Leiden"
                            url="/"
                        />
                        <DashboardAgendaItem
                            date="20 november 2026"
                            time="11:00 - 16:00"
                            title="Dagje musea bezoeken in Leiden - Naturalis, Leiden"
                            url="/"
                        />
                        <DashboardAgendaItem
                            date="20 november 2026"
                            time="11:00 - 16:00"
                            title="Dagje musea bezoeken in Leiden - Naturalis, Leiden"
                            url="/"
                        />
                        <DashboardAgendaItem
                            date="20 november 2026"
                            time="11:00 - 16:00"
                            title="Dagje musea bezoeken in Leiden - Naturalis, Leiden"
                            url="/"
                        />
                    </div>
                </div>
            </section>
        </main>
    )
}
export default Agenda;