import React, { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";
import { useDispatch,useSelector} from "react-redux";
import { signInFailure, signInStart,signInSuccess} from "../redux/user/userSlice.js";




export default function SignIn() {
  const [formData, setFormData] = useState({});
  const { loading, error } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(signInStart());
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      console.log(data);
      if (data.success === false) {
        dispatch(signInFailure(data.message));
        return;
      }
      dispatch(signInSuccess(data));
      navigate('/');
    } catch (error) {
      dispatch(signInFailure(error.message));
    }
  };

  return (
    <div className="flex items-center flex-col ">
      <h1 className="text-3xl text-center font-semibold my-7"> Sign In</h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-[512px]  text-center text-2xl "
      >
        <input
          type="email"
          placeholder="email"
          className="border p-4 rounded-lg"
          id="email"
          onChange={handleChange}
        />
        <input
          type="password"
          placeholder="password"
          className="border p-4 rounded-lg"
          id="password"
          onChange={handleChange}
        />

        <div disabled={loading} className="btns flex flex-row justify-evenly">
          <button className="bg-black text-white rounded-md p-2 w-30  hover:opacity-90 ">
            {loading ? "Loading" : "Sign In"}
          </button>
          <button className="bg-red-600 text-white rounded-md p-2 w-30 ">
            Sign in with Google
          </button>
        </div>
      </form>

      <div className="mt-12 flex flex-col   gap-4 text-center my-7  ">
        <h2>Dont have an account Have an account ? </h2>
        <Link to={"/sign-up"}>
          <button className="text-white p-4 rounded-md bg-blue-500 ">
            Sign Up
          </button>
        </Link>
      </div>
      {error && <h4 className="text-red-400 mt-5">{error}</h4>}
    </div>
  );
}
