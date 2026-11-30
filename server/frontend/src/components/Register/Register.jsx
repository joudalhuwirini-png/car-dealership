import React, {useState} from 'react';
export default function Register(){
 const [form,setForm]=useState({username:'',first_name:'',last_name:'',email:'',password:''});
 const [message,setMessage]=useState('');
 async function register(e){e.preventDefault();try{const res=await fetch('/djangoapp/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});const data=await res.json();setMessage(res.ok&&data.status!==401?'Registration response received': 'Registration failed');}catch(err){setMessage(err.message);}}
 return <form onSubmit={register}><h1>Sign-up</h1>{[['username','Username'],['first_name','First Name'],['last_name','Last Name'],['email','Email'],['password','Password']].map(([key,label])=><label key={key}>{label}<input required name={key} type={key==='password'?'password':key==='email'?'email':'text'} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/></label>)}<button type="submit">Register</button><p role="status">{message}</p></form>;
}