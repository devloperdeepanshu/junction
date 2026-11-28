
function getItemVariants(item) {
  return Object.keys(item.pricing)
    .filter(function (key) {
      return typeof item.pricing[key] === "number";
    })
    .map(function (key) {
      return {
        key,
        price: item.pricing[key],
        label: item.pricing[`${key}Label`] || key,
      };
    });
}

function getCategoryItems(menu, categoryId, search = "") {
  return menu.items.filter(function (item) {
    const matchesCategory =
      categoryId === "all" || item.category === categoryId;

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });
}

function formatPrice(price) {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

export {
  getItemVariants,
  getCategoryItems,
  formatPrice,
};
