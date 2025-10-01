"use client";
import { useState } from "react";
import { fetchProduct, createOrder, type Product, type OrderItem } from "../lib/api";
import Modal from "../components/Modal";

type PendingProduct = Product | null;

export default function Page() {
  const [code, setCode] = useState("");
  const [pending, setPending] = useState<PendingProduct>(null);
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [result, setResult] = useState<{ subtotal: number; tax: number; total: number } | null>(null);
  const [loading, setLoading] = useState(false);

  async function onLoadProduct() {
    setLoading(true);
    setNotFound(false);
    try {
      const p = await fetchProduct(code.trim());
      if (!p) {
        setPending(null);
        setNotFound(true);
      } else {
        setPending(p);
      }
    } catch {
      setPending(null);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }

  function onAdd() {
    if (!pending) return;
    setItems(prev => [...prev, { productCode: pending.code, quantity }]);
    setCode("");
    setPending(null);
    setNotFound(false);
    setQuantity(1);
  }

  async function onPurchase() {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const res = await createOrder(items);
      setResult(res);
      setModalOpen(true);
      setCode("");
      setPending(null);
      setNotFound(false);
      setQuantity(1);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 16, maxWidth: 560, margin: "0 auto" }}>
      <h2>Web画面POSアプリ</h2>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="商品コードを入力"
          inputMode="numeric"
          style={{ flex: 1, padding: 12, fontSize: 16 }}
        />
        <button onClick={onLoadProduct} disabled={!code.trim() || loading} style={{ padding: "12px 16px" }}>
          商品コード読み込み
        </button>
      </div>

      <div style={{ marginTop: 12, minHeight: 24 }}>
        {notFound ? (
          <span style={{ color: "crimson" }}>商品がマスタ未登録です</span>
        ) : pending ? (
          <span>{pending.name}</span>
        ) : null}
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <div style={{ minHeight: 24 }}>
          {pending ? `単価: ¥${pending.unit_price.toFixed(2)}` : ""}
        </div>
        {pending && (
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            style={{ width: 96, padding: 8 }}
          />
        )}
      </div>

      <div style={{ marginTop: 8 }}>
        <button onClick={onAdd} disabled={!pending} style={{ width: "100%", padding: 12 }}>
          購入リストへ追加
        </button>
      </div>

      <div style={{ marginTop: 16 }}>
        <h3>購入リスト</h3>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {items.map((it, idx) => (
            <li key={`${it.productCode}-${idx}`} style={{ padding: "8px 0", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between" }}>
              <span>コード: {it.productCode}</span>
              <span>数量: {it.quantity}</span>
            </li>
          ))}
        </ul>
        {items.length > 0 && (
          <button onClick={() => setItems([])} style={{ marginTop: 8 }}>クリア</button>
        )}
      </div>

      <div style={{ marginTop: 16 }}>
        <button onClick={onPurchase} disabled={items.length === 0 || loading} style={{ width: "100%", padding: 14, fontSize: 16 }}>
          購入
        </button>
      </div>

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setResult(null); }}>
        {result && (
          <div>
            <div>小計: ¥{result.subtotal.toFixed(2)}</div>
            <div>税: ¥{result.tax.toFixed(2)}</div>
            <div style={{ fontWeight: 700 }}>合計(税込): ¥{result.total.toFixed(2)}</div>
          </div>
        )}
      </Modal>
    </div>
  );
} 