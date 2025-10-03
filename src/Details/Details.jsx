import React from 'react'
import{useParams, useNavigate, useLocation} from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './Details.css';

function Details () {
    const location= useLocation();
    const navigate = useNavigate();

    const user =location.state?.user;

  return (
   <div className='cont'>
    <h2 className='mb-4'>Card Id</h2> 
    <form className='form-control'>
        <p className='mb-3'><strong>Name:</strong>{user.name}</p>
        <p className='mb-3'><strong>Email:</strong>{user.email}</p>
        {user.address &&(
        <p className='mb-3'><strong>Adress:</strong>{user.address.street}, {user.address.city}</p>
        )}
       <p className='mb-3'><strong>Phone:</strong> {user.phone}</p>
       <p className='mb-3'><strong>Website:</strong>{user.website}</p>
       
    </form>
    
    <button className='btn btn-primary' onClick={()=> navigate("/")}>Back</button>
   </div>
  )
}

export default Details