 import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout.jsx";
import UsersLayout from "./layouts/UsersLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Signup from "./pages/Signup.jsx";
import Login from './pages/Login.jsx';

// User Pages
import Dashboard from "./pages/Users/Dashboard.jsx";
import MyPlants from "./pages/Users/MyPlants.jsx";
import Cart from "./pages/Users/Cart.jsx";
import ChangePassword from "./pages/Users/ChangePassword.jsx";
import Plants from "./pages/Users/Plants.jsx";
import Allplants from "./pages/Users/Allplants.jsx"; // ✅ Keep this
import Problems from "./pages/Users/Problems.jsx";
import UserProfile from "./pages/Users/MyProfile.jsx";
import UserOrders from "./pages/Users/Orders.jsx";
import OrderSuccess from "./pages/Users/OrderSuccess.jsx";

import Indoor from "./pages/Users/Indoor.jsx";
import Outdoor from "./pages/Users/Outdoor.jsx";
import Succulent from "./pages/Users/Succulent.jsx";
import Herbs from "./pages/Users/Herbs.jsx";
import Flowering from "./pages/Users/Flowering.jsx";
import PlantDetails from "./pages/Users/PlantDetails";

// Admin pages
import AdminDashboard from "./pages/Admin/AdminDashboard.jsx";
import ManageUsers from './pages/Admin/ManageUsers.jsx';
import Orders from './pages/Admin/Orders.jsx';
import AdminChangePassword from "./pages/Admin/AdminChangePassword.jsx";
import AdminProfile from './pages/Admin/AdminProfile.jsx';
import ManagePlants from './pages/Admin/ManagePlants.jsx';
import ManageProblems from './pages/Admin/ManageProblems.jsx';
 



function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Layout Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="signup" element={<Signup />} />
          <Route path="login" element={<Login />} />
        </Route>

        {/* User Layout Routes */}
        <Route path="/user" element={<UsersLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="myplants" element={<MyPlants />} />
          <Route path="cart" element={<Cart />} />
          <Route path="changepassword" element={<ChangePassword />} />
          <Route path="plants" element={<Plants />} />
          <Route path="allplants" element={<Allplants />} />
          <Route path="plant/:id" element={<PlantDetails />} /> 
          <Route path="problems" element={<Problems />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="indoor" element={<Indoor />} />
          <Route path="outdoor" element={<Outdoor />} />
          <Route path="succulent" element={<Succulent />} />
          <Route path="herbs" element={<Herbs />} />
          <Route path="flowering" element={<Flowering />} />
         <Route path="orders" element={<UserOrders />} />
          <Route path="ordersuccess" element={<OrderSuccess />} />
        </Route>
   

   
        {/* Admin Layout Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="manage-users" element={<ManageUsers />} />
          <Route path="orders" element={<Orders />} />
          <Route path="change-password" element={<AdminChangePassword />} />
          <Route path="admin-profile" element={<AdminProfile />} />
          <Route path="manage-plants" element={<ManagePlants />} />
          <Route path="manage-problems" element={<ManageProblems />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
