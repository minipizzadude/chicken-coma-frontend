import React, { useState } from 'react';
import { Flame, Leaf, ChevronDown } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { menuCategories, allergenLegend, spicyLegend } from '../mock';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVariants, setSelectedVariants] = useState({});

  const filteredCategories = selectedCategory === 'all' 
    ? menuCategories 
    : menuCategories.filter(cat => cat.id === selectedCategory);

  const getSpicyIcon = (level) => {
    const spicy = spicyLegend.find(s => s.level === level);
    return spicy ? spicy.icon : '';
  };

  const handleVariantChange = (itemId, variant) => {
    setSelectedVariants(prev => ({ ...prev, [itemId]: variant }));
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-12" style={{ backgroundColor: '#ECEC75' }}>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-black mb-4">Our Menu</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Authentic Korean fried chicken with thin, crispy coating. All boneless, no greasy hands, no hassle.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 bg-white sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Items
            </button>
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="px-4 sm:px-6 lg:px-8 py-12" style={{ backgroundColor: '#f5f5dc' }}>
        <div className="max-w-7xl mx-auto space-y-16">
          {filteredCategories.map((category) => (
            <div key={category.id} id={category.id}>
              <div className="mb-8">
                <h2 className="font-serif text-4xl font-bold text-black mb-2">{category.title}</h2>
                <p className="text-gray-700 text-lg">{category.description}</p>
                {category.note && (
                  <p className="text-gray-600 text-sm mt-2 italic">{category.note}</p>
                )}
              </div>

              {/* Handle subcategories for Drinks */}
              {category.subcategories ? (
                category.subcategories.map((subcategory) => (
                  <div key={subcategory} className="mb-12">
                    <h3 className="text-2xl font-bold text-black mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>{subcategory}</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {category.items
                        .filter((item) => item.subcategory === subcategory)
                        .map((item) => (
                          <Card
                            key={item.id}
                            className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                            style={{ backgroundColor: '#e6e67c' }}
                          >
                            <div className="relative">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-48 object-cover"
                              />
                              <div className="absolute top-3 right-3 flex gap-2">
                                {item.spicy && (
                                  <Badge className="bg-red-500 text-white">
                                    <Flame className="w-3 h-3 mr-1" />
                                    Spicy
                                  </Badge>
                                )}
                                {item.vegan && (
                                  <Badge className="bg-green-600 text-white">
                                    <Leaf className="w-3 h-3 mr-1" />
                                    Vegan
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="p-5">
                              <div className="flex justify-between items-start mb-2">
                                <div className="flex-1">
                                  <h3 className="menu-item-name text-lg">
                                    {item.name} {getSpicyIcon(item.spicyLevel)}
                                  </h3>
                                  {item.allergens && (
                                    <p className="text-xs text-gray-500 mt-1">{item.allergens}</p>
                                  )}
                                </div>
                                <span className="price text-xl text-black ml-3">€{item.price.toFixed(2)}</span>
                              </div>
                              {item.description && <p className="text-gray-700 text-sm mb-3">{item.description}</p>}
                              {item.hasVariants && (
                                <div className="mt-3">
                                  <label className="block text-sm font-medium mb-2">Select Option:</label>
                                  <div className="relative">
                                    <select
                                      value={selectedVariants[item.id] || ''}
                                      onChange={(e) => handleVariantChange(item.id, e.target.value)}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none bg-white cursor-pointer hover:border-black transition-colors"
                                    >
                                      <option value="">Choose...</option>
                                      {item.variants.map((variant) => (
                                        <option key={variant.value} value={variant.value}>
                                          {variant.label}
                                        </option>
                                      ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                                  </div>
                                </div>
                              )}
                            </div>
                          </Card>
                        ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item) => (
                    <Card
                      key={item.id}
                      className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                      style={{ backgroundColor: '#e6e67c' }}
                    >
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-3 right-3 flex gap-2">
                          {item.spicy && (
                            <Badge className="bg-red-500 text-white">
                              <Flame className="w-3 h-3 mr-1" />
                              Spicy
                            </Badge>
                          )}
                          {item.vegan && (
                            <Badge className="bg-green-600 text-white">
                              <Leaf className="w-3 h-3 mr-1" />
                              Vegan
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <h3 className="menu-item-name text-lg">
                              {item.name} {getSpicyIcon(item.spicyLevel)}
                            </h3>
                            {item.allergens && (
                              <p className="text-xs text-gray-500 mt-1">{item.allergens}</p>
                            )}
                          </div>
                          <span className="price text-xl text-black ml-3">€{item.price.toFixed(2)}</span>
                        </div>
                        {item.description && <p className="text-gray-700 text-sm mb-3">{item.description}</p>}
                        {item.hasVariants && (
                          <div className="mt-3">
                            <label className="block text-sm font-medium mb-2">Select Option:</label>
                            <div className="relative">
                              <select
                                value={selectedVariants[item.id] || ''}
                                onChange={(e) => handleVariantChange(item.id, e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none bg-white cursor-pointer hover:border-black transition-colors"
                              >
                                <option value="">Choose...</option>
                                {item.variants.map((variant) => (
                                  <option key={variant.value} value={variant.value}>
                                    {variant.label}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                            </div>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Allergen Legend */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-white border-t-2 border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl font-bold text-black mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>Allergen Information</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Main Allergens */}
            <div>
              <h4 className="font-semibold text-lg mb-3">Main Allergens</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {allergenLegend.main.map((allergen) => (
                  <div key={allergen.code} className="flex items-start space-x-2">
                    <span className="font-bold text-gray-700 min-w-[30px]">{allergen.code}</span>
                    <span className="text-gray-600">{allergen.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Additives */}
            <div>
              <h4 className="font-semibold text-lg mb-3">Additives</h4>
              <div className="grid grid-cols-1 gap-2 text-sm">
                {allergenLegend.additives.map((additive) => (
                  <div key={additive.code} className="flex items-start space-x-2">
                    <span className="font-bold text-gray-700 min-w-[40px]">{additive.code}</span>
                    <span className="text-gray-600">{additive.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Spicy Level Legend */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-lg mb-3">Spice Level Guide</h4>
            <div className="flex flex-wrap gap-4 text-sm">
              {spicyLegend.filter(s => s.level > 0).map((spicy) => (
                <div key={spicy.level} className="flex items-center space-x-2">
                  <span className="text-lg">{spicy.icon}</span>
                  <span className="text-gray-700">{spicy.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16" style={{ backgroundColor: '#ECEC75' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-black mb-4">Ready to Order?</h2>
          <p className="text-gray-700 text-lg mb-8">
            Call us or order through your favorite delivery platform
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+49 30 2630 5212">
              <button className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors text-lg">
                Call to Order
              </button>
            </a>
            <a href="https://www.ubereats.com/de-en/store/chicken-coma/eTTTkf9QWHiB-RgipQlFjQ" target="_blank" rel="noopener noreferrer">
              <button className="bg-white text-black px-8 py-4 rounded-lg font-semibold border-2 border-black hover:bg-black hover:text-white transition-colors text-lg">
                Order on Uber Eats
              </button>
            </a>
            <a href="https://wolt.com/en/deu/berlin/restaurant/chicken-coma" target="_blank" rel="noopener noreferrer">
              <button className="bg-white text-black px-8 py-4 rounded-lg font-semibold border-2 border-black hover:bg-black hover:text-white transition-colors text-lg">
                Order on Wolt
              </button>
            </a>
            <a href="https://www.lieferando.de/en/menu/chicken-coma" target="_blank" rel="noopener noreferrer">
              <button className="bg-white text-black px-8 py-4 rounded-lg font-semibold border-2 border-black hover:bg-black hover:text-white transition-colors text-lg">
                Order on Lieferando
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;