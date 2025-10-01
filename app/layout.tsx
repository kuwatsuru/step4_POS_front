export const metadata = {
  title: "Web画面POSアプリ",
  description: "スマホ用POS"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Noto Sans JP, Helvetica, Arial' }}>{children}</body>
    </html>
  );
} 