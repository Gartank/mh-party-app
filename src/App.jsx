import { Fragment } from 'react'

export function App() {
    return (
    <Fragment>
        <header>
            <Header />
        </header>
        <aside>
            <PartyManager />
        </aside>
        <main>
            <Roulette />
        </main>
        <footer>
            <Footer />
        </footer>
    </Fragment>
    )
}