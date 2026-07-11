type ButtonProps = {
  texto: string;
  onClick: () => void;
}

export const Button = (props: ButtonProps) => {
  return (
    <button onClick={props.onClick}>
      {props.texto}
    </button>
  )
}