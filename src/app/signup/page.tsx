"use client"; // Ensures this component is only rendered on the client-side

import { useState } from "react";
import { useRouter } from "next/navigation"; // Next.js router for client-side navigation
import Image from "next/image";
export default function SignInPage() {
  const [fristname, setFName] = useState("");
  const [LasetName, setLName] = useState("");
  const [PhaName, setPhaName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter(); // Safe to use client-side

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simulate sign-in with hardcoded credentials
    if (email === "admin@admin" && password === "Admin@2024") {
      setSuccess("Login successful!");
      setError("");

      // Redirect to dashboard or home page
      setTimeout(() => {
        router.push("/dashboard"); // Example redirect after successful login
      }, 1500);
    } else {
      setError("Invalid email or password. Please try again.");
      setSuccess("");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Image
                src="/Image/logo.png"
               
                width={40}
                height={40}
               alt="E-Pharma Logo" className="mb-6 w-32 h-32" />
      <h1 className="text-3xl text-green-600 font-bold mb-6">Welcome To<span>  E-Pharma</span></h1>
      <h2 className="text-2xl font-semibold mb-4">Create Your Account</h2>
      <form onSubmit={handleSubmit} className="w-full max-w-xs">
         <div className="mb-4">
          <input
            type="Firt Name"
            placeholder="Firt Name"
            value={fristname}
            onChange={(e) => setFName(e.target.value)}
            required
            className="border-green-600 p-2 rounded w-full"
          />
        </div>
         <div className="mb-4">
          <input
            type="Laset Name"
            placeholder="Laset Name"
            value={LasetName}
            onChange={(e) => setLName(e.target.value)}
            required
            className="border-green-600 p-2 rounded w-full"
          />
        </div>
        <div className="mb-4">
          <input
            type="Pharmacier Name"
            placeholder="Pharmacie Name"
            value={PhaName}
            onChange={(e) => setPhaName(e.target.value)}
            required
            className="border-green-600 p-2 rounded w-full"
          />
        </div>
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border-green-600 p-2 rounded w-full"
          />
        </div>

        <div className="mb-4">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border-green-600 p-2 rounded w-full"
          />
        </div>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-4">{success}</p>}
        <a href="/signin">
        <button type="submit" className="bg-green-500 text-white hover:bg-green-800 p-2 rounded w-full">
          Sign Up
        </button>
        </a>
      </form>

      <p className="mt-4">
        I have an account? <a href="/signin" className="text-green-500 hover:text-black">Sign in</a>
      </p>
    </div>
  );
}
