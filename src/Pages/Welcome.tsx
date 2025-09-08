// src/pages/Welcome.tsx
import { useState } from "react";
import LoginForm from "../Components/LoginForm";
import SignupForm from "../Components/SignupForm";

export default function Welcome() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded shadow w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">
          {showLogin ? "Login to SocialApp" : "Signup for SocialApp"}
        </h1>

        {showLogin ? <LoginForm /> : <SignupForm />}

        <div className="text-center mt-4 text-sm text-gray-600">
          {showLogin ? (
            <>
              Don't have an account?{" "}
              <button
                onClick={() => setShowLogin(false)}
                className="text-blue-500 hover:underline"
              >
                Signup
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setShowLogin(true)}
                className="text-blue-500 hover:underline"
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
