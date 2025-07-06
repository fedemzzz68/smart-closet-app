import { createContext, useContext, useEffect, useState } from "react";

export interface WardrobeItem {
  id: string;
  imageUrl: string;
  description: string;
  tags: string[];
  createdAt: number;
  lastWorn?: number;
}

interface WardrobeContextValue {
  items: WardrobeItem[];
  addItem: (item: Omit<WardrobeItem, "id" | "createdAt">) => void;
  markAsWorn: (id: string) => void;
}

const WardrobeContext = createContext<WardrobeContextValue | undefined>(undefined);

const STORAGE_KEY = "wardrobe_items";

export const WardrobeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<WardrobeItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem: WardrobeContextValue["addItem"] = (item) => {
    setItems((prev) => [
      { id: crypto.randomUUID(), createdAt: Date.now(), ...item },
      ...prev,
    ]);
  };

  const markAsWorn: WardrobeContextValue["markAsWorn"] = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, lastWorn: Date.now() } : it)));
  };

  return (
    <WardrobeContext.Provider value={{ items, addItem, markAsWorn }}>
      {children}
    </WardrobeContext.Provider>
  );
};

export const useWardrobe = () => {
  const ctx = useContext(WardrobeContext);
  if (!ctx) throw new Error("useWardrobe must be used within WardrobeProvider");
  return ctx;
};