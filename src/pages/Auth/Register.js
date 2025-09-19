import React, { useState } from 'react'
import Layout from '../../components/Layout/Layout';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import {toast} from 'react-toastify';
import '../../../src/styles/Authstyles.css'


const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [answer,setAnswer]=useState("");
    const navigate=useNavigate();
    const handleSubmit=async(e)=>{
      e.preventDefault();
      try {
        const res = await axios.post('/api/v1/auth/register', {
          name,
          email,
          password,
          phone,
          address,
          answer,
        });
        if ( res.data.success) {
          toast.success("Register Successfully");
        } else {
          toast.error(res.data.message);
        }
      } catch (error) {
        console.log(error);
        toast.error("Something went wrong");
      }
    };
      console.log(name,email,password,phone,address);
    
    
  return (
    <Layout>
    <div className='form-container mt-3'>
    <h1>Register page</h1>
   <form onSubmit={handleSubmit}>
  <div className="mb-3">
    <label htmlFor="exampleInputName" className="form-label">Name</label>
    <input type="text " value={name}
              onChange={(e) => setName(e.target.value)}
 className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter your name" />
    </div>
    <div className="mb-3">
    <label htmlFor="exampleInputemail" className="form-label">Email</label>
    <input type="email"value={email}
              onChange={(e) => setEmail(e.target.value)}
 className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
    placeholder="Enter your email"/> 
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
    <input type="password" value={password}
              onChange={(e) => setPassword(e.target.value)}  className="form-control" id="exampleInputPassword1" />
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputPhone" className="form-label">Phone</label>
    <input type="text"  value={phone}
              onChange={(e) => setPhone(e.target.value)}className="form-control" id="exampleInputPhone" />
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputAddress" className="form-label">Address</label>
    <input type="text-area" value={address}
              onChange={(e) => setAddress(e.target.value)} className="form-control" id="exampleInputAddress" />
  </div>
  <div className="mb-3">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="form-control"
              id="exampleInputEmail1"
              placeholder="What is Your Favorite sports"
              required
            />
          </div>

  <button type="submit" className="btn btn-primary">Submit</button>
</form>

    </div>
    </Layout>
  )
}

export default Register