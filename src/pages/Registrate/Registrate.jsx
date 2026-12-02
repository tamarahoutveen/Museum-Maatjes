import './Registrate.css';
import Header from "../../components/EmptyHeader/EmptyHeader.jsx";
import InputField from "../../components/InputField/InputField.jsx";
import {useForm} from "react-hook-form";
import Button from "../../components/Button/Button.jsx";
import MainFooter from "../../components/MainFooter/MainFooter.jsx";

function Registrate() {

    const {register, handleSubmit, formState: {errors}} = useForm({
        mode: "onChange",
    });

    function handleFormSubmit(data) {
        console.log(data);
    }

    return (
        <>
            <Header/>
            <main>
                <section className="registrate">
                    <div className="inner-container">
                        <h1>Registreer je gratis bij Museum Maatjes</h1>
                        <form onSubmit={handleSubmit(handleFormSubmit)} noValidate className="register-form">
                            <div className="form-group">
                            <InputField
                                inputLabel="Gebruikersnaam"
                                inputType="text"
                                inputId="username"
                                placeholder="Gebruikersnaam"
                                inputName="username"
                                validationRules={{
                                    required: {
                                        value: true,
                                        message: "Het is verplicht om een gebruikersnaam te kiezen.",
                                    },
                                    minLength: {
                                        value: 3,
                                        message: "De gebruikersnaam moet minimaal 3 karakters bevatten.",
                                    },
                                    maxLength: {
                                        value: 20,
                                        message: "De gebruikersnaam mag maximaal 20 karakters lang zijn.",
                                    },
                                }}
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                inputLabel="E-mailadres"
                                inputType="email"
                                inputId="email"
                                placeholder="E-mailadres"
                                inputName="email"
                                register={register}
                                errors={errors}
                                validationRules={{
                                    required: {
                                        value: true,
                                        message: "Het is verplicht om een e-mailadres in te vullen.",
                                    },
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Vul een geldig e-mailadres in met een @ en een domein (bijv.: naam@domein.nl).",
                                    },
                                }}
                            />
                            </div>
                            <div className="form-group">
                            <InputField
                                inputLabel="Wachtwoord *"
                                inputType="password"
                                inputId="password-main"
                                placeholder=""
                                inputName="password-main"
                                register={register}
                                errors={errors}
                                validationRules={{
                                    required: {
                                        value: true,
                                        message: "Het invoeren van een wachtwoord is verplicht.",
                                    },
                                    minLength: {
                                        value: 8,
                                        message: "Het wachtwoord moet minimaal 8 tekens en ten minste 1 cijfer en 1 speciaal teken (bijv. !@#$) bevatten.",
                                    },
                                    pattern: {
                                        value: /^(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
                                        message: "Het wachtwoord moet ten minste 1 cijfer en 1 speciaal teken (bijv. !@#$) bevatten.",
                                    },
                                }}
                            />

                            <InputField
                                inputLabel="Wachtwoord herhalen"
                                inputType="password"
                                inputId="password-validation"
                                placeholder=""
                                inputName="password-validation"
                                register={register}
                                errors={errors}
                                validationRules={{
                                    required: {
                                    value: true,
                                    message: "Herhaal het wachtwoord om te bevestigen.",
                                },
                                    validate: (value, formValues) =>
                                    value === formValues["password-main"] || "De wachtwoorden komen niet overeen.",
                                }
                                }
                            />
                            </div>
                            <Button
                                addShadow={false}
                                buttonStyle="primary"
                                buttonType="submit"
                                disabledButton={false}
                                buttonLabel="Registreren"
                                />
                        </form>
                    </div>
                </section>
            </main>
            <MainFooter />
        </>
    );
}

export default Registrate;