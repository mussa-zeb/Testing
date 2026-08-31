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
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white text-slate-900 shadow-sm">
      {/* HEADER */}
      <div className="flex h-20 items-center border-b border-slate-200 px-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            E-Commerce
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Admin Panel
          </p>
        </div>
      </div>

      {/* MENU ITEMS */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {menu.map((section) => (
          <div key={section.title} className="mb-6">
            <p className="mb-2 px-3 text-[11px] font-bold tracking-wider text-slate-400">
              {section.title}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const active = location.pathname === item.path;

                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`flex w-full items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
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
      <div className="border-t border-slate-200 bg-white p-4">
        <button
          onClick={() => navigate("/")}
          className="flex w-full items-center rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-red-50 hover:text-red-600"
        >
          <span>Admin</span>
        </button>

        <div className="mt-3 border-t border-slate-200 pt-3 text-center">
          <p className="text-[11px] font-medium text-slate-400">
            © 2026 E-Commerce
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;