import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { fetchComponents } from "../store/slices/componentSlice";
import Navbar from "../components/Navbar";

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list } = useSelector((state) => state.components);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [aiResult, setAiResult] = useState(null);
  const itemsPerPage = 8;

  // Filter berdasarkan kategori dan search
  const filteredList =
    selectedCategory === "ALL"
      ? list.filter((item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : list
          .filter(
            (item) =>
              item.category.toLowerCase() ===
              selectedCategory.toLowerCase()
          )
          .filter((item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase())
          );

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredList.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);

  useEffect(() => {
    dispatch(fetchComponents())
      .unwrap()
      .then(() => {
        toast.success("Components loaded!", {
          style: { borderLeft: "4px solid #22c55e" }
        });
      })
      .catch(() => {
        toast.error("Failed to load components!", {
          style: { borderLeft: "4px solid #ef4444" }
        });
      });
  }, [dispatch]);

  // Debug: Log components untuk cek kategori
  useEffect(() => {
    if (list.length > 0) {
      console.log("=== COMPONENTS DEBUG ===");
      console.log("Total components:", list.length);
      console.log("All components:", list);
      const categories = [...new Set(list.map(item => item.category))];
      console.log("Categories found in DB:", categories);
      console.log("Each category with exact spelling:");
      categories.forEach(cat => {
        const count = list.filter(item => item.category === cat).length;
        console.log(`  "${cat}" → ${count} items`);
      });
    }
  }, [list]);

  // AI Recommendation Generator (fake but looks smart)
  const generateAI = () => {
    if (list.length === 0) {
      toast.error("No components available", {
        style: { borderLeft: "4px solid #ef4444" }
      });
      return;
    }
    const randomItem = list[Math.floor(Math.random() * list.length)];
    setAiResult(randomItem);
    toast.success("AI Recommendation Generated!", {
      style: { borderLeft: "4px solid #9333ea" }
    });
  };

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Build Your Dream PC
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
            Explore thousands of components, get AI recommendations, and build your perfect setup. 
            All in one place.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button 
              onClick={() => navigate("/builder")}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-500 hover:scale-105 transition duration-300 shadow-md"
            >
              🚀 Start Building
            </button>
            <button 
              onClick={generateAI}
              className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-500 hover:scale-105 transition duration-300 shadow-md"
            >
              ⚡ AI Recommendation
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-6">

          {/* SEARCH BAR */}
          <div className="mb-10">
            <input
              type="text"
              placeholder="🔍 Search components..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-6 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            />
          </div>

          {/* AI RESULT */}
          {aiResult && (
            <div className="mb-10 bg-white shadow-lg rounded-2xl p-8 border-l-4 border-purple-600">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                ⚡ Recommended For You
              </h2>
              <div className="flex gap-6 items-start">
                <div className="h-40 w-40 flex-shrink-0 flex items-center justify-center bg-gray-100 rounded-lg">
                  <img
                    src={aiResult.imageUrl || "https://via.placeholder.com/300"}
                    alt={aiResult.name}
                    className="h-36 object-contain"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {aiResult.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2 capitalize">
                    {aiResult.category}
                  </p>
                  <p className="text-2xl font-bold text-blue-600 mb-4">
                    Rp {Number(aiResult.price).toLocaleString("id-ID")}
                  </p>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-500 transition">
                    Add to Build
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* CATEGORY FILTER */}
          <div className="mb-10 flex flex-wrap gap-2">
            <button
              onClick={() => {
                setSelectedCategory("ALL");
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === "ALL"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-gray-400"
              }`}
            >
              All Products
            </button>
            {["processor", "motherboard", "ram", "vga", "ssd", "powersupply", "cooler", "fan", "casing"].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-700 border border-gray-300 hover:border-gray-400"
                  }`}
                >
                  {cat === "powersupply"
                    ? "PSU"
                    : cat === "vga"
                    ? "Graphics Card"
                    : cat === "cooler"
                    ? "Cooler"
                    : cat}
                </button>
              )
            )}
          </div>

          {/* PRODUCT GRID */}
          {filteredList.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                {currentItems.map((comp) => (
                  <div
                    key={comp.id}
                    className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-5 flex flex-col"
                  >
                    <div className="h-40 flex items-center justify-center bg-gray-100 rounded-lg mb-4">
                      <img
                        src={comp.imageUrl || "https://via.placeholder.com/300"}
                        alt={comp.name}
                        className="h-36 object-contain"
                      />
                    </div>

                    <h3 className="font-semibold text-gray-800 mt-2 line-clamp-2 text-sm">
                      {comp.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2 capitalize">
                      {comp.category}
                    </p>

                    <div className="flex items-center mt-3 text-yellow-400 text-sm">
                      ⭐⭐⭐⭐⭐
                      <span className="text-gray-400 ml-2 text-xs">5.0</span>
                    </div>

                    <p className="text-xl font-bold text-blue-600 mt-4">
                      Rp {Number(comp.price).toLocaleString("id-ID")}
                    </p>

                    <button className="mt-auto bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-500 transition font-semibold text-sm">
                      Add to Build
                    </button>
                  </div>
                ))}
              </div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-12">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (number) => (
                      <button
                        key={number}
                        onClick={() => {
                          setCurrentPage(number);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`px-4 py-2 rounded-lg font-medium transition ${
                          currentPage === number
                            ? "bg-blue-600 text-white"
                            : "bg-white text-gray-700 border border-gray-300 hover:border-gray-400"
                        }`}
                      >
                        {number}
                      </button>
                    )
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl shadow-md">
              <p className="text-2xl font-bold text-gray-600 mb-2">
                No components found
              </p>
              <p className="text-gray-500">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default HomePage;
