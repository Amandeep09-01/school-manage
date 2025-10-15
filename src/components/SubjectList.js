const subjects = [
  { name: "Mathematics", teacher: "Mr. Sharma" },
  { name: "Science", teacher: "Ms. Gupta" },
  { name: "English", teacher: "Mr. Roy" },
  { name: "Computer", teacher: "Mrs. Mehta" },
];

export default function SubjectList() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-4">Subjects</h3>
      <ul className="space-y-2">
        {subjects.map((s, i) => (
          <li key={i} className="flex justify-between border-b pb-2">
            <span>{s.name}</span>
            <span className="text-gray-500 text-sm">{s.teacher}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
