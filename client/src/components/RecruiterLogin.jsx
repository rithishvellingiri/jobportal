import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

const RecruiterLogin = () => {
  const [state, setState] = useState("Login");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState(null);
  const [isTextDataSubmited, setIsTextDataSubmited] = useState(false);
  const [loading, setLoading] = useState(false);

  const { setShowRecruiterLogin, backendUrl, setCompanyToken, setCompanyData } = useContext(AppContext);
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // Step 1 of Sign Up: collect text data, move to image step
    if (state === "Sign Up" && !isTextDataSubmited) {
      return setIsTextDataSubmited(true);
    }

    setLoading(true);
    try {
      if (state === "Login") {
        const { data } = await axios.post(
          `${backendUrl}/api/company/login`,
          { email, password }
        );

        if (data.success) {
          setCompanyData(data.company);
          setCompanyToken(data.token);
          localStorage.setItem('companyToken', data.token);
          setShowRecruiterLogin(false);
          toast.success(`Welcome back, ${data.company.name}!`);
          navigate('/dashboard/add-job');
        } else {
          toast.error(data.message || 'Login failed');
        }

      } else {
        // Sign Up: convert image to base64 if provided, or use empty string
        let imageData = '';
        if (image) {
          imageData = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(image);
          });
        }

        const { data } = await axios.post(
          `${backendUrl}/api/company/register`,
          { name, email, password, image: imageData }
        );

        if (data.success) {
          setCompanyData(data.company);
          setCompanyToken(data.token);
          localStorage.setItem('companyToken', data.token);
          setShowRecruiterLogin(false);
          toast.success('Account created successfully!');
          navigate('/dashboard/add-job');
        } else {
          toast.error(data.message || 'Registration failed');
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center">
      <form
        onSubmit={onSubmitHandler}
        className="relative bg-white p-10 rounded-xl text-slate-500 shadow-xl w-full max-w-md"
      >
        <h1 className="text-center text-2xl text-neutral-700 font-medium">
          Recruiter {state}
        </h1>
        <p className="text-sm text-center mt-1 mb-2">
          {state === "Login" ? "Welcome back! Please sign in to continue." : "Create your recruiter account."}
        </p>

        {/* Sign Up Step 2: Upload image */}
        {state === "Sign Up" && isTextDataSubmited ? (
          <div className="flex flex-col items-center gap-4 my-8">
            <label htmlFor="image" className="cursor-pointer">
              <img
                className="w-20 h-20 rounded-full object-cover border-2 border-blue-300"
                src={image ? URL.createObjectURL(image) : assets.upload_area}
                alt="Company Logo"
              />
              <input
                onChange={(e) => setImage(e.target.files[0])}
                type="file"
                id="image"
                accept="image/*"
                hidden
              />
            </label>
            <p className="text-sm text-gray-500">Click to upload company logo (optional)</p>
          </div>
        ) : (
          <>
            {/* Company Name (Sign Up only) */}
            {state !== "Login" && (
              <div className="border flex items-center gap-2 rounded-full mt-5 px-4 py-2">
                <img src={assets.person_icon} alt="" />
                <input
                  className="outline-none text-sm w-full"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  type="text"
                  placeholder="Company Name"
                  required
                />
              </div>
            )}

            {/* Email */}
            <div className="border flex items-center gap-2 rounded-full mt-5 px-4 py-2">
              <img src={assets.email_icon} alt="" />
              <input
                className="outline-none text-sm w-full"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                placeholder="Email address"
                required
              />
            </div>

            {/* Password */}
            <div className="border flex items-center gap-2 rounded-full mt-5 px-4 py-2">
              <img src={assets.lock_icon} alt="" />
              <input
                className="outline-none text-sm w-full"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                placeholder="Password"
                required
              />
            </div>
          </>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 w-full text-white py-2 rounded-full mt-5 disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : state === "Login"
            ? "Login"
            : isTextDataSubmited
            ? "Create Account"
            : "Next →"}
        </button>

        {/* Toggle Login/Sign Up */}
        {state === "Login" ? (
          <p className="mt-5 text-center text-sm">
            Don&apos;t have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer font-medium"
              onClick={() => { setState("Sign Up"); setIsTextDataSubmited(false); }}
            >
              Sign Up
            </span>
          </p>
        ) : (
          <p className="mt-5 text-center text-sm">
            Already have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer font-medium"
              onClick={() => { setState("Login"); setIsTextDataSubmited(false); }}
            >
              Login
            </span>
          </p>
        )}

        {/* Close button */}
        <img
          onClick={() => setShowRecruiterLogin(false)}
          className="absolute top-5 right-5 cursor-pointer w-5"
          src={assets.cross_icon}
          alt="Close"
        />
      </form>
    </div>
  );
};

export default RecruiterLogin;
