// this is a server component by default
import LoginForm from "@/app/_components/LoginForm";
import React from "react";


const LoginPage = () => {
  return (
    <div className="max-w-md mx-auto text-black bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Login</h1>
      <LoginForm />
      <p>
        Don't have an account? <a href="/register" className="text-blue-500 hover:underline">Register here</a>
      </p>
    </div>
  );
};

export default LoginPage;

