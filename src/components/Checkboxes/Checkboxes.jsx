import './Checkboxes.css';

function Checkboxes({ label, checkboxes = [], name, register, validationRules, errors }) {
    return (
        <fieldset>
            <legend>{label}</legend>
            <div className="two-columns-checkboxes">
                {checkboxes.map((checkbox) => (
                    <label key={checkbox.id}>
                        <input
                            type="checkbox"
                            value={checkbox.value}
                            {...(register ? register(name, validationRules) : {})}
                        />
                        <span>{checkbox.label}</span>
                    </label>

                ))}
                {errors?.[name] && <p className="error-message">{errors[name].message}</p>}
            </div>
        </fieldset>
    );
}

export default Checkboxes;