import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar.jsx";
import Footer from "../components/Footer.jsx";
import { ToastContainer, toast } from 'react-toastify';

function AdminLayout() {
    return (
        <div>
            <AdminNavbar />
            <Outlet />
            <Footer />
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

export default  AdminLayout;  
