import './TestPage.css';
import MainHeader from '../../components/MainHeader/MainHeader.jsx';
import MuseumCard from "../../components/MuseumCard/MuseumCard.jsx";
import MainFooter from '../../components/MainFooter/MainFooter.jsx';
import Button from '../../components/Button/Button.jsx';


function TestPage() {

    function clickFeedback(){
        console.log("click click");
    }


    return (
        <>
        <MainHeader />
    <section className="home-heading">
        <article>
            <h1>Samen kunst ontdekken begint hier</h1>
            <p className="hero-text">Vind jouw museummaatje en bezoek samen de leukste tentoonstellingen.</p>
            <Button
                buttonStyle='alternative'
                buttonType='button'
                buttonLabel='Ja, ik meld mij gratis aan'
                buttonAction={()=>{console.log('button clicked')}}
                disabledButton={false}
                addShadow={true}
            />

        </article>
    </section>
    <section className="test-content">
        <div className="inner-container">

            <h1>Hier komen straks alle elementen</h1>
            <h2>Styling van een paragraaf tekst: </h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur at cumque dignissimos, dolore enim
                exercitationem fugiat ipsam nesciunt quae quasi recusandae sapiente. Accusamus accusantium cumque
                deserunt fugit hic ullam voluptatum?</p>


            <h3>Styling van de buttons</h3>

            <Button
                addShadow={true}
                buttonLabel="Dit is mijn labeltekst"
                buttonAction={clickFeedback}
                buttonType="submit"
                buttonStyle="secondary"
                disabledButton={false}
            />

            <MuseumCard
                visitTitle="Yayoi Kusama in het Stedelijk museum - tot 30 jaar"
                visitDate="02-11-2026"
                visitStartTime="10:00"
                visitEndTime="14:00"
                totalParticipants={3}
                maxParticipants={5}
                museumId={124201}
            />

        </div>
    </section>
    <MainFooter />
    </>
    );
}
export default TestPage;