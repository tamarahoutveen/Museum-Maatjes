import './PageNotFound.css';
import {Link} from "react-router-dom";

function PageNotFound() {
    return (
        <main>
            <section className="page-section">
                <div className="inner-container">
                    <h1>Helaas pindakaas...</h1>
                    <p>Helaas! De pagina waar je naar zocht is niet gevonden. Klik op een andere pagina in het menu of keer terug naar de <Link to="/">homepage</Link>.</p>
                </div>
            </section>
        </main>
    );
}

export default PageNotFound;