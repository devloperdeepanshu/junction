
import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, setCart] = useState({
    brandId: null,
    brandName: null,
    items: [],
  });

  function addToCart(brand, item, variantKey) {
    const selectedPrice = item.pricing?.[variantKey];

    if (
      !["half", "full"].includes(variantKey) ||
      typeof selectedPrice !== "number" ||
      !Number.isFinite(selectedPrice) ||
      selectedPrice <= 0
    ) {
      return false;
    }

    const variantLabel =
      item.pricing[`${variantKey}Label`] || variantKey;

    let added = false;

    setCart(function (previous) {
      if (previous.brandId && previous.brandId !== brand.id) {
        return previous;
      }

      const existing = previous.items.find(function (cartItem) {
        return (
          cartItem.itemId === String(item.id) &&
          cartItem.variant === variantKey
        );
      });

      if (existing && existing.quantity >= 20) {
        return previous;
      }

      let updatedItems;

      if (existing) {
        updatedItems = previous.items.map(function (cartItem) {
          if (
            cartItem.itemId === String(item.id) &&
            cartItem.variant === variantKey
          ) {
            return {
              ...cartItem,
              quantity: cartItem.quantity + 1,
            };
          }

          return cartItem;
        });
      } else {
        updatedItems = [
          ...previous.items,
          {
            itemId: String(item.id),
            name: item.name,
            variant: variantKey,
            variantLabel,
            unitPrice: selectedPrice,
            quantity: 1,
          },
        ];
      }

      added = true;

      return {
        brandId: brand.id,
        brandName: brand.name,
        items: updatedItems,
      };
    });

    return added;
  }

  function updateQuantity(itemId, variant, quantity) {
    const safeQuantity = Math.max(
      0,
      Math.min(20, Number(quantity) || 0)
    );

    setCart(function (previous) {
      const updatedItems = previous.items
        .map(function (item) {
          if (
            item.itemId === String(itemId) &&
            item.variant === variant
          ) {
            return {
              ...item,
              quantity: safeQuantity,
            };
          }

          return item;
        })
        .filter(function (item) {
          return item.quantity > 0;
        });

      return {
        brandId: updatedItems.length ? previous.brandId : null,
        brandName: updatedItems.length ? previous.brandName : null,
        items: updatedItems,
      };
    });
  }

  function removeFromCart(itemId, variant) {
    setCart(function (previous) {
      const updatedItems = previous.items.filter(function (item) {
        return !(
          item.itemId === String(itemId) &&
          item.variant === variant
        );
      });

      return {
        brandId: updatedItems.length ? previous.brandId : null,
        brandName: updatedItems.length ? previous.brandName : null,
        items: updatedItems,
      };
    });
  }

  function clearCart() {
    setCart({
      brandId: null,
      brandName: null,
      items: [],
    });
  }

  const totalItems = useMemo(function () {
    return cart.items.reduce(function (total, item) {
      return total + item.quantity;
    }, 0);
  }, [cart.items]);

  const subtotal = useMemo(function () {
    return cart.items.reduce(function (total, item) {
      return total + item.unitPrice * item.quantity;
    }, 0);
  }, [cart.items]);

  return (
    <CartContext.Provider
      value={{
        cart,
        totalItems,
        subtotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

export { CartProvider, useCart };
export default CartContext;
