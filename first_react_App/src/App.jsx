
import Course from "./components/Course.jsx";
import Student from "./components/Student.jsx";
import Wellcome from "./components/Wellcome.jsx";
import Training from "./components/Training.jsx";
import StudentDetails from "./components/StudentDetails.jsx";
import CourseCard from "./components/CourseCard.jsx";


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

    </>
  );
}

export default App;
