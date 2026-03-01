import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addCreatedProduct,
  deleteProduct,
} from "../slices/productSlice";
import type { AppDispatch, RootState } from "../app/store";
import ProductCard from "../components/card/ProductCard";
import ProductCardShimmer from "../components/card/ProductCardShimmer";
import CreateProduct from "../components/modal/createProduct";
import {
  toggleCardLayout,
  toggleCreateProduct,
  setSelectedProduct,
} from "../slices/appSlice";
import { useNavigate } from "react-router-dom";
import { showSuccess } from "../utils/toastService";
import {
  Button,
  CardWrapper,
  Checkbox,
  Column,
  Icon,
  Input,
  Row,
  Typography,
} from "../components/ui";
import type { Product } from "../types/productTypes";

const Home: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { product: createdProduct } = useSelector(
    (state: RootState) => state.createProduct,
  );
  const { items, loading, error } = useSelector(
    (state: RootState) => state.products,
  );
  const { cardLayout, createProduct } = useSelector(
    (state: RootState) => state.app,
  );

  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);

  const searchQuery = useSelector((state: RootState) =>
    state.app.searchQuery.toLowerCase(),
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    if (createdProduct) {
      dispatch(addCreatedProduct(createdProduct));
    }
  }, [createdProduct, dispatch]);

  const goToProduct = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  const categories = Array.from(new Set(items.map((item) => item.category)));

  const filteredItems = items.filter((product) => {
    const categoryMatch =
      categoryFilter.length === 0 || categoryFilter.includes(product.category);
    const minPriceMatch = minPrice === "" || product.price >= minPrice;
    const maxPriceMatch = maxPrice === "" || product.price <= maxPrice;
    const searchMatch =
      searchQuery === "" ||
      product.title.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery);
    return categoryMatch && minPriceMatch && maxPriceMatch && searchMatch;
  });

  if (loading) {
    return (
      <>
        <div className="flex gap-3">
          <div className="bg-silver rounded-lg min-w-xs max-h-90 mt-16" />
          <div className="w-full mt-6">
            <div className="h-56 animate-pulse bg-silver mb-6 rounded-lg" />
            <div className="flex mb-3 justify-between">
              <div className="h-10 w-40 rounded bg-silver" />
              <div className="h-10 w-20 rounded-full bg-silver" />
            </div>
            <div
              className={`grid gap-6 ${!cardLayout ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
            >
              {Array.from({ length: 15 }).map((_, index) => (
                <ProductCardShimmer key={index} />
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  if (error) return <p>Error: {error}</p>;

  return (
    <>
      {createProduct && <CreateProduct />}

      <Row className="justify-start gap-4 items-start">
        <div className="pt-8 min-w-xs">
          <Typography
            color="text-primary"
            variant="lg"
            weight="semibold"
            className="flex justify-center items-center gap-2"
          >
            Filters <Icon name="FilterIcon" strokeWidth={2} />
          </Typography>

          <CardWrapper className="mt-4 p-4">
            <div className="mb-4">
              <Row>
                <Typography variant="base" weight="semibold">
                  Category
                </Typography>
                {(categoryFilter.length > 0 ||
                  minPrice !== "" ||
                  maxPrice !== "") && (
                  <Button
                    onClick={() => {
                      setCategoryFilter([]);
                      setMinPrice("");
                      setMaxPrice("");
                    }}
                    variant="text"
                    className="hover:underline underline-offset-3 px-0"
                  >
                    Reset Filters
                  </Button>
                )}
              </Row>
              <div className="flex flex-col mt-2 gap-2">
                {categories.map((cat) => (
                  <Checkbox
                    key={cat}
                    id={cat}
                    label={cat}
                    checked={categoryFilter.includes(cat)}
                    onChange={() => {
                      if (categoryFilter.includes(cat)) {
                        setCategoryFilter(
                          categoryFilter.filter((c) => c !== cat),
                        );
                      } else {
                        setCategoryFilter([...categoryFilter, cat]);
                      }
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="mb-4">
              <Typography variant="base" weight="semibold">
                Price Range
              </Typography>
              <div className="space-y-3 mt-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) =>
                    setMinPrice(e.target.value ? Number(e.target.value) : "")
                  }
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) =>
                    setMaxPrice(e.target.value ? Number(e.target.value) : "")
                  }
                />
              </div>
            </div>
          </CardWrapper>
        </div>

        {/* Products Section */}
        <div className="flex-1">
          <CardWrapper
            noBorder
            className="bg-linear-to-r from-involved to-foreground h-56 px-30 my-6 max-w-7xl mx-auto relative"
          >
            <img
              src="./best-deal.png"
              alt="best deal"
              className="absolute left-2 object-contain h-44 top-5"
            />
            <Column className="absolute right-6 top-6">
              <Typography color="text-white" variant="4xl" weight="semibold">
                Enjoy Up to 70% OFF.
              </Typography>
              <Typography color="text-white" variant="2xl">
                Don’t miss your chance to grab unbeatable
                <br /> deals on your favorite styles
                <br /> before they’re gone.
              </Typography>
            </Column>
          </CardWrapper>

          <Row className="mb-6">
            <Button
              startIcon="Add01Icon"
              onClick={() => dispatch(toggleCreateProduct())}
            >
              Add Products
            </Button>

            <Row className="bg-surface shadow-sm rounded-full justify-start max-w-max ml-4">
              <div
                onClick={() => dispatch(toggleCardLayout())}
                className={`rounded-full p-2.5 cursor-pointer ${!cardLayout ? "bg-foreground text-background" : "hover:bg-ringlet"}`}
              >
                <Icon size={22} name="DashboardSquare01Icon" />
              </div>
              <div
                onClick={() => dispatch(toggleCardLayout())}
                className={`rounded-full p-2.5 cursor-pointer ${cardLayout ? "bg-foreground text-background" : "hover:bg-ringlet"}`}
              >
                <Icon size={22} name="RightToLeftListBulletIcon" />
              </div>
            </Row>
          </Row>

          <div
            className={`grid gap-6 ${!cardLayout ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
          >
            {filteredItems.map((product: Product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => goToProduct(product.id)}
                onAddToCart={(p) => console.log("Add to cart", p)}
                onDelete={() => {
                  dispatch(deleteProduct(product.id));
                  showSuccess("Product deleted successfully 🗑");
                }}
                onEdit={() => {
                  dispatch(setSelectedProduct(product));
                  dispatch(toggleCreateProduct());
                }}
              />
            ))}
          </div>
        </div>
      </Row>
    </>
  );
};

export default Home;
