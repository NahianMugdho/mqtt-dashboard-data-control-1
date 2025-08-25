import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="mb-4 text-center">
      <Link to="/" className="mx-2">
       From FLask only
      </Link>
      <Link to="/dashboard" className="mx-2">
        Socket
      </Link>
     
    </div>
  );
};

export default Navbar;
