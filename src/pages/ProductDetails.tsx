import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduct } from "../slices/productsByIdSlice";
import type { AppDispatch, RootState } from "../app/store";
import { Button, CardWrapper, Column, Row, Typography } from "../components/ui";

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();

  const { product, loading, error } = useSelector((state: RootState) => {
    const productId = id ? Number(id) : undefined;
    return {
      product:
        productId !== undefined
          ? state.productById.product[productId]
          : undefined,
      loading: state.productById.loading,
      error: state.productById.error,
    };
  });

  useEffect(() => {
    if (id && !product) {
      dispatch(fetchProduct(Number(id)));
    }
  }, [id, product, dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <Row className="items-start gap-4">
      <Row className="items-start gap-4">
        <CardWrapper>
          <img
            src={product.image}
            alt={product.description}
            className="w-32 h-28"
          />
        </CardWrapper>
        <CardWrapper className="w-132 flex justify-center p-7">
          <img
            src={product.image}
            alt={product.description}
            className="w-132 h-132"
          />
        </CardWrapper>
      </Row>
      <Column className="space-y-4">
        <Typography weight="medium" color="text-string">
          Productcode: <span className="text-primary">#{product.id}</span>
        </Typography>
        <Typography weight="semibold" variant="lg">
          {product.title}
        </Typography>
        <Typography color="text-string">{product.description}</Typography>
        <Typography>
          Rating: {product?.rating?.rate} ⭐
          <span className="text-string font-semibold">
            ({product?.rating?.count})
          </span>
        </Typography>
        <Typography variant="lg" weight="semibold">
          ₹ {product.price}
        </Typography>
        <Button
          fullWidth
          startIcon="ShoppingCart02Icon"
          iconSize={22}
          // onClick={() => onAddToCart?.(product)}
        >
          Add To Cart
        </Button>
      </Column>
    </Row>
  );
};

export default ProductDetails;
