function RadioGroup({ label, name, options, value, onChange }) {
  return (
    <div>
      <label style={{ fontWeight: "bold" }}>{label}</label>
      <div className="radio-group">
        {options.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={onChange}
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
}

export default RadioGroup;
