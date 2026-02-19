import { Children, useState } from "react"
import { FormFields, NumberOfSteps } from "./constant/Form"

const Input = ({props, handleChange, currentValue,}) => {
  const {heading,isRequired,text} = props
  return <div>
    <h2 style={{ color: "green" }}>{heading}{isRequired && "༌Required"}</h2>
    <input onChange={(e)=>handleChange(e.target.value,props.key)} placeholder={text} value={currentValue} required={isRequired} />
  </div>
}

const Select = ({props, handleSelect}) => {
  console.log("")
  const { options, heading, isRequired } = props;
  console.log("options",options)
  return <div>
    <h2>{heading}{isRequired && "༌Required"}</h2>
    <select onSelect={handleSelect}>
      {
        options?.length > 0 ?

          options.map((optionslist,index)=>
            <option key={index}>{optionslist}</option> 
          )
          :
          <option>Nothing to select</option>
      }
    </select>
  </div>
}



function App() {
  const [form, setForm] = useState(FormFields)
  const [userInput,setUserInput] = useState({
    fullName:"",
    email:"",
    role:"",
    tandc:false
  })
  const [step, setStep] = useState(1);
  const [error,setError] = useState("");
  const [isFormCompleted,setIsFormCompleted] =useState(false);

  const handleClick = (value)=>{
    if(step<NumberOfSteps){
      if(userInput?.fullName || userInput?.email && value ==="next"){
      setStep(2)
      setError("")
    } else setError("Kindly Enter FullName and Email");
    }else if(step==NumberOfSteps && value ==="back"){
      return setStep(1)
      
    }else if(userInput?.selectedValue || userInput?.agreed){
      setIsFormCompleted(true)
      }
    }
  const handleChange = (values,key)=>{
    console.log("values",values)
    setUserInput((prev)=>({...prev,[key]:values}))
  }

  const Selector = ({ type, props }) => {
    if (props?.step === step) {
      if (type === "input" || type === "email") {
        return <Input props={props} handleChange={handleChange} currentValue={userInput[props.key]}/>
      } else if (type === "select") {
        return <Select props={props} />
      }else <div><input type="checkbox"/>{"T&C"}</div>
    }
  }

  if(isFormCompleted){
    return <div>
      <h2>Full Name :{form.fullName}</h2>
      <h2>Email Address :{form.email}</h2>
      <h2>Role :{form.role}</h2>
      <h2>Terms & Condition :{form.tandc}</h2>
    </div>
  }
  return (
    <div>
      <h1>Form</h1>
      <h3>Step: {step} out of {NumberOfSteps}</h3>
      {
        form?.length > 0 &&
        form?.map((formValue, index) =>
          <Selector key={index} type={formValue?.type} props={formValue} />
        )
      }
      {
        error??<div>{error}</div>
      }
      {
        step < NumberOfSteps ?
          <button onClick={()=>handleClick("next")}>Next</button>
          :
          <div>
            <button onClick={()=>handleClick("back")}>Back</button>
            <button onClick={()=>handleClick("submit")}>Submit</button>
          </div>
      }
    </div>
  )
}

export default App