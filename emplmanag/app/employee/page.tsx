"use client";

import { useSession, signOut } from "next-auth/react";

export default function EmployeePage() {
  const { data: session } = useSession();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-blue-100">
      <h1 className="text-3xl font-bold mb-4">
        Welcome, {session?.user?.name} 👋
      </h1>
      <button className="btn btn-error" onClick={() => signOut()}>
        Logout
      </button>
    </main>
  );
}
