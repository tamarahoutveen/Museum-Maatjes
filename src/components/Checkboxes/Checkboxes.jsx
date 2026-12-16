import './Checkboxes.css';

function Checkboxes({ label, checkboxes = [], name, register }) {
    return (
        <fieldset>
            <legend>{label}</legend>
            <div className="two-columns-checkboxes">
                {checkboxes.map((checkbox) => (
                    <label key={checkbox.id}>
                        <input
                            type="checkbox"
                            value={checkbox.value}
                            {...(register ? register(name) : {})}
                        />
                        <span>{checkbox.label}</span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

export default Checkboxes;