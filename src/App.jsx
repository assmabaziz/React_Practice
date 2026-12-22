import './components/cmptTest'
import './App.css'
import CmptTest from './components/cmptTest';


function App (){

  const test = "Test";
  const num = 15;
  const person = {
    personName : "assma",
    personAge : 30,
    personJob : "student"
  }




  return (
    <>
      <h1 className="title">Hello there, are you ok?</h1>
      <p>It's just a {test} </p>
      <p>{num * 3}</p>
      <h2>{person.personName.toUpperCase()}</h2>
      <h3>After {40 - person.personAge} you'll be 40 years old.</h3>
      <h4>your job is {person.personJob.toUpperCase()}</h4>
      <CmptTest />
    
    </>

  );
}

export default App;