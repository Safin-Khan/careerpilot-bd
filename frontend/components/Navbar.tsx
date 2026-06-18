import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-6 border-b border-gray-800">
      <h1 className="text-2xl font-bold">
        CareerPilot BD
      </h1>

      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </div>
    </nav>
  );
}