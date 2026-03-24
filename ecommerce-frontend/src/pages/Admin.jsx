
import { useEffect, useState } from "react";
import { getAllProducts, deleteProduct } from "../api/productApi";
import { toast } from "react-toastify";
import api from "../api/axiosConfig";
import { IMAGE_BASE_URL } from "../utils/constants";

function Admin() {

    const [products, setProducts] = useState([]);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [quantity, setQuantity] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [image, setImage] = useState(null);

    const [editingProductId, setEditingProductId] = useState(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {

            const res = await getAllProducts();

            if (res.data?.content) {
                setProducts(res.data.content);
            } else if (res.data?.data?.content) {
                setProducts(res.data.data.content);
            } else {
                setProducts(res.data);
            }

        } catch {
            toast.error("Failed to load products");
        }
    };

    const handleEdit = (product) => {

        setEditingProductId(product.id);

        setName(product.name);
        setPrice(product.price);
        setDescription(product.description);
        setQuantity(product.quantity);
        setCategoryId(product.categoryId);
    };

    const handleAddProduct = async (e) => {

        e.preventDefault();

        try {

            let imageUrl = editingProductId
                ? products.find(p => p.id === editingProductId)?.imageUrl
                : null;

            if (image) {

                const imageForm = new FormData();
                imageForm.append("file", image);

                const uploadRes = await api.post("/products/upload-image", imageForm, {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                });

                imageUrl = uploadRes.data.data;
            }

            const productData = {
                name: name,
                description: description,
                price: Number(price),
                quantity: Number(quantity),
                categoryId: Number(categoryId),
                imageUrl: imageUrl
            };

            if (editingProductId) {

                await api.put(`/products/${editingProductId}`, productData);
                toast.success("Product updated");

            } else {

                await api.post("/products", productData);
                toast.success("Product added");
            }

            setName("");
            setPrice("");
            setDescription("");
            setQuantity("");
            setCategoryId("");
            setImage(null);
            setEditingProductId(null);

            loadProducts();

        } catch (error) {

            console.log("FULL ERROR:", error.response?.data);
            toast.error("Operation failed");
        }
    };

    const handleDelete = async (id) => {

        try {

            await deleteProduct(id);

            toast.success("Product deleted");

            loadProducts();

        } catch {

            toast.error("Delete failed");
        }
    };

    return (

        <div className="container mt-4">

            <h2 className="mb-4">Admin Panel</h2>

            <form onSubmit={handleAddProduct} className="card p-3 mb-4 shadow">

                <div className="row g-3">

                    <div className="col-md-3">
                        <input
                            className="form-control"
                            placeholder="Product Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="col-md-2">
                        <input
                            className="form-control"
                            placeholder="Price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>

                    <div className="col-md-2">
                        <input
                            className="form-control"
                            placeholder="Quantity"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                        />
                    </div>

                    <div className="col-md-2">
                        <input
                            className="form-control"
                            placeholder="Category ID"
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                        />
                    </div>

                    <div className="col-md-3">
                        <input
                            type="file"
                            className="form-control"
                            onChange={(e) => setImage(e.target.files[0])}
                        />
                    </div>

                    <div className="col-12">
                        <textarea
                            className="form-control"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="col-12">
                        <button className="btn btn-primary">
                            {editingProductId ? "Update Product" : "Add Product"}
                        </button>
                    </div>

                </div>

            </form>

            <h4 className="mb-3">All Products</h4>

            <div className="row"> {products.map((product) => { const imageName = product.image || product.imageUrl || product.image_url; return (<div key={product.id} className="col-md-4 mb-4"> <div className="card shadow-sm h-100"> <img src={imageName ? `${IMAGE_BASE_URL}${imageName}` : "https://via.placeholder.com/300x200"} alt={product.name} style={{ height: "200px", objectFit: "cover" }} onError={(e) => { e.target.src = "https://via.placeholder.com/300x200"; }} /> <div className="card-body"> <h5 className="card-title">{product.name}</h5> <p className="card-text text-muted"> {product.description} </p> <p className="fw-bold text-danger"> ₹{product.price} </p> <div className="d-flex gap-2"> <button onClick={() => handleEdit(product)} className="btn btn-warning w-50" > Edit </button> <button onClick={() => handleDelete(product.id)} className="btn btn-danger w-50" > Delete </button> </div> </div> </div> </div>); })} </div> </div>);
} export default Admin;