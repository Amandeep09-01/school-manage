export default function StudentCard({ name, rollNo, className, attendance }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md flex justify-between items-center">
      <div>
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-gray-600">Roll No: {rollNo}</p>
        <p className="text-gray-600">Class: {className}</p>
      </div>
      <div className="text-right">
        <p className="text-sm text-gray-500">Attendance</p>
        <p className="text-2xl font-bold text-green-600">{attendance}</p>
      </div>
    </div>
  );
}
