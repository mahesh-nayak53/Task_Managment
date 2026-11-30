import { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const user = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });

      setMessage(`Registration successful! Welcome, ${user.name}.`);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg"
      >
        <h1 className="mb-2 text-center text-3xl font-bold">Create Account</h1>

        <p className="mb-6 text-center text-gray-500">
          Register to get started
        </p>

        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-green-500"
          required
        />

        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-green-500"
          required
        />

        <input
          type="password"
          placeholder="Create a password (minimum 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-green-500"
          minLength={6}
          required
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700"
        >
          Create Account
        </button>

        {message && <p className="mt-4 text-center text-sm">{message}</p>}

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-green-600 hover:underline"
          >
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
