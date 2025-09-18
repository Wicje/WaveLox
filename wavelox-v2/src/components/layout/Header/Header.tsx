import Navigation from './Navigation'

export default function Header() {
  return (
    <header className="header">
      <div className="container flex-between">
        <div className="logo">Wavelox</div>
        <Navigation />
      </div>
    </header>
  )
}

