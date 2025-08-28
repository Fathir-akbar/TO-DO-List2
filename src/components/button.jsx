import "./button.css";

function Button({ children, onClick, variant, className = "", ...props }) {
  let btnClass = className;
  if (variant === "warning") btnClass += " btn-edit";
  else if (variant === "danger") btnClass += " btn-hapus";
  else btnClass += " btn-tambah";

  return (
    <button className={btnClass.trim()} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export default Button;
