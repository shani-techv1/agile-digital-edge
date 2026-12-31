import { Bot, Code2, Handshake, Layers, MessagesSquare, PenTool, RefreshCw, ShoppingCart, Smartphone, TrendingUp } from "lucide-react";

const icons = {
  "Agency partnerships": Handshake,
  "Web development": Code2,
  Ecommerce: ShoppingCart,
  "Mobile apps": Smartphone,
  "Migration and support": RefreshCw,
  "AI and automation": Bot,
  "Digital marketing": TrendingUp,
  "Social media": MessagesSquare,
  "Design and content": PenTool,
};

export const categoryIcon = (title) => icons[title] || Layers;
