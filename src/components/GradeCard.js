export default function GradeCard() {
  const grades = [
    { subject: "Math", grade: "A" },
    { subject: "Science", grade: "B+" },
    { subject: "English", grade: "A-" },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-4">Grades</h3>
      <ul className="space-y-2">
        {grades.map((g, i) => (
          <li key={i} className="flex justify-between border-b pb-2">
            <span>{g.subject}</span>
            <span className="text-indigo-600 font-bold">{g.grade}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
