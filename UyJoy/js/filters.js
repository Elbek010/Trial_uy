export function filterProperties(properties, filters) {
  const query = (filters.query || '').trim().toLowerCase();
  return properties.filter((property) => {
    if (query && !`${property.title} ${property.city} ${property.district} ${property.address}`.toLowerCase().includes(query)) return false;
    if (filters.city && property.city !== filters.city) return false;
    if (filters.rooms && (filters.rooms === '4' ? property.rooms < 4 : property.rooms !== Number(filters.rooms))) return false;
    if (filters.type && property.type !== filters.type) return false;
    if (filters.minPrice && property.price < Number(filters.minPrice)) return false;
    if (filters.maxPrice && property.price > Number(filters.maxPrice)) return false;
    if (filters.furnished === 'true' && !property.furnished) return false;
    if (filters.wifi === 'true' && !property.wifi) return false;
    if (filters.parking === 'true' && !property.parking) return false;
    if (filters.premium === 'true' && !property.premium) return false;
    if (filters.verified === 'true' && !property.verified) return false;
    return true;
  });
}

export function sortProperties(properties, sort) {
  const copy = [...properties];
  if (sort === 'price-asc') return copy.sort((a,b) => a.price - b.price);
  if (sort === 'price-desc') return copy.sort((a,b) => b.price - a.price);
  if (sort === 'area-desc') return copy.sort((a,b) => b.area - a.area);
  return copy;
}
