import './Profile.css';
import temporaryProfileImage from "../../assets/images/temp-profile-image.png";
import Button from "../../components/Button/Button.jsx";
import InputField from "../../components/InputField/InputField.jsx";
import {useForm} from "react-hook-form";
import Checkboxes from "../../components/Checkboxes/Checkboxes.jsx";
import RadioButtons from "../../components/RadioButtons/RadioButtons.jsx";
import {useEffect, useState} from "react";

function ProfilePage() {
    const {register, handleSubmit, formState: {errors}} = useForm({
        defaultValues: {
            birthday: "2000-01-01",
            email: "samantha@voorbeeld.nl",
            gender: "female",
            city: "Leiden",
            museumpreferences: ["moderne-kunst", "archeologie-oudheid"],
            username: "samantha_m",
        },
    });
    const museumPreferences = [
        {id: 1, value: "moderne-kunst", label: "Moderne kunst"},
        {id: 2, value: "openlucht-erfgoed", label: "Openlucht & Erfgoed"},
        {id: 3, value: "oude-meesters", label: "Oude meesters"},
        {id: 4, value: "archeologie-oudheid", label: "Archeologie & Oudheid"},
        {id: 5, value: "fotografie-film", label: "Fotografie & Film"},
        {id: 6, value: "natuurhistorie", label: "Natuurhistorie"},
        {id: 7, value: "design-mode", label: "Design & Mode"},
        {id: 8, value: "wetenschap-techniek", label: "Wetenschap & Techniek"},
        {id: 9, value: "kastelen", label: "Kastelen"},
        {id: 10, value: "volkenkunde", label: "Volkenkunde"},
    ];
    const [previewUrl, setPreviewUrl] = useState(temporaryProfileImage);
    const [avatarFile, setAvatarFile] = useState(null);

    function handleAvatarChange(event) {
        const file = event.target.files?.[0];
        if (!file) return;

        const objectUrl = URL.createObjectURL(file);
        setAvatarFile(file);
        setPreviewUrl(objectUrl);
    }

    function handleFormSubmit(data) {
        const completeData = {
            ...data,
            profileImg: avatarFile,
        };

        console.log(completeData);
    }

    useEffect(() => {
        if (!previewUrl || previewUrl === temporaryProfileImage) {
            return;
        }

        return function cleanup() {
            URL.revokeObjectURL(previewUrl);
        }
    }, [previewUrl]);

    return (
        <main>
            <section className="page-section page-header">
                <div className="inner-container">
                    <h1>Profiel aanpassen</h1>
                </div>
            </section>
            <section className="page-section page-content">
                <div className="inner-container">
                    <form className="profile-form" noValidate onSubmit={handleSubmit(handleFormSubmit)}>
                        <div className="profile-form-main">
                            <InputField
                                inputLabel="Geboortedatum (DD-MM-YYYY)"
                                inputName="birthday"
                                placeholder="00-00-2000"
                                errors={errors}
                                register={register}
                                inputId="birthday"
                                inputType="date"
                                validationRules={{
                                    required: {
                                        value: true,
                                        message: "Het invullen van een geboortedatum is verplicht.",
                                    },
                                    validate: (value) => {
                                        if (!value) return true;

                                        const selectedDate = new Date(value);
                                        const today = new Date();

                                        if (Number.isNaN(selectedDate.getTime())) {
                                            return "Vul een geldige datum in.";
                                        }
                                        if (selectedDate > today) {
                                            return "Je geboortedatum kan niet in de toekomst liggen.";
                                        }
                                        const minAgeDate = new Date(
                                            today.getFullYear() - 16,
                                            today.getMonth(),
                                            today.getDate()
                                        );
                                        if (selectedDate > minAgeDate) {
                                            return "Je moet minimaal 16 jaar zijn om een profiel aan te maken.";
                                        }

                                        return true;
                                    },
                                }}
                            />
                            <RadioButtons
                                register={register}
                                label="Geslacht"
                                name="gender"
                                radioButtons={[
                                    {
                                        id: 1,
                                        value: "prefer_not_to_say",
                                        label: "Zeg ik liever niet"
                                    },
                                    {
                                        id: 2,
                                        value: "male",
                                        label: "Man"
                                    },
                                    {
                                        id: 3,
                                        value: "female",
                                        label: "Vrouw"
                                    },
                                    {
                                        id: 4,
                                        value: "non_binary",
                                        label: "Non-binair"
                                    },

                                ]}
                            />

                            <InputField
                                inputLabel="Woonplaats"
                                register={register}
                                errors={errors}
                                placeholder="Waar woon je?"
                                inputName="city"
                                inputType="text"
                                inputId="city"
                                validationRules={{
                                    required: {
                                        value: false,
                                    },
                                    minLength: {
                                        value: 3,
                                        message: "Je woonplaats moet ten minste 3 karakters lang zijn."
                                    }
                                }}
                            />

                            <Checkboxes
                                label="Museumvoorkeuren"
                                name="museumpreferences"
                                register={register}
                                checkboxes={museumPreferences}
                            />

                            <InputField
                                inputLabel="Gebruikersnaam wijzigen"
                                register={register}
                                errors={errors}
                                placeholder="hier de huidige gebruikersnaam"
                                inputName="username"
                                inputId="username"
                                inputType="text"
                                validationRules={
                                    {
                                        required: {
                                            value: false,

                                        },
                                        minLength: {
                                            value: 3,
                                            message: "Je nieuwe gebruikersnaam moet minimaal 3 tekens lang zijn."
                                        },
                                        maxLength: {
                                            value: 20,
                                            message: "Je moet minimaal 2 tekens lang zijn."
                                        }
                                    }
                                }

                            />

                            <div className="form-group">
                                <h2>Wachtwoord wijzigen:</h2>
                                <InputField
                                    inputLabel="Oud Wachtwoord"
                                    inputType="password"
                                    inputId="password-old"
                                    placeholder=""
                                    inputName="password-old"
                                    register={register}
                                    errors={errors}
                                    validationRules={{
                                        required: {
                                            value: false,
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
                                    inputLabel="Nieuw wachtwoord"
                                    inputType="password"
                                    inputId="password-new"
                                    placeholder=""
                                    inputName="password-new"
                                    register={register}
                                    errors={errors}
                                    validationRules={{
                                        minLength: {
                                            value: 8,
                                            message: "Het wachtwoord moet minimaal 8 tekens en ten minste 1 cijfer en 1 speciaal teken (bijv. !@#$) bevatten.",
                                        },
                                        pattern: {
                                            value: /^(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
                                            message: "Het wachtwoord moet ten minste 1 cijfer en 1 speciaal teken (bijv. !@#$) bevatten.",
                                        }
                                    }
                                    }
                                />
                            </div>

                            <Button
                                disabledButton={false}
                                addShadow={false}
                                buttonAction={() => console.log('Hier een actie aan koppelen')}
                                buttonLabel="Profiel opslaan"
                                buttonStyle="primary"
                                buttonType="submit"
                            />
                        </div>
                        <aside className="profile-form-photo">
                            <img src={previewUrl}
                                 alt="Profielfoto voorbeeld"
                                 className="avatar-preview"/>

                            <div className="avatar-upload form-field-group">
                                <label htmlFor="avatar">Profielfoto</label>
                                <input
                                    id="avatar"
                                    name="avatar"
                                    type="file"
                                    accept="image/jpeg,image/png"
                                    onChange={handleAvatarChange}
                                />
                                <p className="hint">Foto eisen: JPG of PNG, max. 3 MB</p>
                            </div>
                        </aside>
                    </form>
                </div>
            </section>
        </main>
    )
        ;
}

export default ProfilePage;