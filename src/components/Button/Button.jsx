import './Button.css';

function Button({
                    buttonType, buttonStyle, addShadow, buttonAction = () => {
    }, buttonLabel, disabledButton = false, className
                }) {

    switch (buttonStyle) {
        case 'primary':
            buttonStyle = 'primary-button'
            break;
        case 'secondary':
            buttonStyle = 'secondary-button'
            break;
        case 'outline':
            buttonStyle = 'outline-button'
            break;
        case 'alternative':
            buttonStyle = 'alternative-button'
            break;
        default:
            buttonStyle = 'primary-button'
            break;
    }

    const classes = [
        buttonStyle,
        className,
        addShadow && 'button-shadow'
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button
            className={classes}
            type={buttonType}
            disabled={disabledButton}
            onClick={() => {
                buttonAction()
            }}
        >
            {buttonLabel}
        </button>
    );
}

export default Button;