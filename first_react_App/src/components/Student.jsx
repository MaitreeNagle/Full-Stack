import userimage from "../assets/userimage.jpg"


function Student() {
  return (
    <div>
     
      <div>
      <h2>Student Details</h2>
      <p>Name: Rahul</p>
      <p>Course: Web Development</p>
      <p>Institute: RICR</p>
      <img src={userimage} alt="std" />
       <hr />
    </div>
     <div><h1>RICR Courses</h1>
     <h2>Web Development</h2>
      <p>Web development is the process of designing, developing and maintaining websites and web apps.[1] Web development encompasses several different fields, most commonly referring to the programming of websites. Front-end development is the act of developing the user interface and client-side code, while back-end development focuses on the infrastructure behind a website, mainly server-side code.</p>
      <br />
   
      <button  class="bg-pink-500">Explore Course</button>
         <hr />
   </div>
    </div>
  );
}

export default Student;
