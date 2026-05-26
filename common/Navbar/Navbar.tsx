
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav>
            <h1>Navbar</h1>
            <ul>
                <li>
                    <Link href="/">Homepage</Link>
                </li>
                <li>
                    <Link href="/kontakt">Kontakt</Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar