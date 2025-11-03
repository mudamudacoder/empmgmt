export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-800 p-10">
      <div className="flex flex-col md:flex-row gap-10">

        {/* Employee Login */}
        <div className="card w-80 bg-blue-500 shadow-lg p-6 flex flex-col items-center text-white">
          <img
            src="/emp.jpg" // replace with your image path
            alt="Employee"
            className="w-24 h-24 mb-4 rounded-full border-4 border-white object-cover"
          />
          <h2 className="text-3xl font-bold mb-4 text-center">Employee Login</h2>
          <button className="btn btn-primary w-full">Login</button>
        </div>

        {/* Admin Login */}
        <div className="card w-80 bg-green-500 shadow-lg p-6 flex flex-col items-center text-white">
          <img
            src="/boss.png" // replace with your image path
            alt="Admin"
            className="w-24 h-24 mb-4 rounded-full border-4 border-white object-cover"
          />
          <h2 className="text-3xl font-bold mb-4 text-center">Admin Login</h2>
          <button className="btn btn-secondary w-full">Login</button>
        </div>

      </div>
    </main>
  );
}
