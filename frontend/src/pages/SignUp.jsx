import React, { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";

export default function SignUp() {
  const [formData, setFormData] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()
  const handleChange = (data) => {
    setFormData({
      ...formData,
      [data.target.id]: data.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) {
        setError(data.message);
        setLoading(false);
        return;
      }
      setLoading(false);
      setError(null);
    } catch (error) {
      setLoading(false);
      setError(error.message);
    }
  };

  return (
    <div className="flex items-center flex-col ">
      <h1 className="text-3xl text-center font-semibold my-7"> Sign Up </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-[512px]  text-center text-2xl "
      >
        <input
          type="text"
          placeholder="username"
          className="border p-4 rounded-lg"
          id="username"
          onChange={handleChange}
        />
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
            {loading ? "Loading" : "Sign Up"}
          </button>
          <button className="bg-red-600 text-white rounded-md p-2 w-30 ">
            Sign Up with Google
          </button>
        </div>
      </form>

      <div className="mt-12 flex flex-col   gap-4 text-center my-7  ">
        <h2>Already Have an account ? </h2>
        <Link to={"/sign-in"}>
          <button className="text-white p-4 rounded-md bg-blue-500 ">
            Sign In
          </button>
        </Link>
      </div>
      {error && <h4 className="text-red-400 mt-5">{error}</h4>}
    </div>
  );
}
