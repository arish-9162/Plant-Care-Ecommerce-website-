import { Outlet, useLocation } from "react-router-dom";
import PublicNavbar from "../components/PublicNavbar.jsx";
import Footer from "../components/Footer.jsx";
import { ToastContainer } from 'react-toastify';

function PublicLayout() {
    const location = useLocation();

    // ✅ Hide Navbar and Footer on login/signup pages
    const hideLayout = location.pathname === "/login" || location.pathname === "/signup";

    return (
        <div>
            {!hideLayout && <PublicNavbar />}
            <Outlet />
            {!hideLayout && <Footer />}
            <ToastContainer
                position="top-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </div>
    );
}

export default PublicLayout;
