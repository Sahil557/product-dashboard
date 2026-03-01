import React from "react";
import { Link } from "react-router-dom";
import {
  Row,
  Column,
  Typography,
  Icon,
  Badge,
  SearchBar,
} from "../components/ui/index";
import { setSearchQuery } from "../slices/appSlice";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";

const Header: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { searchQuery } = useSelector((state: RootState) => state.app);

  return (
    <header className="flex justify-between rounded-b-2xl h-15 bg-foreground border border-edge border-t-0 p-3 mx-3">
      <Link to="/">
        <img
          src="/logo.png"
          alt="hero-icon"
          width={34}
          height={28}
          className="transition-transform hover:scale-110 cursor-pointer"
        />
      </Link>

      <SearchBar
        className="ms-60 lg:w-xl"
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
      />

      <Row className="gap-5">
        <Row className="gap-4">
          <Column className="items-center">
            <Badge dot offsetX={-2}>
              <Icon
                name="Notification01Icon"
                strokeWidth={2}
                className="text-string"
              />
            </Badge>
            <Typography variant="xs" weight="semibold" color="text-string">
              Notification
            </Typography>
          </Column>
          <Column className="items-center">
            <Badge badgeContent="2" offsetX={-2}>
              <Icon
                name="FavouriteIcon"
                strokeWidth={2}
                className="text-string"
              />
            </Badge>
            <Typography variant="xs" weight="semibold" color="text-string">
              Wishlist
            </Typography>
          </Column>
          <Column className="items-center ml-1">
            <Icon
              name="ShoppingCart02Icon"
              strokeWidth={2}
              className="text-string"
            />
            <Typography variant="xs" weight="semibold" color="text-string">
              Cart (3)
            </Typography>
          </Column>
          <Link to="/settings">
            <Column className="items-center ml-1">
              <Icon
                name="Settings01Icon"
                strokeWidth={2}
                className="text-white"
              />
              <Typography variant="xs" weight="semibold" color="text-white">
                Setting
              </Typography>
            </Column>
          </Link>
        </Row>

        <Row className="justify-start gap-2">
          <img
            src="/user.png"
            alt="profile"
            width={32}
            height={32}
            className="bg-[#556080] rounded-lg mb-1"
          />
          <Column>
            <Typography variant="xs" color="text-white" weight="semibold">
              Sahil Gupta
            </Typography>
            <Typography variant="xs" color="text-white" weight="medium">
              sahilgupta7065@gmail.com
            </Typography>
          </Column>
        </Row>
      </Row>
    </header>
  );
};

export default Header;
