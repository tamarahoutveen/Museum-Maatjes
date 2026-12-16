import './NewEvent.css';
import {useForm} from "react-hook-form";
import InputField from "../../components/InputField/InputField.jsx";
import RadioButtons from "../../components/RadioButtons/RadioButtons.jsx";
import Checkboxes from "../../components/Checkboxes/Checkboxes.jsx";
import Button from "../../components/Button/Button.jsx";

function NewEvent() {
    const {register, handleSubmit, formState: {errors}} = useForm();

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
                                    required: true,
                                    message: "Het invoeren van een titel is verplicht"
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

                                    }}
                                />
                            </div>

                            <InputField
                                register={register}
                                errors={errors}
                                inputName="participants"
                                validationRules={{}}
                                inputLabel="Aantal deelnemers"
                                inputType="number"
                                placeholder="3"
                                inputId="participants"
                            />
                            <Checkboxes
                                register={register}
                                name="horeca"
                                label="Horeca"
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
                                    required: true,
                                    message: "Het invoeren van een titel is verplicht"
                                }}

                            />
                            <RadioButtons
                                register={register}
                                label="Voorkeur geslacht"
                                name="gender"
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
                            />
                            <Checkboxes
                                register={register}
                                name="agepreferences"
                                label="Voorkeur leeftijd"
                                checkboxes={agePreferences}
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