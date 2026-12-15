import './Contact.css';
import {useForm} from "react-hook-form";
import InputField from "../../components/InputField/InputField.jsx";
import Button from "../../components/Button/Button.jsx";
import TextArea from "../../components/TextArea/TextArea.jsx";
import {useState, useEffect} from "react";

function Contact() {

    const {register, handleSubmit, formState:{errors}, reset} = useForm();
    const [messageSend, setMessageSend] = useState(false);

    function handleFormSubmit(data){
        console.log(data);
        setMessageSend(true);
        reset();
    }

    useEffect(() => {
        if (!messageSend) return;

        const timer = setTimeout(() => {
            setMessageSend(false);
        }, 4000);

        return () => clearTimeout(timer);
    }, [messageSend]);

    return (
        <main>
            <section className="page-section">
                <div className="inner-container">
                    <h1>Contact</h1>
                    <p className="center-text">Heb je vragen voor ons? Neem dan contact op door een berichtje te sturen!</p>
                    <form onSubmit={handleSubmit(handleFormSubmit)} noValidate className="contact-form">
                        <InputField
                            inputName="name"
                            inputLabel="Naam"
                            inputId="name"
                            inputType="text"
                            register={register}
                            errors={errors}
                            validationRules={{
                                required: {
                                    value: true,
                                    message: "Het invullen van een naam is verplicht",
                                },
                                minLength: {
                                    value: 3,
                                    message: "De ingevulde naam moet uit minstens 3 karakters bestaan.",
                                }
                            }}
                            />
                        <InputField
                            inputName="email"
                            inputLabel="E-mailadres"
                            inputId="email"
                            inputType="email"
                            register={register}
                            errors={errors}
                            validationRules={{
                                required: {
                                    value: true,
                                    message: "Het invullen van een e-mailadres is verplicht",
                                },
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                                    message: "Vul een geldig e-mailadres in (bijv. naam@voorbeeld.nl)",
                                },
                            }}
                        />
                        <TextArea
                            fieldName="message"
                            register={register}
                            errors={errors}
                            fieldLabel="Bericht"
                            fieldId="message"
                            validationRules={{
                                required: {
                                    value: true,
                                    message: "Je mag het tekstveld niet leeg laten."
                                },
                                maxLength: {
                                    value: 200,
                                    message: "Het bericht mag maximaal 200 tekens bevatten."
                                }
                            }}
                            />
                        <Button
                            buttonType="submit"
                            buttonAction={() => {}}
                            buttonLabel="Verzenden"
                            buttonStyle="primary"
                            addShadow={false}
                            disabledButton={false}
                            className=""
                        />
                        {messageSend === true && <span>Het bericht is verzonden!</span>}

                    </form>

                </div>
            </section>
        </main>
    )
}
export default Contact;