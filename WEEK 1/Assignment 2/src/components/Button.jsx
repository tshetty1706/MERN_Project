const Button = ({ label, onClick, type = "button" }) => (
  <button className="button" type={type} onClick={onClick}>
    {label}
  </button>
);

export default Button;
