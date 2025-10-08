"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name }),
    });
    if (res.ok) router.push("/login");
    else alert("Register failed");
  }

  return (
    <form onSubmit={handleRegister} className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <input className="border p-2 w-full mb-3" placeholder="Name"
        value={name} onChange={(e) => setName(e.target.value)} />
      <input className="border p-2 w-full mb-3" placeholder="Email"
        value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="border p-2 w-full mb-3" type="password"
        placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="bg-green-600 text-white px-4 py-2 rounded w-full">
        Register
      </button>
    </form>
  );
}
