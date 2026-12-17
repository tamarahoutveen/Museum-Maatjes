import './RadioButtons.css'

function RadioButtons({label, radioButtons, register, name, errors, validationRules}) {
    return (
        <fieldset>
            <legend>{label}</legend>
            {radioButtons.map((radiobutton) => (
                <label key={radiobutton.id}>
                    <input
                        type="radio"
                        value={radiobutton.value}
                        name={name}
                        {...(register ? register(name, validationRules) : {})}
                    />
                    {radiobutton.label}
                </label>
            ))}
            {errors?.[name] && <p className="error-message">{errors[name].message}</p>}
        </fieldset>
    );
}

export default RadioButtons;