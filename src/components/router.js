import { lazy } from "react";

export const Homepage = lazy(() => import("../Pages/Homepage.jsx"));
export const Layout = lazy(() => import("../Pages/Layout.jsx"))
export const Blog = lazy(() => import("../Pages/BLOG.jsx"))
export const Contact = lazy(() => import("../Pages/Contact.jsx")) 
export const Apartments = lazy(() => import("../Pages/Apartments.jsx"))

