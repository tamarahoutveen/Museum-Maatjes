import './NewEvent.css';
import {useForm} from "react-hook-form";
import InputField from "../../components/InputField/InputField.jsx";
import RadioButtons from "../../components/RadioButtons/RadioButtons.jsx";
import Checkboxes from "../../components/Checkboxes/Checkboxes.jsx";
import Button from "../../components/Button/Button.jsx";

function NewEvent() {
    const {register, handleSubmit, getValues, formState: {errors}} = useForm();

    const agePreferences = [
        {id: 1, value: "16-20", label: "16 - 20 jaar"},
        {id: 2, value: "21-30", label: "21 - 30 jaar"},
        {id: 3, value: "31-40", label: "31 - 40 jaar"},
        {id: 4, value: "41-50", label: "41 - 50 jaar"},
        {id: 5, value: "51-60", label: "51 - 60 jaar"},
        {id: 6, value: "61-75", label: "61 - 75 jaar"},
        {id: 7, value: "75plus", label: "75+ jaar"},
    ];

    function handleFormSubmit(data) {
        console.log(data);
    }

    return (
        <main>
            <section className="page-section">
                <div className="inner-container">
                    <h1>Nieuwe museumoproep</h1>
                    <form className="new-event-form" noValidate onSubmit={handleSubmit(handleFormSubmit)}>
                        <div className="form-column">
                            <InputField
                                register={register}
                                errors={errors}
                                inputName="event-title"
                                inputLabel="Titel museumbezoek"
                                placeholder="Omschrijf je museumbezoek..."
                                inputId="event-title"
                                inputType="text"
                                validationRules={{
                                    required: {
                                        value: true,
                                        message: "Het invoeren van een titel is verplicht.",
                                    },
                                    minLength: {
                                        value: 10,
                                        message: "De titel moet minimaal 10 tekens lang zijn.",
                                    },
                                    maxLength: {
                                        value: 100,
                                        message: "De titel mag maximaal 100 tekens lang zijn.",
                                    },
                                    validate: (value) => {
                                        if (/<[^>]*>/.test(value)) {
                                            return "HTML-tags zijn niet toegestaan in de titel.";
                                        }
                                        return true;
                                    },
                                }}
                            />
                            <InputField
                                register={register}
                                errors={errors}
                                inputName="event-date"
                                inputType="date"
                                inputLabel="Datum (DD-MM-YYYY)"
                                placeholder=""
                                inputId="event-date"
                                validationRules={{
                                    required: {
                                        value: true,
                                        message: "Het invullen van een datum is verplicht.",
                                    },
                                    validate: (value) => {
                                        if (!value) return true;
                                        const selectedDate = new Date(`${value}T00:00:00`);
                                        const todayStart = new Date();
                                        todayStart.setHours(0, 0, 0, 0);

                                        if (Number.isNaN(selectedDate.getTime())) {
                                            return "Vul een geldige datum in.";
                                        }
                                        if (selectedDate <= todayStart) {
                                            return "De datum moet in de toekomst liggen.";
                                        }
                                        return true;
                                    },
                                }}
                                />
                            <div className="form-group">
                            <InputField
                                register={register}
                                errors={errors}
                                inputName="event-begintime"
                                inputType="time"
                                inputLabel="Begintijd"
                                placeholder=""
                                inputId="event-begintime"
                                validationRules={{
                                    required: {
                                        value: true,
                                        message: "Het invullen van een begintijd is verplicht.",
                                    },
                                }}
                                />
                                <InputField
                                    register={register}
                                    errors={errors}
                                    inputName="event-endtime"
                                    inputType="time"
                                    inputLabel="Eindtijd"
                                    placeholder=""
                                    inputId="event-endtime"
                                    validationRules={{
                                        required: {
                                            value: true,
                                            message: "Het invullen van een eindtijd is verplicht.",
                                        },
                                        validate: (endTime) => {
                                            const startTime = getValues("event-begintime");
                                            if (!startTime || !endTime) return true;
                                            if (endTime <= startTime) {
                                                return "De eindtijd moet later zijn dan de begintijd.";
                                            }
                                            return true;
                                        },
                                    }}
                                />
                            </div>

                            <InputField
                                register={register}
                                errors={errors}
                                inputName="participants"
                                inputLabel="Aantal deelnemers"
                                inputType="number"
                                placeholder="3"
                                inputId="participants"
                                validationRules={{
                                    required: {
                                    value: true,
                                    message: "Het aantal deelnemers is verplicht.",
                                },
                                    valueAsNumber: true,
                                    min: {
                                    value: 2,
                                    message: "Er moeten minimaal 2 deelnemers zijn.",
                                },
                                    max: {
                                    value: 20,
                                    message: "Er mogen maximaal 20 deelnemers zijn.",
                                },
                                }}

                            />
                            <Checkboxes
                                register={register}
                                name="horeca"
                                label="Horeca"
                                errors={errors}
                                validationRules={{}}
                                checkboxes={[
                                    {
                                        id: 1,
                                        value: "horeca",
                                        label: "Inclusief bezoek aan horeca",
                                    }
                                ]}

                            />

                        </div>
                        <div className="form-column">

                            <InputField
                                register={register}
                                errors={errors}
                                inputName="museum-name"
                                inputLabel="Kies je museum"
                                placeholder="Kies je museum uit de lijst"
                                inputId="museum-name"
                                inputType="text"
                                validationRules={{
                                    required: {
                                        value: true,
                                        message: "Het kiezen van een museum is verplicht.",
                                    },
                                }}

                            />
                            <RadioButtons
                                register={register}
                                label="Voorkeur geslacht"
                                name="gender"
                                errors={errors}
                                radioButtons={[
                                    {
                                        id: 1,
                                        value: "no-preference",
                                        label: "Geen voorkeur"
                                    },
                                    {
                                        id: 2,
                                        value: "male",
                                        label: "Mannen"
                                    },
                                    {
                                        id: 3,
                                        value: "female",
                                        label: "Vrouwen"
                                    },
                                    {
                                        id: 4,
                                        value: "non_binary",
                                        label: "Non-binaire personen"
                                    },

                                ]}
                                validationRules={{
                                    required: {
                                        value: true,
                                        message: "Maak een keuze voor voorkeur geslacht.",
                                    },
                                }}
                            />
                            <Checkboxes
                                register={register}
                                name="agepreferences"
                                label="Voorkeur leeftijd"
                                checkboxes={agePreferences}
                                errors={errors}
                                validationRules={{
                                    validate: (value) => {
                                        if (!Array.isArray(value) || value.length === 0) {
                                            return "Selecteer minimaal één leeftijdsvoorkeur.";
                                        }
                                        return true;
                                    },
                                }}
                            />
                            <Button
                                addShadow={false}
                                buttonAction={() => {}}
                                disabledButton={false}
                                className=""
                                buttonLabel="Museumoproep maken"
                                buttonType="submit"
                                buttonStyle="primary"
                                />

                        </div>
                    </form>
                </div>
            </section>
        </main>

    );
}

export default NewEvent;