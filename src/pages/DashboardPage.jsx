import { useAuth } from "../contexts/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md text-center">

        <img
          src={user?.avatar}
          className="w-24 h-24 rounded-full mx-auto mb-3"
        />

        <h2 className="text-xl font-bold">{user?.fullName}</h2>
        <p className="text-gray-500">{user?.email}</p>

        <button
          onClick={logout}
          className="mt-5 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>

      </div>

    </div>
  );
}