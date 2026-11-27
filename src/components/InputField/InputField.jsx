import './InputField.css';

function InputField({inputType, placeholder, inputLabel}){

    return  (
        <>
            <label htmlFor="city">{inputLabel}</label>
            <input id="city" name="city" type={inputType} placeholder={placeholder}/>
        </>
    );
}

export default InputField;