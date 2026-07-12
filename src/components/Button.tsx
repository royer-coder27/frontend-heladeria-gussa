import './Button.css'

type ButtonProps = {
  texto: string;
  onClick: () => void;
}

export const Button = (props: ButtonProps) => {
  return (
    <button className="boton" onClick={props.onClick}>
      {props.texto}
    </button>
  )
}