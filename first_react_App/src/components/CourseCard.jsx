
import image from "../assets/image.png"
function CourseCard()
{
    let courseImage = "image.png"
    let isEnrollmentClosed ="False";
    let availableSeats =15;
  
    return(
        
        <div> 
              <hr />
               <img src={image} alt="course" />
      
        <br />
        <button disabled={isEnrollmentClosed}> Enroll Now </button>
      <p>
        Result: {availableSeats>0 ? "Seats Availabl" :"Enrollment Full"}
      </p>
        </div>
    )
      
}
export default CourseCard;