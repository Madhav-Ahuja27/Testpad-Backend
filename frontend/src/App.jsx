import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  
  // Filters State
  const [category, setCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Fetch Data
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products', {
          params: {
            page,
            limit: 20,
            category: category === 'All' ? '' : category,
            minPrice,
            maxPrice
          }
        });
        setProducts(res.data.products);
        setTotalPages(res.data.totalPages);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, [page, category, minPrice, maxPrice]); // Re-fetch when these change

  // Handlers
  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">ShopPhase1</h1>
        </div>
        
        {/* Filter Bar */}
        <div className="border-t border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-4 items-center">
            <select 
              className="border rounded px-3 py-1 text-sm" 
              value={category} 
              onChange={(e) => { setCategory(e.target.value); setPage(1); }}
            >
              <option value="All">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Home">Home</option>
              <option value="Sports">Sports</option>
            </select>

            <div className="flex items-center gap-2">
              <input 
                type="number" 
                placeholder="Min Price" 
                className="border rounded px-3 py-1 text-sm w-24"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <span className="text-gray-400">-</span>
              <input 
                type="number" 
                placeholder="Max Price" 
                className="border rounded px-3 py-1 text-sm w-24"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product._id} className="bg-white rounded-lg shadow hover:shadow-lg transition duration-200 overflow-hidden flex flex-col">
              <div className="h-48 bg-gray-200 w-full">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">{product.category}</span>
                <h2 className="text-lg font-medium mt-1">{product.name}</h2>
                <p className="text-gray-500 text-sm mt-1 line-clamp-2 flex-grow">{product.description}</p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xl font-bold">${product.price}</span>
                  <button className="bg-black text-white px-3 py-1 rounded text-sm hover:bg-gray-800">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination UI */}
        <div className="flex justify-center items-center mt-12 gap-4">
          <button 
            onClick={handlePrev} 
            disabled={page === 1}
            className="px-4 py-2 border rounded bg-white disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-gray-600">Page {page} of {totalPages}</span>
          <button 
            onClick={handleNext} 
            disabled={page >= totalPages}
            className="px-4 py-2 border rounded bg-white disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;