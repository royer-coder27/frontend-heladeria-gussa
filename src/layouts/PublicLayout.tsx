import type { ReactNode } from 'react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

type PublicLayoutProps = {
  children: ReactNode;
}

export const PublicLayout = (props: PublicLayoutProps) => {
  return (
    <div>
      <Navbar />
      <main style={{ minHeight: '80vh', padding: '20px' }}>
        {props.children}
      </main>
      <Footer />
    </div>
  )
}