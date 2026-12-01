import {useState}  from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", 
    password: "" })

  const [msg,setMsg]= useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form,
       [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      const res = await api.post("/auth/login", form);
      console.log(res,"data");

      //save token and user data in local storage
      localStorage.setItem("token", res.data.token);
      setMsg("Login successful");
      // redirect to dashboard
      // or home page 
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch(err){
      setMsg(err.response?.data?.message || "An error occurred");
    }
  }

  return(
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white p-8 runded shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Login To Your Account</h2>
        
        {msg && (
          <div className="mb-4 text-center text-sm text-red-600 font-medium ">
            {msg}
            </div>
        )}


        <form onSubmit={handleSubmit} className="space-y-4" >
          <input 
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required />
          <input 
          name="password" 
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required />
          <button 
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors duration-300"> 
          Login 
          </button>
        </form>
      </div>
    </div>
  )
}