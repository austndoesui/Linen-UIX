import { Sparkles } from "lucide-react";
import { Home } from "@phosphor-icons/react";
export const Bad = () => (
  <div className="bg-slate-900 text-[10px] outline-none transition-all" style={{ background: "linear-gradient(90deg,#6d28d9,#3b82f6)", color: "#fff", fontFamily: "Inter, sans-serif" }}>
    <motion.canvas animate={{ width: 400 }} /> ✨ Lorem ipsum
    <img src="/auth-field-still.webp" className="shader" />
  </div>
);
