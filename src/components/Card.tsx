import type { ReactNode } from 'react'

type CardProps = {
  children: ReactNode;
}

export const Card = (props: CardProps) => {
  return (
    <div style={{
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      padding: '16px',
      backgroundColor: '#ffffff'
    }}>
      {props.children}
    </div>
  )
}