import styles from "./Button.module.css"

function Button({
  children,
  onClick,
  className = "",
  disabled = false,
  type = "button",
  ...props
}) {
  return (
    <button    type={type}
      className={`${styles.button} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;