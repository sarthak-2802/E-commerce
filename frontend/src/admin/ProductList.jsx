import {useEffect, useState} from "react";
import api from "../api/axiosInstance";
import {Link} from "react-router";

export default function ProductList(){
    const [products, setProducts] = useState([]);

    const loadProducts = async() => {
        try{

            const response = await api.get("/products");
            setProducts(response.data); 
        } catch(err){
            console.error("error loading products", err);
        }
    };
    const deleteProduct = async(id) => {
        try{
            await api.delete(`/products/${id}`); 
            setProducts(products.filter(product => product._id !== id));
        } catch(err){
            console.error("error deleting product", err);
        }
    useEffect(() => {
        loadProducts(); 
    }, []);
    return (
        <div className="max-w-4xl mx-auto mt-10">
            <div className="flex justify-between items-center mb-5">
                <h2 className="text-2xl font-bold">Product List</h2>
                <Link to="/admin/products/add" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                Add Product</Link>
            </div>
            <table className="w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        
                        <th className="border border-gray-200 px-4 py-2">Title</th> 
                        <th className="border border-gray-200 px-4 py-2">Price</th>
                        <th className="border border-gray-200 px-4 py-2">Stock</th>
                        <th className="border border-gray-200 px-4 py-2">Actions</th>
                        </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr key={product._id} className="text-center">
                            <td className="border border-gray-200 px-4 py-2">{product.title}</td>
                            <td className="border border-gray-200 px-4 py-2">{product.price}</td>
                            <td className="border border-gray-200 px-4 py-2">{product.stock}</td>
                            <td className ="border border-gray-200 px-4 py-2">
                                <Link to={`/admin/products/edit/${product._id}`} className="bg-yellow-500 text-white p-1 rounded hover:bg-yellow-600 mr-2">
                                    Edit</Link>

                                <button onClick={() => deleteProduct(product._id)} className="bg-red-500 text-white p-1 rounded hover:bg-red-600">
                                    Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}