import React from "react";
import { Button, Typography, CardWrapper, Chip, Icon, Row } from "../ui";
import type { Product } from "../../types/productTypes";
import { formatName } from "../../utils/formatName";
import type { RootState } from "../../app/store";
import { useSelector } from "react-redux";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onClick?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onClick,
  onEdit,
  onDelete,
}) => {
  const { cardLayout } = useSelector((state: RootState) => state.app);

  if (cardLayout) {
    return (
      <CardWrapper className="p-4 flex flex-col h-62">
        <div className="grid grid-cols-3 gap-4 h-full">
          <div className="flex items-center justify-center" onClick={onClick}>
            <img
              src={product.image}
              alt={product.title}
              className="w-32 h-32 object-contain hover:cursor-pointer"
            />
          </div>

          <div className="flex flex-col justify-center gap-2">
            <Chip
              label={formatName(product.category)}
              className="p-0.5 max-w-36"
              variant="soft"
            />
            <Typography
              variant="lg"
              weight="semibold"
              className="hover:cursor-pointer hover:underline underline-offset-2"
            >
              <span onClick={onClick}>{product.title}</span>
            </Typography>
            <Typography variant="lg" weight="semibold">
              ₹ {product.price}
            </Typography>
            {product?.rating?.rate && (
              <Typography>
                Rating: {product?.rating?.rate} ⭐
                <span className="text-string font-semibold">
                  ({product?.rating?.count})
                </span>
              </Typography>
            )}
          </div>

          <div className="flex flex-col justify-between">
            <Row className="justify-end gap-2">
              <Icon
                name="Edit03Icon"
                className="text-string/70 hover:text-string"
                onClick={onEdit}
              />
              <Icon
                name="Delete02Icon"
                className="text-alert/70 hover:text-alert"
                onClick={onDelete}
              />
            </Row>
            <Typography variant="lg" className="line-clamp-5 mb-4">
              {product.description}
            </Typography>
            <Button
              fullWidth
              startIcon="ShoppingCart02Icon"
              iconSize={22}
              onClick={() => onAddToCart?.(product)}
            >
              Add To Cart
            </Button>
          </div>
        </div>
      </CardWrapper>
    );
  }

  return (
    <CardWrapper className="p-4 flex flex-col h-full">
      <Row className="justify-end gap-2">
        <Icon
          name="Edit03Icon"
          className="text-string/70 hover:text-string"
          onClick={onEdit}
        />
        <Icon
          name="Delete02Icon"
          className="text-alert/70 hover:text-alert"
          onClick={onDelete}
        />
      </Row>
      <img
        src={product.image}
        alt={product.title}
        className="w-32 h-32 object-contain mx-auto mt-4 mb-8"
        onClick={onClick}
      />
      <Chip
        label={formatName(product.category)}
        className="mb-3 p-0.5 max-w-36"
        variant="soft"
      />
      <Typography
        variant="lg"
        weight="semibold"
        className="mb-2 line-clamp-1 hover:cursor-pointer hover:underline underline-offset-2"
      >
        <span onClick={onClick}>{product.title}</span>
      </Typography>
      <Typography variant="lg" className="mb-2 line-clamp-2">
        {product.description}
      </Typography>
      <div className="mt-auto flex flex-col gap-1 mb-2">
        <Typography variant="lg" weight="semibold">
          ₹ {product.price}
        </Typography>
        {product?.rating?.rate && (
          <Typography>
            Rating: {product?.rating?.rate} ⭐
            <span className="text-string font-semibold">
              ({product?.rating?.count})
            </span>
          </Typography>
        )}
      </div>
      <Button
        fullWidth
        startIcon="ShoppingCart02Icon"
        iconSize={22}
        onClick={() => onAddToCart?.(product)}
      >
        Add To Cart
      </Button>
    </CardWrapper>
  );
};

export default ProductCard;
