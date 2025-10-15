"use client";
import { useState } from "react";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: "", address: "", fathername: "", mothername: "", classname: "" });

  // handle input
  const handleChange = (e) => {
    console.log(e.target.value);
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // add new student
  const handleAdd = (e) => { 
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.fathername || !formData.mothername || !formData.classname) return;
    const newStudent = {
      id: Date.now(),
      name: formData.name,
      address: formData.address,
      fathername: formData.fathername,
      mothername: formData.mothername,
      classname: formData.classname
    };
    setStudents([...students, newStudent]);
    setFormData({ name: "", address: "", fathername: "", mothername: "", classname: "" });
  };
  

  // delete student
  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">
          🎓 Student Name Add
        </h1>

        {/* Add Student Form */}
        <form
          onSubmit={handleAdd}
          className=" mb-6"
        >
          <div className="flex flex-wrap md:col-3 gap-3">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Student Name"
            className="flex-1 p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900"
          />
          <input
            type="text"
            name="fathername"
            value={formData.fathername}
            onChange={handleChange}
            placeholder="Father Name"
            className="flex-1 p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900"
          />
          <input
            type="text"
            name="mothername"
            value={formData.mothername}
            onChange={handleChange}
            placeholder="Mother Name"
            className="flex-1 p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900"
          />
          <input
            type="Number"
            name="classname"
            value={formData.classname}
            onChange={handleChange}
            placeholder="Class"
            className="flex-1 p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900"
          />
           <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Address"
            className="flex-1 p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900"
          />
          </div>
          <div className="mt-5 w-full ">
           <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg float-right"
          >
            Add
          </button>
          
       
          </div>
          
        </form>

        {/* Students List */}
        {students.length === 0 ? (
          <p className="text-gray-500 text-sm italic">No students added yet.</p>
        ) : (
          <ul className="space-y-3">
            {students.map((s) => (
              <li
                key={s.id}
                className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg"
              >
                <div>
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{s.address}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{s.fathername}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{s.mothername}</p>
                  <p className="text-sm text-gray-50 dark:text-gray-400">{s.classname}</p>
                </div>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="text-red-500 hover:text-red-700 font-medium"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
