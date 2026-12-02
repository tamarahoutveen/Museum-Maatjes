import './Login.css';
import Header from "../../components/EmptyHeader/EmptyHeader.jsx";
import InputField from "../../components/InputField/InputField.jsx";
import {useForm} from "react-hook-form";
import Button from "../../components/Button/Button.jsx";
import MainFooter from "../../components/MainFooter/MainFooter.jsx";

function Login() {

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
                        <h1>Inloggen</h1>
                        <form onSubmit={handleSubmit(handleFormSubmit)} noValidate className="register-form">
                            <div className="form-group">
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
                                <InputField
                                    inputLabel="Wachtwoord"
                                    inputType="password"
                                    inputId="password"
                                    placeholder=""
                                    inputName="password"
                                    validationRules={{
                                        required: {
                                            value: true,
                                            message: "Het is verplicht om een wachtwoord in te vullen.",
                                        },
                                        minLength: {
                                            value: 8,
                                            message: "Je wachtwoord bestaat uit minimaal 8 tekens.",
                                        },
                                    }}
                                    register={register}
                                    errors={errors}
                                />
                            </div>
                            <Button
                                addShadow={false}
                                buttonStyle="primary"
                                buttonType="submit"
                                disabledButton={false}
                                buttonLabel="Inloggen"
                            />
                        </form>
                    </div>
                </section>
            </main>
            <MainFooter />
        </>
    );
}

export default Login;