import { useState } from "react";
import { addProduct } from "../api/productApi";
import { toast } from "react-toastify";

function AddProduct() {

    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        quantity: "",
        categoryId: ""
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);

        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const formData = new FormData();

            formData.append("name", product.name);
            formData.append("description", product.description);
            formData.append("price", product.price);
            formData.append("quantity", product.quantity);
            formData.append("categoryId", product.categoryId);
            formData.append("image", image);

            await addProduct(formData);

            toast.success("Product added successfully");

            setProduct({
                name: "",
                description: "",
                price: "",
                quantity: "",
                categoryId: ""
            });

            setImage(null);
            setPreview(null);

        } catch (error) {
            toast.error("Failed to add product");
        }
    };

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-lg-5 col-md-6">

                    <div className="card shadow-lg border-0">

                        <div className="card-header bg-primary text-white text-center">
                            <h4 className="mb-0">Add Product</h4>
                        </div>

                        <div className="card-body">

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label">Product Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="name"
                                        value={product.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Description</label>
                                    <textarea
                                        className="form-control"
                                        name="description"
                                        value={product.description}
                                        onChange={handleChange}
                                        rows="3"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Price</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="price"
                                        value={product.price}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Quantity</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="quantity"
                                        value={product.quantity}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Category ID</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="categoryId"
                                        value={product.categoryId}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Product Image</label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        onChange={handleImageChange}
                                        required
                                    />
                                </div>

                                {preview && (
                                    <div className="text-center mb-3">
                                        <img
                                            src={preview}
                                            alt="preview"
                                            className="img-fluid rounded border"
                                            style={{ maxHeight: "150px" }}
                                        />
                                    </div>
                                )}

                                <button type="submit" className="btn btn-primary w-100 py-2">
                                    Add Product
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AddProduct;