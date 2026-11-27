import {
  Home,
  User,
  LayoutGrid,
  Mail,
} from "lucide-react";

export const navigation = [
  { label: "Home", path: "/", icon: Home },
  { label: "About", path: "/about", icon: User },
  { label: "Projects", path: "/projects", icon: LayoutGrid },
  { label: "Contact", path: "/contact", icon: Mail },
];

export const footerNavigation = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];
