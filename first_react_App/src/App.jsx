
import Course from "./components/Course.jsx";
import Student from "./components/Student.jsx";
import Wellcome from "./components/Wellcome.jsx";
import Training from "./components/Training.jsx";
import StudentDetails from "./components/StudentDetails.jsx";
import CourseCard from "./components/CourseCard.jsx";



import Header from "./StudentDashbord/Header.jsx";
import StudentProfile from "./StudentDashbord/studentProfile.jsx";
import CourseInfo from "./StudentDashbord/CourseInfo.jsx";



function App() {
  return (
    <>
      <h1>My first website</h1>

      <Student />
      <Wellcome />

      <hr />
      <br />
      <Course/>
      <Training/>
      <hr />
      <StudentDetails/>
      <CourseCard/>


     
     
      
        <Header/>
           <StudentProfile/>
            <CourseInfo/>

    </>
  );
}

export default App;

