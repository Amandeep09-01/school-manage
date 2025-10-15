export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-3 px-6 flex justify-between items-center w-full">
      <h1 className="font-bold text-lg text-indigo-600">🏫 MySchool</h1>
      <button className="bg-indigo-600 text-white px-4 py-1.5 rounded-md hover:bg-indigo-700">
        Logout
      </button>
    </nav>
  );
}
