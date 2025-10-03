import { useEffect } from 'react'
import User from './User/User';
import CheckList from './Checklist/CheckList';
import Details from './Details/Details';
import { useForm, useFieldArray, FormProvider } from "react-hook-form";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css'

function App() {
 const methods = useForm({defaultValues:{user:[]}});
 const {control, setValue} = methods

 const {fields, prepend, remove} = useFieldArray({
  name: "user",
  control,
 })
        useEffect(() => {
          fetch('https://jsonplaceholder.typicode.com/users')
          .then((res)=>res.json())
          .then((data)=> setValue('user', data));
},[setValue]);

  

  return (
    <FormProvider {...methods}>
      <Router>
        <Routes>
          <Route
          path="/"
          element={

          <div className='container'>
        <User prepend = {prepend}/>
        <CheckList fields={fields} remove={remove}/>

      </div> 
      }
      />
      <Route path="/user/:id" element={<Details fields={fields}/>}/>
        </Routes>
      </Router>
      
      </FormProvider>
  )
}

export default App
