import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../AuthProvider/AuthProvider';

const Register = () => {

  const {createUser, setUser} = use(AuthContext)

  const handleSubmit = (e)=>{
    e.preventDefault()
    const form = e.target

    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password)

    createUser(email, password)
    .then(result => {
      // console.log(result.user)
      setUser(result.user)
    })
    .catch((error)=> {
      console.log(error.message)
    })
  }
    return (
        <div className='flex justify-center items-center min-h-screen'>
       <form onSubmit={handleSubmit} className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className='font-semibold text-center mt-8'>Register your account</h2>
      <div className="card-body">
        <fieldset className="fieldset">
            {/* name  */}
          <label className="label font-semibold text-primary">Your Name</label>
          <input type="text" name='name' className="input" placeholder="Enter your name" required  />

          {/* photo url  */}
          <label className="label font-semibold text-primary">Photo URL</label>
          <input type="text" name='photo' className="input" placeholder="Enter your photo url" required />

          {/* email */}
          <label className="label font-semibold text-primary">Email</label>
          <input type="email" name='email' className="input" placeholder="Enter your email address" required />

          {/* password */}
          <label className="label font-semibold text-primary">Password</label>
          <input type="password" name='password' className="input" placeholder="Enter your password" required />

        <div className='flex gap-2 mt-2'>
         <input type="checkbox" name="checkbox" id="" required />
         <p>Accept <Link className='font-semibold link-hover'>Term & Conditions</Link></p>
        </div>

          <button type='submit' className="btn btn-neutral mt-4">Register</button>
          <p className='mt-4 font-semibold text-center'>Already Have An Account ? <Link to="/auth/login" className='text-secondary'>Login</Link></p>
        </fieldset>
      </div>
    </form>
        </div>
    );
};

export default Register;