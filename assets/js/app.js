(() => {
  const cache = {};

  async function loadJSON(path) {
    if (cache[path]) return cache[path];
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Gagal memuat ${path}: ${response.status}`);
    }
    const data = await response.json();
    cache[path] = data;
    return data;
  }

  function formatPrice(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) {
      return 'Harga belum tersedia';
    }
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  function buildImageSrc(src) {
    if (!src) return 'https://via.placeholder.com/300x200?text=Motor';
    if (/^https?:\/\//i.test(src)) return src;
    return src;
  }

  window.StaticSite = {
    loadProducts: () => loadJSON('data/products.json'),
    loadOrders: () => loadJSON('data/orders.json'),
    loadUsers: () => loadJSON('data/users.json'),
    findProductById: async (id) => {
      const list = await loadJSON('data/products.json');
      return list.find((item) => Number(item.id) === Number(id));
    },
    formatPrice,
    buildImageSrc,
  };
})();
