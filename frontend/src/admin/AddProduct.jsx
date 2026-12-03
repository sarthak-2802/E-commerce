import {useState} from "react";
import api from "../api/axiosInstance";

import {useNavigate} from "react-router";

export default function AddProduct(){
    const[form,setForm] = useState({
        title:"",
        description:"",
        price:"",
        category:"",
        image:"",
        stock:"",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
            await api.post("/products/add", form);
            alert("Product added successfully");
            navigate("/admin/products");
        } catch(err){
            console.error("error adding product", err);
        }
    }
    return (
        <div className="max-w-lg mx-auto mt-10" bg-white shadow-md rounded >
            <h2 className="text-2xl font-bold mb-5">Add Product</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
                
                {
                    Object.keys(form).map((key) => (
                        <input 
                        key={key}
                        name={key}
                        value={form[key]}
                        onChange={handleChange}
                        placeholder={key}
                        className="w-full p-2 border border-gray-300 rounded"
                    /> 
                    ))
                }
                <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                    Add Product</button>
                </form>
        </div>
            
    )
}
 