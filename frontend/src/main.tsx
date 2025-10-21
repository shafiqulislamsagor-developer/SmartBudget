import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from "./App";
import { BudgetProvider } from "./context/BudgetContext";
import "./index.css";
import AddTransaction from "./pages/AddTransaction";
import AuthPage from "./pages/Auth";
import Goals from "./pages/Goals";
import Home from "./pages/Home";
import Summary from "./pages/Summary";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/add",
        element: <AddTransaction />,
      },
      {
        path: "/summary",
        element: <Summary />,
      },
      {
        path: "/goals",
        element: <Goals />,
      },
    ],
  },
  {
    path: "/auth/:mode",
    element: (
      <AuthPage
        mode={
          window.location.pathname.includes("register") ? "register" : "login"
        }
      />
    ),
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BudgetProvider>
      <RouterProvider router={router} />,
    </BudgetProvider>
  </React.StrictMode>
);
