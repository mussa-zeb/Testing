import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    {
      title: "PRODUCTS",
      items: [
        {
          name: "Product Create",
          path: "/productsCreate",
        },
        {
          name: "All Products",
          path: "/allproducts",
        },
      ],
    },
    {
      title: "CATALOG",
      items: [
        {
          name: "Create Category",
          path: "/category",
        },
        {
          name: "All Category",
          path: "/allcategory",
        },
        {
          name: "Create Brand",
          path: "/brand",
        },
        {
          name: "All Brand",
          path: "/allbrand",
        },
      ],
    },
    {
      title: "USERS",
      items: [
        {
          name: "Create User",
          path: "/user",
        },
        {
          name: "All Users",
          path: "/alluser",
        },
      ],
    },
    {
      title: "CUSTOMERS",
      items: [
        {
          name: "Create Customer",
          path: "/customer",
        },
        {
          name: "All Customers",
          path: "/allcustomer",
        },
      ],
    },
  ];

  return (
    <aside>
      {/* HEADER */}
      <div>
        <div>
          <h1>E-Commerce</h1>
          <p>Admin Panel</p>
        </div>
      </div>

      {/* MENU ITEMS */}
      <div>
        {menu.map((section) => (
          <div key={section.title}>
            <p>{section.title}</p>
            <div>
              {section.items.map((item) => {
                const active = location.pathname === item.path;

                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                  >
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div>
        <button onClick={() => navigate("/")}>
          <span>Admin</span>
        </button>

        <div>
          <p>© 2026 E-Commerce</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;