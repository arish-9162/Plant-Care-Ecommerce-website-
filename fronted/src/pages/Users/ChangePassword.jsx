
 import axios from "axios"; 
import { useForm } from 'react-hook-form';
import { server_url,getCookie} from "../../Utils/Script";
import Cookies from 'js-cookie';
import { toast,ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";
function ChangePassword() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();
const navigate = useNavigate();
  async function onSubmit(data) {
  try {
    const token = getCookie('userToken'); 
    const url = `${server_url}/changePassword`;

    const response = await axios.put(url, data, {
      withCredentials: true,
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const { error, message } = response.data;

    if (error) {
      toast.error(message);
    } else {
      reset();  
      toast.success(message);
      setTimeout(() => {
        navigate('/user/dashboard');
      }, 2000);
    }
  } catch (error) {
    toast.error("Something went wrong. Please try again.");
    console.error(error);
  }
}

  return (
    

    <div className="container w-[400px] mx-auto mt-20 p-6 border rounded-lg shadow-lg">
      
      <h2 className="text-2xl font-bold mb-4">Change Password</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Current Password */}
        <div className='mb-3'>
          <label>Current Password</label>
          <input type="password"{...register('currentPassword')} className='form-control' />
        </div>

        <div className='mb-3'>
          <label>New Password</label>
          <input type="password"{...register('newPassword')} className='form-control' />
        </div>
        {/* Confirm Password */}
        <div className='mb-3'>
          <label>Confirm Password </label>
          <input type="password"{...register('confirmPassword')} className='form-control'/>
         </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Changing…' : 'Change Password'}
        </button>
      </form>
      <ToastContainer position="top-center" />
    </div>
  
  );
}

export default ChangePassword;
