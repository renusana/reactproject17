
const Button = ({ onClick, count }) => {
    return (
        <button onClick={onClick} style={{ backgroundColor: "green", color: "white" }}>
            Click Me ({count})
        </button>
    );
};

export default Button;
