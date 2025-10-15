import Navbar from "@/components/Navbar";
import StudentCard from "@/components/StudentCard";
import SubjectList from "@/components/SubjectList";
import AttendanceCard from "@/components/AttendanceCard";
import GradeCard from "@/components/GradeCard";
import Footer from "@/components/Footer";
import students from "@/pages/students"


export default function Dashboard() {
  return (
    <>
    
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-pink-500 to-red-600 text-white ">
      <Navbar />
      <main className="p-6 space-y-8 max-w-5xl mx-auto">
        <div className="flex flex-col gap-3 w-full">
          <button className="p-2  bg-indigo-600 float-right w-[200px] rounded-md self-end  text-white">
          <a href="students" >+ Add Student</a>
          </button>

        <StudentCard
          name="Aman Deep"
          rollNo="STU-1023"
          className="10-B"
          attendance="92%"
        />
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <AttendanceCard />
          <GradeCard />
        </div>
        <SubjectList />
      </main>
    </div>
    <Footer/>
    </>
  );
}
