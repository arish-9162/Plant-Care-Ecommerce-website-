import axios from "axios";
import { useEffect, useState } from "react";
import { getCookie, server_url } from "../../Utils/Script";
import { toast, ToastContainer } from "react-toastify";

function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    email: ""
  });

  useEffect(() => {
    getProfileInfo();
  }, []);

  async function getProfileInfo() {
    try {
      const token = getCookie("userToken");
      const response = await axios.get(`${server_url}/profile`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true
      });

      const { error, message, record } = response.data;

      if (error) {
        toast.error(message);
      } else {
        setProfile(record[0]);
        setFormData({
          fullname: record[0].fullname,
          email: record[0].email
        });
      }
    } catch (err) {
      toast.error("Failed to fetch profile");
      console.error(err);
    }
  }

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = getCookie("userToken");
      const response = await axios.put(`${server_url}/profile`, formData, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true
      });

      const { error, message } = response.data;
      if (error) {
        toast.error(message);
      } else {
        toast.success("Profile updated");
        setShowForm(false);
        getProfileInfo(); // Refresh profile
      }
    } catch (err) {
      toast.error("Failed to update profile");
    }
  };

  return (
    <div className="container py-5">
      <ToastContainer />
      <div className="row justify-content-center">
        <div className="col-md-7">
          <h1>My Profile</h1>

          {profile && !showForm && (
            <div>
              <p>Name: {profile.fullname}</p>
              <p>Email: {profile.email}</p>

              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="btn btn-success btn-sm"
              >
                Edit Profile
              </button>
            </div>
          )}

          {showForm && (
            <form onSubmit={handleFormSubmit} className="mt-3">
              <div className="form-group mb-3">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-sm">
                Save Changes
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm ms-2"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyProfile;
