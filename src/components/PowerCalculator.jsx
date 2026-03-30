import { useState, useMemo } from 'preact/hooks';

const PowerCalculator = ({ devices = [], powerStations = [] }) => {
  const categories = [
    { id: 'phones', label: 'Phones', icon: '📱' },
    { id: 'laptops', label: 'Laptops', icon: '💻' },
    { id: 'medical', label: 'Medical', icon: '🏥' },
    { id: 'kitchen', label: 'Kitchen', icon: '🍳' },
    { id: 'lighting', label: 'Lighting', icon: '💡' },
    { id: 'entertainment', label: 'Entertainment', icon: '🎮' },
    { id: 'tools', label: 'Tools', icon: '🔧' },
    { id: 'climate', label: 'Climate', icon: '🌡️' },
  ];

  const [selectedCategory, setSelectedCategory] = useState('phones');
  const [deviceQuantities, setDeviceQuantities] = useState({});
  const [copied, setCopied] = useState(false);

  // Parse URL params on mount to restore shared setups
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const deviceParam = params.get('d');
    if (deviceParam && Object.keys(deviceQuantities).length === 0) {
      const parsed = {};
      deviceParam.split(',').forEach(item => {
        const [slug, qty] = item.split(':');
        parsed[slug] = parseInt(qty, 10);
      });
      setDeviceQuantities(parsed);
    }
  }

  // Filter devices by selected category
  const categoryDevices = useMemo(() => {
    return devices.filter(d => d.category === selectedCategory);
  }, [devices, selectedCategory]);

  // Calculate total wattage
  const totalWattage = useMemo(() => {
    return Object.entries(deviceQuantities).reduce((sum, [slug, qty]) => {
      const device = devices.find(d => d.slug === slug);
      return sum + (device ? device.typical_watts * qty : 0);
    }, 0);
  }, [deviceQuantities, devices]);

  // Count selected devices
  const selectedDeviceCount = useMemo(() => {
    return Object.values(deviceQuantities).reduce((sum, qty) => sum + qty, 0);
  }, [deviceQuantities]);

  // Calculate runtime for power stations
  const recommendedStations = useMemo(() => {
    if (totalWattage === 0) return [];

    return powerStations
      .map(station => {
        const canHandle = station.output_watts >= totalWattage;
        const runtimeHours = canHandle ? (station.capacity_wh * 0.85) / totalWattage : 0;
        const usagePerHourPct = canHandle ? (totalWattage / (station.capacity_wh * 0.85)) * 100 : 100;

        return {
          ...station,
          canHandle,
          runtimeHours,
          usagePerHourPct,
        };
      })
      .sort((a, b) => {
        // Sort by: first, can handle the load; then by runtime (descending)
        if (a.canHandle !== b.canHandle) return b.canHandle - a.canHandle;
        return b.runtimeHours - a.runtimeHours;
      });
  }, [totalWattage, powerStations]);

  // Update device quantity
  const updateQuantity = (slug, newQty) => {
    const clamped = Math.max(0, Math.min(10, newQty));
    setDeviceQuantities(prev => {
      const updated = { ...prev };
      if (clamped === 0) {
        delete updated[slug];
      } else {
        updated[slug] = clamped;
      }
      return updated;
    });
  };

  // Share setup via URL
  const handleShare = () => {
    const deviceParams = Object.entries(deviceQuantities)
      .filter(([, qty]) => qty > 0)
      .map(([slug, qty]) => `${slug}:${qty}`)
      .join(',');

    if (!deviceParams) {
      alert('Please select at least one device to share');
      return;
    }

    const url = `${window.location.origin}${window.location.pathname}?d=${deviceParams}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Format runtime display
  const formatRuntime = hours => {
    if (!Number.isFinite(hours)) return '—';
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  };

  // Get runtime color
  const getRuntimeColor = hours => {
    if (hours > 8) return 'border-l-4 border-l-green-500 bg-green-50';
    if (hours >= 2) return 'border-l-4 border-l-yellow-500 bg-yellow-50';
    return 'border-l-4 border-l-orange-500 bg-orange-50';
  };

  // Get device wattage contribution
  const getDeviceWattage = (device) => {
    const qty = deviceQuantities[device.slug] || 0;
    return device.typical_watts * qty;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pb-24 md:pb-8">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-slate-900">Power Calculator</h1>
          <p className="text-slate-600 mt-2">Find the perfect power station for your setup</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Category Tabs */}
        <div className="mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-amber-500 text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Device Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Select {categories.find(c => c.id === selectedCategory)?.label} Devices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryDevices.map(device => {
              const qty = deviceQuantities[device.slug] || 0;
              const watts = getDeviceWattage(device);
              return (
                <div
                  key={device.slug}
                  className={`p-4 rounded-lg transition-all border-2 ${
                    qty > 0
                      ? 'border-amber-500 bg-amber-50 shadow-md'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-slate-900">{device.name}</h3>
                      <p className="text-sm text-slate-600">{device.typical_watts}W each</p>
                    </div>
                    {qty > 0 && (
                      <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                        {qty}×
                      </span>
                    )}
                  </div>

                  {device.description && (
                    <p className="text-sm text-slate-600 mb-3">{device.description}</p>
                  )}

                  {qty > 0 && (
                    <p className="text-sm font-semibold text-amber-600 mb-3">
                      Total: {watts}W
                    </p>
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={() => updateQuantity(device.slug, qty - 1)}
                      disabled={qty === 0}
                      className={`flex-1 py-2 rounded font-medium transition-all ${
                        qty === 0
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      −
                    </button>
                    <div className="flex-1 flex items-center justify-center font-semibold text-slate-900">
                      {qty}
                    </div>
                    <button
                      onClick={() => updateQuantity(device.slug, qty + 1)}
                      disabled={qty === 10}
                      className={`flex-1 py-2 rounded font-medium transition-all ${
                        qty === 10
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          : 'bg-amber-500 text-white hover:bg-amber-600'
                      }`}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {categoryDevices.length === 0 && (
            <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-slate-300">
              <p className="text-slate-600 text-lg">No devices in this category yet</p>
            </div>
          )}
        </div>

        {/* Main Layout: Device Summary + Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Empty State or Recommendations */}
          <div className="lg:col-span-2">
            {totalWattage === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center border-2 border-dashed border-slate-300">
                <p className="text-xl text-slate-600 font-semibold">
                  Select devices above to see recommendations
                </p>
                <p className="text-slate-500 mt-2">
                  Build your perfect power setup by selecting devices from the categories
                </p>
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  Recommended Power Stations
                </h2>
                <div className="space-y-4">
                  {recommendedStations.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-md p-8 text-center">
                      <p className="text-slate-600 text-lg">
                        No power stations found that match your criteria
                      </p>
                    </div>
                  ) : (
                    recommendedStations.map(station => (
                      <div
                        key={station.slug}
                        className={`rounded-lg shadow-md overflow-hidden transition-all ${getRuntimeColor(
                          station.runtimeHours
                        )}`}
                      >
                        <div className="p-6">
                          {/* Card Header */}
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-slate-900">
                                {station.name}
                              </h3>
                              <p className="text-sm text-slate-600">{station.brand}</p>
                            </div>
                            {!station.canHandle && (
                              <div className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                                Not powerful enough
                              </div>
                            )}
                            {station.rating && (
                              <div className="text-right">
                                <p className="text-sm font-semibold text-slate-900">
                                  {station.rating}★
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Station Details */}
                          <div className="grid grid-cols-3 gap-4 mb-4">
                            <div>
                              <p className="text-xs text-slate-600 uppercase font-semibold">
                                Capacity
                              </p>
                              <p className="text-lg font-bold text-slate-900">
                                {station.capacity_wh.toLocaleString()}Wh
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-slate-600 uppercase font-semibold">
                                Output
                              </p>
                              <p className="text-lg font-bold text-slate-900">
                                {station.output_watts.toLocaleString()}W
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-slate-600 uppercase font-semibold">
                                Price
                              </p>
                              <p className="text-lg font-bold text-slate-900">
                                ${station.price.toLocaleString()}
                              </p>
                            </div>
                          </div>

                          {/* Runtime and Battery Bar */}
                          {station.canHandle && (
                            <div className="mb-4">
                              <div className="flex justify-between items-center mb-2">
                                <p className="text-sm font-semibold text-slate-900">
                                  Runtime with your setup
                                </p>
                                <p className="text-lg font-bold text-slate-900">
                                  {formatRuntime(station.runtimeHours)}
                                </p>
                              </div>
                              <div className="w-full bg-slate-300 rounded-full h-2 overflow-hidden">
                                <div
                                  className="bg-gradient-to-r from-amber-500 to-amber-600 h-full transition-all duration-500"
                                  style={{
                                    width: `${Math.min(100, station.usagePerHourPct)}%`,
                                  }}
                                />
                              </div>
                              <p className="text-xs text-slate-600 mt-1">
                                Uses {station.usagePerHourPct.toFixed(1)}% capacity per hour
                              </p>
                            </div>
                          )}

                          {station.badge && (
                            <div className="mb-4">
                              <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                                {station.badge}
                              </span>
                            </div>
                          )}

                          {/* CTA Button */}
                          {station.affiliate_url && (
                            <a
                              href={station.affiliate_url}
                              target="_blank"
                              rel="nofollow sponsored"
                              className="inline-block w-full bg-blue-600 text-white font-semibold py-3 rounded-lg text-center hover:bg-blue-700 transition-all"
                            >
                              Check Price →
                            </a>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Summary Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 md:top-24">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg shadow-xl p-6 text-white">
                <h3 className="text-sm uppercase font-bold text-slate-400 mb-6">
                  Your Setup Summary
                </h3>

                {/* Total Wattage */}
                <div className="mb-8">
                  <p className="text-slate-400 text-sm mb-2">Total Wattage</p>
                  <p className="text-5xl font-bold text-amber-500 font-mono">
                    {totalWattage.toLocaleString()}
                  </p>
                  <p className="text-slate-400 text-sm mt-1">Watts</p>
                </div>

                {/* Device Count */}
                <div className="mb-8 pb-8 border-b border-slate-700">
                  <p className="text-slate-400 text-sm">Devices Selected</p>
                  <p className="text-3xl font-bold text-white">
                    {selectedDeviceCount}
                  </p>
                </div>

                {/* Selected Devices List */}
                {selectedDeviceCount > 0 && (
                  <div className="mb-8 pb-8 border-b border-slate-700">
                    <p className="text-slate-400 text-sm uppercase font-bold mb-3">
                      Breakdown
                    </p>
                    <div className="space-y-2">
                      {Object.entries(deviceQuantities)
                        .filter(([, qty]) => qty > 0)
                        .map(([slug, qty]) => {
                          const device = devices.find(d => d.slug === slug);
                          if (!device) return null;
                          const watts = device.typical_watts * qty;
                          return (
                            <div key={slug} className="flex justify-between text-sm">
                              <span className="text-slate-300">
                                {device.name} ×{qty}
                              </span>
                              <span className="font-semibold text-amber-500">
                                {watts}W
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                {totalWattage > 0 && (
                  <button
                    onClick={handleShare}
                    className={`w-full py-3 rounded-lg font-semibold transition-all ${
                      copied
                        ? 'bg-green-500 text-white'
                        : 'bg-amber-500 text-white hover:bg-amber-600'
                    }`}
                  >
                    {copied ? '✓ Copied!' : 'Share Setup'}
                  </button>
                )}

                {/* Mobile Note */}
                {totalWattage > 0 && (
                  <p className="text-xs text-slate-500 mt-4 text-center">
                    Share your setup with friends via URL
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PowerCalculator;
