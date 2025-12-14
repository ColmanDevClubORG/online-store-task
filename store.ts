// store.ts
// Homework - Online Store System
// ------------------------------------
// Instructions:
// - Add a type for every function parameter.
// - Add an explicit return type for every function (even if it is void).
// - Make sure the code compiles without TypeScript errors.

// ------------------------------------
// Interfaces
// ------------------------------------

interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
  tags: string[];
}

interface Store {
  storeName: string;
  products: Product[];
}

// ------------------------------------
// Store data (5 products)
// ------------------------------------

const store: Store = {
  storeName: "My Online Store",
  products: [
    {
      id: 1,
      name: "Wireless Mouse",
      price: 80,
      inStock: true,
      tags: ["electronics", "mouse", "wireless"],
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      price: 250,
      inStock: false,
      tags: ["electronics", "keyboard", "gaming"],
    },
    {
      id: 3,
      name: "USB-C Cable",
      price: 40,
      inStock: true,
      tags: ["electronics", "cable", "accessories"],
    },
    {
      id: 4,
      name: "Notebook",
      price: 20,
      inStock: true,
      tags: ["stationery", "paper", "office"],
    },
    {
      id: 5,
      name: "Gaming Headset",
      price: 300,
      inStock: true,
      tags: ["electronics", "gaming", "audio"],
    },
  ],
};

// ------------------------------------
// Shopping cart: array of product IDs
// ------------------------------------

const cart = [1, 3, 5];

// ------------------------------------
// Functions to implement
// ------------------------------------

function getAvailableProducts(
  store: Store
): Product[] {
  const inStockProducts: Product[] = store.products.filter(product => { return product.inStock });
  return inStockProducts;
}

function getProductsInPriceRange(
  store: Store,
  minPrice: number,
  maxPrice: number
): Product[] {
  const productsInPriceRange: Product[] = store.products.filter(product => {
    const isAboveMin = product.price >= minPrice;
    const isBelowMax = product.price <= maxPrice;

    return isAboveMin && isBelowMax
  });

  return productsInPriceRange;
};

function getProductsByTag(
  store: Store,
  tag: string
): Product[] {
  const productsByTag: Product[] = store.products.filter(product => {
    return product.tags.includes(tag)
  });

  return productsByTag;
};

function getAvailableProductsByTag(
  store: Store,
  tag: string
): Product[] {
  const availableProductsByTag: Product[] = store.products.filter(product => {
    const isMatchingTag = product.tags.includes(tag);

    return isMatchingTag && product.inStock
  });

  return availableProductsByTag;
}

function getCartProducts(
  store: Store,
  cart: number[]
): Product[]  {
  const productsInCart: Product[] = store.products.filter(product => {
    const isInCart = cart.includes(product.id);

    return isInCart
  });

  return productsInCart;
};

function getCartTotalInStock(
  store: Store,
  cart: number[]
): number {
  const productsInCartInStock: Product[] = store.products.filter(product => {
    const isInCart = cart.includes(product.id);

    return isInCart && product.inStock
  });

  return productsInCartInStock.length;
};
