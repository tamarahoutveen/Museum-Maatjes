import {useState} from 'react'
import './App.css';
import Button from './components/Button/Button.jsx';
import MainFooter from './components/MainFooter/MainFooter.jsx';
import MainHeader from "./components/MainHeader/MainHeader.jsx";

function App() {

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
            </div>
            <MainFooter />
        </>
    )
}

export default App
