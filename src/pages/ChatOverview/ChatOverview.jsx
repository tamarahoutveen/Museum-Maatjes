import './ChatOverview.css';
import ChatOverviewBlock from "../../components/ChatOverviewBlock/ChatOverviewBlock.jsx";

function ChatOverview() {
    return (
        <main>
            <section className="page-section">
                <div className="inner-container">
                    <h1>Chats</h1>
                    <div className="chat-overview">
                        <ChatOverviewBlock
                        lastMessageUser="Pittige Gerda"
                        lastMessageContent="Ik heb zin in een gebakje tijdens het uitje. Wie wil er nog meer taart eten voor het uitje met een lekkere bak koffie of een kop thee?"
                        eventName="Yayoi Kusama in het Stedelijk - 50+"
                        chatId={1}
                        eventDate="2 november 2026"
                        lastMessageDate="4 november"
                        lastMessageTime="16:08"
                        museumCategory={3}
                        deleteFunction={()=>console.log("deleten van de chat")}
                        />
                        <ChatOverviewBlock />
                        <ChatOverviewBlock />

                    </div>

                </div>
            </section>
        </main>
    )
}
export default ChatOverview;