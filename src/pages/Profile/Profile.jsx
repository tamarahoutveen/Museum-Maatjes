import './Profile.css';
import temporaryProfileImage from "../../assets/images/temp-profile-image.png";
import Button from "../../components/Button/Button.jsx";
import InputField from "../../components/InputField/InputField.jsx";
import {useForm} from "react-hook-form";

function ProfilePage() {
    const {register, handleSubmit, formState:{errors}} = useForm();

    function handleFormSubmit(data){
        console.log(data);
    }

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
                            <fieldset>
                                <legend>Geslacht</legend>
                                <label>
                                    <input type="radio" name="gender" value="prefer_not_to_say"/>
                                    Zeg ik liever niet
                                </label>
                                <label>
                                    <input type="radio" name="gender" value="male"/>
                                    Man
                                </label>
                                <label>
                                    <input type="radio" name="gender" value="female"/>
                                    Vrouw
                                </label>
                                <label>
                                    <input type="radio" name="gender" value="non_binary"/>
                                    Non-binair
                                </label>
                            </fieldset>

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

                            <fieldset className="preferences-group">
                                <legend>Museumvoorkeuren</legend>
                                <div className="preferences-options">
                                <label>
                                    <input type="checkbox" name="preferences" value="moderne-kunst"/>
                                    Moderne kunst
                                </label>
                                <label>
                                    <input type="checkbox" name="preferences" value="openlucht-erfgoed"/>
                                    Openlucht &amp; Erfgoed
                                </label>
                                <label>
                                    <input type="checkbox" name="preferences" value="oude-meesters"/>
                                    Oude meesters
                                </label>
                                <label>
                                    <input type="checkbox" name="preferences" value="archeologie-oudheid"/>
                                    Archeologie &amp; Oudheid
                                </label>
                                <label>
                                    <input type="checkbox" name="preferences" value="fotografie-film"/>
                                    Fotografie &amp; Film
                                </label>
                                <label>
                                    <input type="checkbox" name="preferences" value="natuurhistorie"/>
                                    Natuurhistorie
                                </label>
                                <label>
                                    <input type="checkbox" name="preferences" value="design-mode"/>
                                    Design &amp; Mode
                                </label>
                                <label>
                                    <input type="checkbox" name="preferences" value="wetenschap-techniek"/>
                                    Wetenschap &amp; Techniek
                                </label>
                                <label>
                                    <input type="checkbox" name="preferences" value="kastelen"/>
                                    Kastelen
                                </label>
                                <label>
                                    <input type="checkbox" name="preferences" value="volkenkunde"/>
                                    Volkenkunde
                                </label>
                                </div>
                            </fieldset>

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
                                        message:"Je nieuwe gebruikersnaam moet minimaal 3 tekens lang zijn."
                                    },
                                    maxLength: {
                                        value: 20,
                                        message: "Je moet minimaal 2 tekens lang zijn."
                                    }
                                }
                                }

                                />

                            <h2>Wachtwoord wijzigen:</h2>

                            <div className="form-group">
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
                            <img src={temporaryProfileImage} alt="Huidige profielfoto"
                                 className="avatar-preview"/>
                            <div className="avatar-upload">
                                <label htmlFor="avatar">Profielfoto</label>
                                <input id="avatar" name="avatar" type="file" accept="image/jpeg,image/png"/>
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