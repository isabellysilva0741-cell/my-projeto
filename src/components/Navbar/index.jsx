import { Link } from "react-router-dom"

export const Navbar = () => {
    return (
        <nav className="flex gap-4 border-b">
            <Link to="/">home</Link>
            <Link to="/features">features</Link> 
            <Link to= "/contact"></Link>
        </nav>
    )
}