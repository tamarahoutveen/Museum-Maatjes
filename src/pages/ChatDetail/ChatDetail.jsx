import './ChatDetail.css';
import {useParams} from 'react-router-dom';

function ChatDetail() {
    const {chatId} = useParams();
    return(
        <main>
            <section className="page-section chat-header">
                <div className="inner-container">
                    <h1>Chat details!</h1>
                    <p>Hier komt de single chat</p>
                </div>
            </section>
        </main>
    )
}
export default ChatDetail;