import './User.css';
import {useFormContext} from "react-hook-form";


function User({prepend}) {

 const {register, handleSubmit} = useFormContext();

 
  const onSubmit =(data) =>{
  const addUser = {
    id: Date.now(),
    name: data.newName,
    email: data.newEmail,
    company: {name: data.newCompany},
  };



  prepend(addUser);
};
 

    return (
  <div className="container-fluid">

    <form onSubmit = {handleSubmit(onSubmit)} className="mx-auto">
      <h2 className="mb-4">Add User</h2>
      <div className="mb-3">

     <label htmlFor="name" className="form-label">Name</label>
      <input 
      {...register("newName")}
       type="text" className="form-control" placeholder="Name" required/>

      <label htmlFor="email" className="form-label">Email</label>
      <input
      {...register("newEmail")}
       type="email" className="form-control" placeholder="Email" required />

      <label htmlFor="company" className="form-label">Company</label>
      <input
      {...register("newCompany")}
       type="text" className="form-control" placeholder="Company"/>
       <br/>

      <button type="submit" className='btn btn-primary'>Add User</button>
  </div>
  </form>

  </div>
  );
}
export default User;


