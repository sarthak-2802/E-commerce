
import { useState, useEffect } from 'react';
import api from "../api/axios";
import { useNavigate, useParams } from "react-router";

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "",
        image: "",
        price: 0,
        stock: 0
    });

    const allowedFields = [
        "title", "description", "category",
        "image", "price", "stock"
    ];

    const loadProduct = async () => {
        try {
            const res = await api.get("/products");
            const product = res.data.products.find(p => p._id === id);

            if (product) {
                setForm(product);
            }
        } catch (error) {
            console.error("Error loading product:", error);
        }
    };

    useEffect(() => {
        loadProduct();
    }, [id]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.put(`/products/update/${id}`, {
                ...form,
                price: Number(form.price),
                stock: Number(form.stock)
            });

            alert("Product updated successfully");
            navigate("/admin/products");
        } catch (error) {
            console.error("Error updating product:", error);
        }
    };

    return (
        <div className="max-w-4xl mx-auto mt-10 bg-white p-5 rounded shadow">
            <h2 className="text-2xl font-bold mb-5">Edit Product</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {allowedFields.map((key) => (
                    <input
                        key={key}
                        type={key === "price" || key === "stock" ? "number" : "text"}
                        name={key}
                        value={form[key] ?? ""}
                        onChange={handleChange}
                        placeholder={key}
                        className="w-full p-2 border border-gray-300 rounded"
                    />
                ))}

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                    Update Product
                </button>
            </form>
        </div>
    );
}
