import { useEffect, useState } from "react";
import { useGetProductsQuery } from "../../services/apiSlice";
import { set, useForm } from "react-hook-form";

const ProductList = () => {
  // 1. Data mangwana
  const { data, error, isLoading } = useGetProductsQuery();
console.log("Api Console", data); // Jab 500ms guzre

  
  // 2. Form setup
  const { register, watch } = useForm({
    defaultValues: { searchTerm: "" }
  });

  // 3. Search bar ko "Watch" karna (Real-time value lena)
  const searchValue = watch("searchTerm");
  const [debouncedValue, setDebouncedValue ] = useState(searchValue);
  useEffect(() => {
    const handler = setTimeout (() =>{
        setDebouncedValue(searchValue)
        console.log("Debounced Value Updated!"); // Jab 500ms guzre
    },500)
    return () =>{
        console.log("Timer Cleared!"); // Jab purana timer cancel hua
        clearTimeout(handler)
    }
  },[searchValue])

  if (isLoading) return <div className="p-10 text-center">Loading Products...</div>;
  if (error) return <div className="text-red-500">Error: {error.message}</div>;
  console.log("Filtering for:", debouncedValue);

  // 4. FILTER LOGIC (Asli Dimagh yahan hai)
  // Hum 'data.products' use kar rahe hain kyunki DummyJSON mein list 'products' key ke andar hoti hai
  const filteredProducts = data?.products?.filter((product) =>
    product.title.toLowerCase().includes(debouncedValue.toLowerCase())
  ) || [];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Search Input using React Hook Form */}
      <input
        {...register("searchTerm")}
        placeholder="Search products (e.g. iPhone)..."
        className="w-full p-3 border rounded-lg mb-6 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="p-4 border rounded shadow-sm bg-white hover:bg-gray-50">
                {/* Product Image */}
                <div className="w-full h-48 overflow-hidden rounded-lg mb-4 bg-gray-100">
                <img 
                    src={product.thumbnail} 
                    alt={product.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                </div>
              <h3 className="font-bold text-lg">{product.title}</h3>
              <p className="text-gray-600">${product.price}</p>
              <p className="text-black"><span className="font-bold">Description:</span> {product.description}</p>
              <p className="text-black"><span className="font-bold">Category:</span>  {product.category}</p>
              <p className="text-black"><span className="font-bold">Rating:</span>  {product.rating}</p>
          
            </div>
          ))
        ) : (
    // Agar products nahi mile (length === 0) toh ye dikhao
    <div className="col-span-full flex flex-col items-center justify-center p-20 bg-slate-50 rounded-xl border-2 border-dashed">
      <h2 className="text-xl font-bold text-slate-400">Oops! No products found 😔</h2>
      <p className="text-slate-500">We have  no  prooduct for this word "{debouncedValue}"  .</p>
    </div>
  )}
      </div>
    </div>
  );
};

export default ProductList;

