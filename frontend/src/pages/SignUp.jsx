import React from "react";
import { Link } from "react-router-dom";

export default function SignUp() {
  return (
    <div className="flex items-center flex-col ">
      <h1 className="text-3xl text-center font-semibold my-7"> Sign Up </h1>

      <form className="flex flex-col gap-4 w-[512px]  text-center text-2xl ">
        <input
          type="text"
          placeholder="username"
          className="border p-4 rounded-lg"
          id="username"
        />
        <input
          type="text"
          placeholder="email"
          className="border p-4 rounded-lg"
          id="email"
        />
        <input
          type="text"
          placeholder="password"
          className="border p-4 rounded-lg"
          id="password"
        />

        <div className="btns flex flex-row justify-evenly">
          <button className="bg-black text-white rounded-md p-2 w-30  hover:opacity-90 ">
            Sign Up
          </button>
          <button className="bg-red-600 text-white rounded-md p-2 w-30 ">
            Sign Up with Google
          </button>
        </div>
      </form>

      <div className="mt-12 flex flex-col   gap-4 text-center my-7  ">
        <h2>Already Have an account ? </h2>
        <Link to={"/sign-in"}>
          <button className="text-white p-4 rounded-md bg-blue-500 ">Sign In</button>
        </Link>
      </div>
    </div>
  );
}
