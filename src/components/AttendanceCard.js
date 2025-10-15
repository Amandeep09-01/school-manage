export default function AttendanceCard() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-2">Attendance Summary</h3>
      <p className="text-gray-700">
        You have attended <strong>46</strong> out of <strong>50</strong> days.
      </p>
      <p className="text-green-600 font-bold mt-2">92% Attendance</p>
    </div>
  );
}
