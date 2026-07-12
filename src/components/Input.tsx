type InputProps = {
  label: string;
  value: string;
  onChange: (nuevoValor: string) => void;
  placeholder?: string;
  type?: string;
}

export const Input = (props: InputProps) => {
  return (
    <div>
      <label>{props.label}</label>
      <input
        type={props.type || 'text'}
        value={props.value}
        placeholder={props.placeholder}
        onChange={(e) => props.onChange(e.target.value)}
      />
    </div>
  )
}