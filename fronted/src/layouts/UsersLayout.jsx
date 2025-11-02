import { Outlet } from "react-router-dom";
import UserNavbar from "../components/UserNavbar.jsx";
import Footer from "../components/Footer.jsx";
import { ToastContainer, toast } from 'react-toastify';

function UsersLayout() {
    return (
        <div>
            <UserNavbar />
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

export default  UsersLayout;  
