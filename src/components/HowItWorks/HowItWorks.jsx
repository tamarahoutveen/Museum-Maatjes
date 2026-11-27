import './HowItWorks.css';

function HowItWorks(props) {
    return (
        <article className="howitworks-block">
            <span className="howitworks-number">{props.step}</span>
            <h3>{props.label}</h3>
            <p>{props.children}</p>
        </article>
    );
}
export default HowItWorks;