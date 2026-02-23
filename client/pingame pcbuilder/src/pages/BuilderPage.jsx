import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchComponents } from "../store/slices/componentSlice";
import Navbar from "../components/Navbar";
import { useEffect } from "react";

function BuilderPage() {
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.components);
  const [selectedComponents, setSelectedComponents] = useState({});
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    dispatch(fetchComponents());
  }, [dispatch]);

  const categories = [
    "processor",
    "motherboard",
    "ram",
    "vga",
    "ssd",
    "powersupply",
    "cooler",
    "fan",
    "casing",
  ];

  const calculateTotal = () => {
    const total = Object.values(selectedComponents).reduce(
      (sum, comp) => sum + (comp?.price || 0),
      0
    );
    setTotalPrice(total);
  };

  const handleSelectComponent = (category, component) => {
    setSelectedComponents({
      ...selectedComponents,
      [category]: component,
    });
    toast.success(`${component.name} added!`, {
      style: { borderLeft: "4px solid #22c55e" },
    });
    setTimeout(calculateTotal, 100);
  };

  const handleRemoveComponent = (category) => {
    const newSelected = { ...selectedComponents };
    delete newSelected[category];
    setSelectedComponents(newSelected);
    toast.info(`${category} removed!`, {
      style: { borderLeft: "4px solid #3b82f6" },
    });
    setTimeout(calculateTotal, 100);
  };

  return (
    <>
      <Navbar />
      <div className="bg-gray-50 min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            🚀 Build Your Dream PC
          </h1>
          <p className="text-gray-600 text-lg mb-10">
            Select components from each category and we'll calculate your total.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT: COMPONENT SELECTION */}
            <div className="lg:col-span-2">
              {categories.map((category) => (
                <div key={category} className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6 capitalize">
                    {category === "vga"
                      ? "Graphics Card (VGA)"
                      : category === "powersupply"
                      ? "Power Supply"
                      : category === "cooler"
                      ? "CPU Cooler"
                      : category === "casing"
                      ? "Computer Case"
                      : category}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {list
                      .filter((item) => item.category === category)
                      .map((comp) => (
                        <div
                          key={comp.id}
                          className={`bg-white rounded-xl p-4 cursor-pointer transition duration-300 ${
                            selectedComponents[category]?.id === comp.id
                              ? "ring-2 ring-blue-600 shadow-lg"
                              : "shadow-md hover:shadow-lg"
                          }`}
                          onClick={() => handleSelectComponent(category, comp)}
                        >
                          <div className="h-32 flex items-center justify-center mb-3">
                            <img
                              src={comp.imageUrl || "https://via.placeholder.com/300"}
                              alt={comp.name}
                              className="h-28 object-contain"
                            />
                          </div>
                          <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
                            {comp.name}
                          </h3>
                          <p className="text-blue-600 font-bold mt-2">
                            Rp {Number(comp.price).toLocaleString("id-ID")}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT: BUILD SUMMARY */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Build Summary
                </h2>

                <div className="space-y-4 mb-8 max-h-96 overflow-y-auto">
                  {Object.entries(selectedComponents).map(
                    ([category, comp]) => (
                      <div
                        key={category}
                        className="border-b pb-4 flex justify-between items-start"
                      >
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 uppercase font-semibold">
                            {category}
                          </p>
                          <p className="font-semibold text-gray-800 text-sm line-clamp-1">
                            {comp.name}
                          </p>
                          <p className="text-blue-600 font-bold">
                            Rp {Number(comp.price).toLocaleString("id-ID")}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveComponent(category)}
                          className="text-red-500 hover:text-red-700 ml-2 text-lg"
                        >
                          ×
                        </button>
                      </div>
                    )
                  )}
                </div>

                <div className="border-t-2 pt-6">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-lg font-bold text-gray-800">
                      Total Price:
                    </span>
                    <span className="text-3xl font-bold text-blue-600">
                      Rp {Number(totalPrice).toLocaleString("id-ID")}
                    </span>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-500 transition">
                    Save Build
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BuilderPage;
