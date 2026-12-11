import './HomeNoLogin.css';
import HowItWorks from "../../components/HowItWorks/HowItWorks.jsx";
import SingleReview from "../../components/SingleReview/SingleReview.jsx";
import DummyPortrait from "../../assets/images/dummy-portrait.jpg";
import Button from "../../components/Button/Button.jsx";

function HomeNoLogin() {
    return (
            <main>
                <section className="page-section hero-content">
                    <div className="inner-container">
                        <h1>Samen kunst ontdekken begint hier</h1>
                        <p className="hero-text">Vind jouw museummaatje en bezoek samen de leukste tentoonstellingen.</p>
                        <Button
                            buttonStyle='alternative'
                            buttonType='button'
                            buttonLabel='Ja, ik meld mij gratis aan'
                            buttonAction={() => { navigate("/registreren")} }
                            disabledButton={false}
                            addShadow={true}
                        />
                    </div>
                </section>
                <section className="page-section howitworks-section">
                    <div className="inner-container">
                        <h2>Zo werkt het</h2>
                        <div className="howitworks-steps">
                            <HowItWorks
                                step="1"
                                label="Meld je gratis aan">
                                Registreer je snel met je e-mailadres. Het is helemaal gratis.
                            </HowItWorks>
                            <HowItWorks
                                step="2"
                                label="Vul je profiel in">
                                Laat zien wie je bent en geef aan wat je leuk vindt en met wie je op pad wilt.
                            </HowItWorks>
                            <HowItWorks
                                step="3"
                                label="Reageer op uitjes">
                                Vind een uitje dat bij je past, meld je aan met 1 druk op de knop en ga samen op pad.
                            </HowItWorks>
                        </div>
                    </div>
                </section>
                <section className="page-section review-section">
                    <div className="inner-container">
                        <h2>Zij gingen je voor</h2>
                        <div className="reviews">
                        <SingleReview
                            name="Maurice van Zandt"
                            rating={3.8}
                            image={DummyPortrait}
                            >
                            Ik heb al zoveel nieuwe vrienden leren kennen via Museum Maatjes! Het is echt een
                            aanrader en ik zou gewoon een keer meedoen met een uitje!
                        </SingleReview>
                        <SingleReview
                            name="Christin de Jong"
                            rating={5.0}
                            image={DummyPortrait}
                        >
                            Het is echt een leuk platform met zoveel gezellige mensen. Ik heb al vaak meegedaan.
                        </SingleReview>
                        <SingleReview
                            name="Joost van Selm"
                            rating={4.7}
                            image={DummyPortrait}
                        >
                            Wat een rotplatform! Ik ben met een man op stap geweest die alleen maar aan zichzelf dacht.
                        </SingleReview>
                        </div>
                    </div>
                </section>
            </main>
    );
}

export default HomeNoLogin;