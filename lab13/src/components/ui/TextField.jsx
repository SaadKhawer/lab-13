function TextField({ id, label, ref, className = '', ...rest }) {
  return (
    <div className={`field ${className}`.trim()}>
      {label && <label htmlFor={id}>{label}</label>}
      <input id={id} ref={ref} {...rest} />
    </div>
  );
}

export default TextField;
