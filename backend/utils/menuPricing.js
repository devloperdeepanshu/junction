
import { CHAAP_JUNCTION_DATA } from "../data/chaapData.js";
import { DOSA_JUNCTION_DATA } from "../data/dosaData.js";

const MENUS = {
  "chaap-junction": CHAAP_JUNCTION_DATA,
  "dosa-junction": DOSA_JUNCTION_DATA,
};

function getAllItems(menu) {
  if (Array.isArray(menu.items)) {
    return menu.items;
  }

  if (Array.isArray(menu.categories)) {
    return menu.categories.flatMap((category) =>
      Array.isArray(category.items) ? category.items : []
    );
  }

  return [];
}

function findItem(menu, itemId) {
  return getAllItems(menu).find(
    (item) => String(item.id) === String(itemId)
  );
}

function resolvePrice(item, requestedVariant) {
  if (!item.pricing || typeof item.pricing !== "object") {
    throw new Error(`Invalid pricing configuration for ${item.name}`);
  }

  const variant = String(requestedVariant || "").toLowerCase();

  if (!["half", "full"].includes(variant)) {
    throw new Error(`Invalid variant for ${item.name}`);
  }

  const price = item.pricing[variant];

  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    throw new Error(`This item does not have the selected variant: ${item.name}`);
  }

  const label = item.pricing[`${variant}Label`] || (
    variant === "half" ? "Half" : "Full"
  );

  return {
    variant: label,
    price,
  };
}

function calculateVerifiedItems(brandId, requestedItems) {
  const menu = MENUS[brandId];

  if (!menu) {
    throw new Error("Invalid restaurant.");
  }

  if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
    throw new Error("Order must contain at least one item.");
  }

  const verifiedItems = [];
  let subtotal = 0;

  for (const requested of requestedItems) {
    const item = findItem(menu, requested.itemId);

    if (!item) {
      throw new Error(`Invalid menu item: ${requested.itemId}`);
    }

    if (item.isAvailable === false) {
      throw new Error(`${item.name} is currently unavailable.`);
    }

    const quantity = Number(requested.quantity);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      throw new Error("Quantity must be between 1 and 20.");
    }

    const resolved = resolvePrice(item, requested.variant);

    const lineTotal = resolved.price * quantity;

    verifiedItems.push({
      itemId: String(item.id),
      name: item.name,
      variant: resolved.variant,
      unitPrice: resolved.price,
      quantity,
      lineTotal,
    });

    subtotal += lineTotal;
  }

  return {
    items: verifiedItems,
    subtotal,
  };
}

export { calculateVerifiedItems };