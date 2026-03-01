import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Column, Input, Modal } from "../ui";
import type { AppDispatch, RootState } from "../../app/store";
import { toggleCreateProduct, setSelectedProduct } from "../../slices/appSlice";
import { addCreatedProduct, updateProduct } from "../../slices/productSlice";
import { showSuccess } from "../../utils/toastService";

const CreateProduct: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { selectedProduct } = useSelector((state: RootState) => state.app);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (selectedProduct) {
      setTitle(selectedProduct.title);
      setDescription(selectedProduct.description);
      setCategory(selectedProduct.category);
      setPrice(String(selectedProduct.price));
      setImage(selectedProduct.image);
    }
  }, [selectedProduct]);

  const handleSubmit = () => {
    if (!title || !description || !category || !price || !image) return;

    if (selectedProduct) {
      dispatch(
        updateProduct({
          ...selectedProduct,
          title,
          description,
          category,
          price: parseFloat(price),
          image,
        }),
      );

      showSuccess("Product updated successfully");
    } else {
      dispatch(
        addCreatedProduct({
          // eslint-disable-next-line react-hooks/purity
          id: Date.now(),
          title,
          description,
          category,
          price: parseFloat(price),
          image,
        }),
      );

      showSuccess("Product added successfully");
    }

    handleClose();
  };

  const handleClose = () => {
    setTitle("");
    setDescription("");
    setCategory("");
    setPrice("");
    setImage("");

    dispatch(setSelectedProduct(null));
    dispatch(toggleCreateProduct());
  };

  return (
    <Modal
      title={selectedProduct ? "Edit Product" : "Add New Product"}
      showAccept
      showDecline
      acceptText={selectedProduct ? "Update" : "Create"}
      declineText="Cancel"
      onDecline={handleClose}
      onAccept={handleSubmit}
      closeOnBackdropClick
      acceptDisabled={!title || !description || !category || !price || !image}
    >
      <Column className="space-y-4">
        <Input
          required
          label="Product Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Input
          required
          label="Product Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Input
          required
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <Input
          required
          label="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <Input
          required
          label="Product Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </Column>
    </Modal>
  );
};

export default CreateProduct;
