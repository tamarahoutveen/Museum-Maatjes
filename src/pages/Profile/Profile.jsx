import './Profile.css';
import MainFooter from "../../components/MainFooter/MainFooter.jsx";
import MainHeader from "../../components/MainHeader/MainHeader.jsx";
import temporaryProfileImage from "../../assets/images/temp-profile-image.png";
import Button from "../../components/Button/Button.jsx";

function ProfilePage() {
    return (
        <>
            <MainHeader/>
            <main className="profile-page">
                <div className="inner-container">
                    <section className="page-header">
                        <a href="#">Pijltje</a>
                        <h1>Profiel aanpassen</h1>
                    </section>
                    <section className="page-content">
                        <form className="profile-form">
                            <div className="profile-form-main">
                                <label htmlFor="birthday">Geboortedatum (DD-MM-YYYY)</label>
                                <input id="birthday" name="birthday" type="date" value="1900-01-01"/>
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

                                <label htmlFor="city">Woonplaats</label>
                                <input id="city" name="city" type="text" placeholder="Waar woon je?"/>

                                <fieldset>
                                    <legend>Museumvoorkeuren</legend>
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
                                </fieldset>

                                <label htmlFor="username">Gebruikersnaam wijzigen</label>
                                <input id="username" name="username" type="text" value="Username"/>

                                <h2>Wachtwoord wijzigen:</h2>

                                <label htmlFor="current-password">Oud wachtwoord</label>
                                <input id="current-password" name="currentPassword" type="password"/>

                                <label htmlFor="new-password">Nieuw wachtwoord</label>
                                <input id="new-password" name="newPassword" type="password"/>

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
                    </section>
                </div>
            </main>
            <MainFooter/>
        </>
    )
        ;
}

export default ProfilePage;