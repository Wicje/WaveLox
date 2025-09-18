import './globals.css'
import '../lib/animation.css'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import ClientInit from '../components/ClientInit'

export const metadata = {
  title: 'Wavelox Cinematography',
  description: 'Immersive movie production & directing experience',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>
                    {children}
        </main>
        <Footer />
<ClientInit/>

      </body>
    </html>
  )
}

