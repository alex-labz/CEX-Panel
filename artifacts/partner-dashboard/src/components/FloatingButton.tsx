import { MessageCircle } from "lucide-react";

export default function FloatingButton() {
  return (
    <button
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        width: 50,
        height: 50,
        borderRadius: "50%",
        backgroundColor: "#2dc84d",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 12px rgba(45, 200, 77, 0.4)",
        zIndex: 999,
      }}
    >
      <MessageCircle size={22} color="#fff" fill="#fff" />
    </button>
  );
}
