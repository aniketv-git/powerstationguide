import { useState, useMemo } from 'preact/hooks';

export default function ComparisonTable({ products = [] }) {
  // State for filters and sorting
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState('All');
  const [sortBy, setSortBy] = useState('Best Rating');
  const [quickCompareMode, setQuickCompareMode] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState(new Set());

  // Filter products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const brandMatch = selectedBrand === 'All' || product.brand === selectedBrand;

      let priceMatch = true;
      if (selectedPriceRange !== 'All') {
        const price = product.price || 0;
        if (selectedPriceRange === 'Under $300') priceMatch = price < 300;
        else if (selectedPriceRange === '$300-$700') priceMatch = price >= 300 && price < 700;
        else if (selectedPriceRange === '$700-$1200') priceMatch = price >= 700 && price < 1200;
        else if (selectedPriceRange === '$1200+') priceMatch = price >= 1200;
      }

      return brandMatch && priceMatch;
    });

    // Apply quick compare filter
    if (quickCompareMode && selectedProducts.size > 0) {
      filtered = filtered.filter(p => selectedProducts.has(p.slug));
    }

    // Sort products
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'Best Rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'Price Low-High':
          return (a.price || 0) - (b.price || 0);
        case 'Price High-Low':
          return (b.price || 0) - (a.price || 0);
        case 'Capacity':
          return (b.capacity_wh || 0) - (a.capacity_wh || 0);
        case 'Output Power':
          return (b.output_watts || 0) - (a.output_watts || 0);
        case 'Weight (lightest)':
          return (a.weight_lbs || 0) - (b.weight_lbs || 0);
        default:
          return 0;
      }
    });

    return sorted;
  }, [products, selectedBrand, selectedPriceRange, sortBy, quickCompareMode, selectedProducts]);

  // Find max values for highlighting
  const maxValues = useMemo(() => {
    if (filteredProducts.length === 0) return {};

    return {
      capacity: Math.max(...filteredProducts.map(p => p.capacity_wh || 0)),
      output: Math.max(...filteredProducts.map(p => p.output_watts || 0)),
      surge: Math.max(...filteredProducts.map(p => p.surge_watts || 0)),
      weight: Math.min(...filteredProducts.map(p => p.weight_lbs || Infinity)),
      price: Math.min(...filteredProducts.map(p => p.price || Infinity)),
      rating: Math.max(...filteredProducts.map(p => p.rating || 0)),
      usbA: Math.max(...filteredProducts.map(p => (p.ports?.usb_a || 0))),
      usbC: Math.max(...filteredProducts.map(p => (p.ports?.usb_c || 0))),
      ac: Math.max(...filteredProducts.map(p => (p.ports?.ac || 0))),
      dc: Math.max(...filteredProducts.map(p => (p.ports?.dc || 0))),
    };
  }, [filteredProducts]);

  const toggleProductSelect = (slug) => {
    const newSelected = new Set(selectedProducts);
    if (newSelected.has(slug)) {
      newSelected.delete(slug);
    } else {
      newSelected.add(slug);
    }
    setSelectedProducts(newSelected);
  };

  const clearSelection = () => {
    setSelectedProducts(new Set());
    setQuickCompareMode(false);
  };

  const activateQuickCompare = () => {
    if (selectedProducts.size > 0) {
      setQuickCompareMode(true);
    }
  };

  const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating || 0);
    const hasHalfStar = (rating || 0) % 1 !== 0;

    return (
      <div className="flex items-center gap-1">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < fullStars ? 'text-amber-400' : 'text-gray-300'}>
              {i < fullStars ? '★' : i === fullStars && hasHalfStar ? '⯨' : '☆'}
            </span>
          ))}
        </div>
        <span className="text-sm text-gray-600">{rating?.toFixed(1)}</span>
      </div>
    );
  };

  const isHighlight = (value, maxValue, type = 'max') => {
    if (type === 'min') {
      return value === maxValue && value !== undefined && maxValue !== Infinity;
    }
    return value === maxValue && value !== undefined && maxValue !== 0;
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6">
      {/* Filter Bar */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Power Station Comparison</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {/* Brand Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
            >
              <option>All</option>
              <option>Jackery</option>
              <option>EcoFlow</option>
              <option>Bluetti</option>
              <option>Anker</option>
              <option>Goal Zero</option>
              <option>VTOMAN</option>
            </select>
          </div>

          {/* Price Range Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
            <select
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
            >
              <option>All</option>
              <option>Under $300</option>
              <option>$300-$700</option>
              <option>$700-$1200</option>
              <option>$1200+</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
            >
              <option>Best Rating</option>
              <option>Price Low-High</option>
              <option>Price High-Low</option>
              <option>Capacity</option>
              <option>Output Power</option>
              <option>Weight (lightest)</option>
            </select>
          </div>

          {/* Quick Compare Toggle */}
          <div className="flex items-end">
            <button
              onClick={() => setQuickCompareMode(!quickCompareMode)}
              className="w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-lg font-medium transition-colors"
            >
              {quickCompareMode ? 'Disable Quick Compare' : 'Quick Compare'}
            </button>
          </div>
        </div>

        {/* Quick Compare Controls */}
        {quickCompareMode && (
          <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg border border-blue-200">
            <span className="text-sm text-gray-700">
              Selected: <strong>{selectedProducts.size}</strong> products
            </span>
            <div className="flex gap-2">
              <button
                onClick={activateQuickCompare}
                disabled={selectedProducts.size === 0}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Compare Selected ({selectedProducts.size})
              </button>
              <button
                onClick={clearSelection}
                className="px-4 py-2 bg-gray-300 text-gray-900 rounded-lg font-medium hover:bg-gray-400 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="text-sm text-gray-600 mt-4">
          Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> power stations
        </div>
      </div>

      {/* Comparison Table */}
      {filteredProducts.length > 0 ? (
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="sticky left-0 bg-gray-900 px-6 py-4 text-left text-sm font-semibold z-10">
                  Product
                </th>
                {filteredProducts.map((product) => (
                  <th
                    key={product.slug}
                    className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap min-w-[220px]"
                  >
                    <div className="space-y-3">
                      <div className="font-bold text-base">{product.name}</div>
                      {quickCompareMode && (
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedProducts.has(product.slug)}
                            onChange={() => toggleProductSelect(product.slug)}
                            className="w-4 h-4 cursor-pointer"
                          />
                          <span className="text-xs font-normal">Select</span>
                        </label>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* Brand */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="sticky left-0 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Brand
                </td>
                {filteredProducts.map((product) => (
                  <td key={product.slug} className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">
                    {product.brand}
                  </td>
                ))}
              </tr>

              {/* Badge */}
              <tr className="border-t border-gray-200 bg-white">
                <td className="sticky left-0 bg-white px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Badge
                </td>
                {filteredProducts.map((product) => (
                  <td key={product.slug} className="px-6 py-4 text-sm text-gray-900">
                    {product.badge ? (
                      <span className="inline-block px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-semibold">
                        {product.badge}
                      </span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Capacity */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="sticky left-0 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Capacity (Wh)
                </td>
                {filteredProducts.map((product) => (
                  <td
                    key={product.slug}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${
                      isHighlight(product.capacity_wh, maxValues.capacity)
                        ? 'text-green-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {product.capacity_wh ? `${product.capacity_wh.toLocaleString()}` : '—'}
                  </td>
                ))}
              </tr>

              {/* Output Power */}
              <tr className="border-t border-gray-200 bg-white">
                <td className="sticky left-0 bg-white px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Output (W)
                </td>
                {filteredProducts.map((product) => (
                  <td
                    key={product.slug}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${
                      isHighlight(product.output_watts, maxValues.output)
                        ? 'text-green-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {product.output_watts ? product.output_watts.toLocaleString() : '—'}
                  </td>
                ))}
              </tr>

              {/* Surge Power */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="sticky left-0 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Surge (W)
                </td>
                {filteredProducts.map((product) => (
                  <td
                    key={product.slug}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${
                      isHighlight(product.surge_watts, maxValues.surge)
                        ? 'text-green-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {product.surge_watts ? product.surge_watts.toLocaleString() : '—'}
                  </td>
                ))}
              </tr>

              {/* Weight */}
              <tr className="border-t border-gray-200 bg-white">
                <td className="sticky left-0 bg-white px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Weight (lbs)
                </td>
                {filteredProducts.map((product) => (
                  <td
                    key={product.slug}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${
                      isHighlight(product.weight_lbs, maxValues.weight, 'min')
                        ? 'text-green-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {product.weight_lbs ? product.weight_lbs.toFixed(1) : '—'}
                  </td>
                ))}
              </tr>

              {/* USB-A Ports */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="sticky left-0 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  USB-A Ports
                </td>
                {filteredProducts.map((product) => (
                  <td
                    key={product.slug}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${
                      isHighlight(product.ports?.usb_a, maxValues.usbA)
                        ? 'text-green-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {product.ports?.usb_a || 0}
                  </td>
                ))}
              </tr>

              {/* USB-C Ports */}
              <tr className="border-t border-gray-200 bg-white">
                <td className="sticky left-0 bg-white px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  USB-C Ports
                </td>
                {filteredProducts.map((product) => (
                  <td
                    key={product.slug}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${
                      isHighlight(product.ports?.usb_c, maxValues.usbC)
                        ? 'text-green-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {product.ports?.usb_c || 0}
                  </td>
                ))}
              </tr>

              {/* AC Outlets */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="sticky left-0 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  AC Outlets
                </td>
                {filteredProducts.map((product) => (
                  <td
                    key={product.slug}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${
                      isHighlight(product.ports?.ac, maxValues.ac)
                        ? 'text-green-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {product.ports?.ac || 0}
                  </td>
                ))}
              </tr>

              {/* DC Ports */}
              <tr className="border-t border-gray-200 bg-white">
                <td className="sticky left-0 bg-white px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  DC Ports
                </td>
                {filteredProducts.map((product) => (
                  <td
                    key={product.slug}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${
                      isHighlight(product.ports?.dc, maxValues.dc)
                        ? 'text-green-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {product.ports?.dc || 0}
                  </td>
                ))}
              </tr>

              {/* Wall Charge Time */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="sticky left-0 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Wall Charge
                </td>
                {filteredProducts.map((product) => (
                  <td key={product.slug} className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">
                    {product.wall_charge_time || '—'}
                  </td>
                ))}
              </tr>

              {/* Solar Charge Time */}
              <tr className="border-t border-gray-200 bg-white">
                <td className="sticky left-0 bg-white px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Solar Charge
                </td>
                {filteredProducts.map((product) => (
                  <td key={product.slug} className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">
                    {product.solar_charge_time || '—'}
                  </td>
                ))}
              </tr>

              {/* Price */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="sticky left-0 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Price
                </td>
                {filteredProducts.map((product) => (
                  <td
                    key={product.slug}
                    className={`px-6 py-4 text-sm font-semibold whitespace-nowrap ${
                      isHighlight(product.price, maxValues.price, 'min')
                        ? 'text-green-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {product.price ? `$${product.price.toLocaleString()}` : '—'}
                  </td>
                ))}
              </tr>

              {/* Rating */}
              <tr className="border-t border-gray-200 bg-white">
                <td className="sticky left-0 bg-white px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Rating
                </td>
                {filteredProducts.map((product) => (
                  <td key={product.slug} className="px-6 py-4 text-sm">
                    {product.rating ? <StarRating rating={product.rating} /> : <span className="text-gray-400">—</span>}
                  </td>
                ))}
              </tr>

              {/* Check Price Button */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="sticky left-0 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-700 z-10">
                  Action
                </td>
                {filteredProducts.map((product) => (
                  <td key={product.slug} className="px-6 py-4">
                    <a
                      href={product.affiliate_url}
                      target="_blank"
                      rel="nofollow sponsored"
                      className="inline-block px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors text-sm"
                    >
                      Check Price
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No power stations match your filters.</p>
          <button
            onClick={clearSelection}
            className="mt-4 px-4 py-2 bg-gray-300 text-gray-900 rounded-lg font-medium hover:bg-gray-400 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
