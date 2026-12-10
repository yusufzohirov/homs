import { Outlet, Link } from "react-router"

const Layout = () => {
    return (
        <div>
            <nav className="flex gap-5 p-5 bg-gray-200">
                <Link to>TodoPage</Link>
            </nav>

            <Outlet />
        </div>
    )
}

export default Layout