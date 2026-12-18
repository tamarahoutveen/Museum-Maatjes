import './Notifications.css';
import NotificationBlock from "../../components/NotificationBlock/NotificationBlock.jsx";

function Notifications() {
    return (
        <main>
            <section className="page-section">
                <div className="inner-container">
                    <h1>Notificaties</h1>
                    <div className="notifications">
                        <NotificationBlock
                        date="4 november, 16:08"
                        link="/"
                        notification="Nieuwe aanmelding oproep 'Yayoi Kusama in het Stedelijk museum'"
                        notificationUrlName="Bekijk nieuwe aanmelding"
                        deleteAction={() => console.log('nu actie deleten')}
                        newNotification={false}
                        />
                        <NotificationBlock
                            date="5 november, 16:08"
                            link="/"
                            notification="Nieuwe aanmelding oproep 'Kasteelpret'"
                            notificationUrlName="Bekijk nieuwe aanmelding"
                            deleteAction={() => console.log('nu actie deleten')}
                            newNotification={false}
                        />
                        <NotificationBlock
                            date="6 november, 16:08"
                            link="/"
                            notification="Nieuwe aanmelding oproep 'Meer joy in het Stedelijk museum'"
                            notificationUrlName="Bekijk nieuwe aanmelding"
                            deleteAction={() => console.log('nu actie deleten')}
                            newNotification={true}
                        />
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Notifications;