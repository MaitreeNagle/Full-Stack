function StudentDetails(){
  let studentName ="Amit";
  let subject1 =80;
  let subject2 =75;
  let subject3 =90;
  return(
    <div>
        <hr />
      <h2>{studentName}</h2>
      <p>subject1 = {subject1}</p>
      <p>subject1 = {subject2}</p>
      <p>subject1 ={subject3}</p>
      <p>Total :{subject1+subject2+subject3}</p>
    </div>
  )
 
}
export default StudentDetails;