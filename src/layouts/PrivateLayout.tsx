import type { ReactNode } from 'react'
import { Sidebar } from '../components/Sidebar'

type PrivateLayoutProps = {
  children: ReactNode;
}

export const PrivateLayout = (props: PrivateLayoutProps) => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '24px' }}>
        {props.children}
      </main>
    </div>
  )
}