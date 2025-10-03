import React, {useState} from 'react';
import './CheckList.css';
import {useFormContext} from 'react-hook-form';
import {Link} from 'react-router-dom';

function CheckList({fields, remove}) {
 const {register} = useFormContext();
 const [search, setSearch]= useState("");
    
  
  const filteredUsers = fields.filter((user) => {
    if(search === '') return true;
    return (
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    
    <div className='container'>
       <form className='mb-3'>
      <h2 className='mb-3'>List Users</h2>
     
      <input type='text' className="form-control" placeholder='Search...'
       onChange={(e)=> setSearch(e.target.value)} />
       <br/>
     
      <div className='table-responsive'>
      <table className='table table-striped table-cover table-bordered mb-0'>
        <thead className='table-dark'>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user, index) =>(
              <tr key={user.id}>
                <td>
                  <Link to={`/user/${user.id}`}
                  state={{user}}>
                    {user.name}
                  </Link>
                  </td>
                <td><input {...register(`user.${index}.email`)} defaultValue={user.email} type="text" /></td>
                <td><input {...register(`user.${index}.company.name`)} defaultValue={user.company?.name || ''} type="text" /></td>

                <td><button type="button" className='btn btn-danger btn-sm' onClick={() => remove(index)}>Delete</button></td>
              </tr>
          ))
          ) : (
            <tr>
              <td colSpan="4" className='text-center'>
                Not found
              </td>
            </tr>
          
          )}
        </tbody>
      </table>
      </div>
       </form>
    </div>
  );
}

export default CheckList
