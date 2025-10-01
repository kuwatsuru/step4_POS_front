"use client";
import React from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ open, onClose, children }: Props) {
  if (!open) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{ background: "#fff", width: "90%", maxWidth: 420, borderRadius: 12, padding: 16 }}>
        <div style={{ marginBottom: 12 }}>{children}</div>
        <button onClick={onClose} style={{ width: "100%", padding: 12, fontSize: 16 }}>OK</button>
      </div>
    </div>
  );
} 