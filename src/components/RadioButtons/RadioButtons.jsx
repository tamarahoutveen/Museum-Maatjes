import './RadioButtons.css'

function RadioButtons({label, radioButtons, register, name}) {
    return (
        <fieldset>
            <legend>{label}</legend>
            {radioButtons.map((radiobutton) => (
                <label key={radiobutton.id}>
                    <input
                        type="radio"
                        value={radiobutton.value}
                        name={name}
                        {...(register ? register(name) : {})}
                    />
                    {radiobutton.label}
                </label>
            ))}
        </fieldset>
    );
}

export default RadioButtons;