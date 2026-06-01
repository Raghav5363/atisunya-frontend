"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/app/components/auth-provider";
import { type Course } from "@/lib/site-data";

type CartItem = {
  audience?: string;
  category: string;
  duration: string;
  examCode: string;
  format: string;
  level: string;
  modules?: string[];
  price: number;
  role: string;
  slug: string;
  subcategory?: string;
  title: string;
};

type CartContextValue = {
  addItem: (course: Course) => void;
  clearCart: () => void;
  itemCount: number;
  items: CartItem[];
  removeItem: (slug: string) => void;
};

type CartStore = Record<string, CartItem[]>;

const CartContext = createContext<CartContextValue | null>(null);
const CART_STORE_KEY = "atisunya-cart-store";
const GUEST_SESSION_KEY = "atisunya-cart-guest-id";

function createGuestSessionId() {
  if (typeof window === "undefined") {
    return null;
  }

  const existingId = window.sessionStorage.getItem(GUEST_SESSION_KEY);

  if (existingId) {
    return existingId;
  }

  const nextId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `guest-${Date.now()}`;
  window.sessionStorage.setItem(GUEST_SESSION_KEY, nextId);
  return nextId;
}

function readCartStore() {
  if (typeof window === "undefined") {
    return {} as CartStore;
  }

  try {
    const saved = window.localStorage.getItem(CART_STORE_KEY);
    return saved ? (JSON.parse(saved) as CartStore) : {};
  } catch {
    return {};
  }
}

function writeCartStore(store: CartStore) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(CART_STORE_KEY, JSON.stringify(store));
  } catch {}
}

function buildOwnerKey(email: string | undefined, guestSessionId: string | null) {
  if (email) {
    return `user:${email.toLowerCase()}`;
  }

  if (guestSessionId) {
    return `guest:${guestSessionId}`;
  }

  return null;
}

function mergeCartItems(primaryItems: CartItem[], secondaryItems: CartItem[]) {
  if (!secondaryItems.length) {
    return primaryItems;
  }

  const mergedItems = [...primaryItems];

  for (const secondaryItem of secondaryItems) {
    if (!mergedItems.some((item) => item.slug === secondaryItem.slug)) {
      mergedItems.push(secondaryItem);
    }
  }

  return mergedItems;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [guestSessionId] = useState<string | null>(() => createGuestSessionId());
  const [cartStore, setCartStore] = useState<CartStore>(() => readCartStore());

  const guestOwnerKey = buildOwnerKey(undefined, guestSessionId);
  const ownerKey = buildOwnerKey(user?.email, guestSessionId);
  const items = useMemo(() => {
    if (!ownerKey) {
      return [];
    }

    const primaryItems = cartStore[ownerKey] ?? [];

    if (!user?.email || !guestOwnerKey || guestOwnerKey === ownerKey) {
      return primaryItems;
    }

    return mergeCartItems(primaryItems, cartStore[guestOwnerKey] ?? []);
  }, [cartStore, guestOwnerKey, ownerKey, user?.email]);

  useEffect(() => {
    writeCartStore(cartStore);
  }, [cartStore]);

  const value = useMemo<CartContextValue>(
    () => ({
      addItem: (course) => {
        if (!ownerKey) {
          return;
        }

        setCartStore((currentStore) => {
          const currentItems =
            user?.email && guestOwnerKey && guestOwnerKey !== ownerKey
              ? mergeCartItems(currentStore[ownerKey] ?? [], currentStore[guestOwnerKey] ?? [])
              : currentStore[ownerKey] ?? [];

          if (currentItems.some((item) => item.slug === course.slug)) {
            return currentStore;
          }

          const nextStore: CartStore = {
            ...currentStore,
            [ownerKey]: [
              ...currentItems,
              {
                slug: course.slug,
                title: course.title,
                audience: course.audience,
                category: course.category,
                duration: course.duration,
                examCode: course.examCode,
                format: course.format,
                level: course.level,
                modules: course.modules,
                price: course.price,
                role: course.role,
                subcategory: "subcategory" in course ? course.subcategory : undefined,
              },
            ],
          };

          if (user?.email && guestOwnerKey && guestOwnerKey !== ownerKey) {
            nextStore[guestOwnerKey] = [];
          }

          return nextStore;
        });
      },
      clearCart: () => {
        if (!ownerKey) {
          return;
        }

        setCartStore((currentStore) => {
          const nextStore: CartStore = {
            ...currentStore,
            [ownerKey]: [],
          };

          if (user?.email && guestOwnerKey && guestOwnerKey !== ownerKey) {
            nextStore[guestOwnerKey] = [];
          }

          return nextStore;
        });
      },
      itemCount: items.length,
      items,
      removeItem: (slug) => {
        if (!ownerKey) {
          return;
        }

        setCartStore((currentStore) => {
          const currentItems =
            user?.email && guestOwnerKey && guestOwnerKey !== ownerKey
              ? mergeCartItems(currentStore[ownerKey] ?? [], currentStore[guestOwnerKey] ?? [])
              : currentStore[ownerKey] ?? [];
          const nextStore: CartStore = {
            ...currentStore,
            [ownerKey]: currentItems.filter((item) => item.slug !== slug),
          };

          if (user?.email && guestOwnerKey && guestOwnerKey !== ownerKey) {
            nextStore[guestOwnerKey] = [];
          }

          return nextStore;
        });
      },
    }),
    [guestOwnerKey, items, ownerKey, user?.email]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
