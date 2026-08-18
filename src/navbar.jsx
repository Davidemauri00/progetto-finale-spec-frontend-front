

export default function NavBar() {
    return (
        <nav className="navbar justify-content-evenly bg-dark" >
            <a className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" href="/">Lista Prodotti Smart Tech</a>
            <a className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" href="/compare">Compara i due Prodotti</a>
            <a className="link-light link-underline-opacity-0 link-underline-opacity-100-hover" href="/favorites">Preferiti</a>
        </nav>
    )
}