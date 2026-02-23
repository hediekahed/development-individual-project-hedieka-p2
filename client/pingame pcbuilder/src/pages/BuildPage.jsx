import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchBuilds, createBuild } from "../store/slices/buildSlice";
import { fetchComponents } from "../store/slices/componentSlice";
import { addComponent } from "../store/slices/buildSlice";
import Navbar from "../components/Navbar";

function BuildPage() {
  const dispatch = useDispatch();
  const { builds } = useSelector((state) => state.builds);
  const { list } = useSelector((state) => state.components);

  useEffect(() => {
    dispatch(fetchBuilds());
    dispatch(fetchComponents());
  }, []);

  const handleCreateBuild = () => {
    dispatch(createBuild({ name: "My Gaming PC" }));
    toast.success("Build created!", {
      style: { borderLeft: "4px solid #22c55e" }
    });
  };

  const handleAddComponent = (buildId, compName) => {
    dispatch(addComponent({ buildId, componentId: Math.random() }));
    toast.success(`${compName} added to build!`, {
      style: { borderLeft: "4px solid #22c55e" }
    });
  };

  return (
    <>
      <Navbar />
      <div className="bg-black min-h-screen p-8">
        <h2 className="text-5xl font-black text-white mb-8 uppercase tracking-widest border-l-4 border-green-400 pl-4">
          🎮 MY BUILDS
        </h2>
        
        <button 
          onClick={handleCreateBuild}
          className="bg-black text-white text-lg font-black uppercase px-8 py-4 border-4 border-white hover:bg-white hover:text-black transition duration-100 mb-8"
        >
          + CREATE NEW BUILD
        </button>

        <div className="space-y-8">
          {builds.map((build) => (
            <div key={build.id} className="bg-white border-4 border-black p-8 shadow-xl">
              <h3 className="text-3xl text-black font-black mb-4 uppercase tracking-wide">{build.name}</h3>
              <div className="border-2 border-black p-4 mb-6 bg-gray-100">
                <p className="text-black font-black text-2xl">TOTAL: <span className="text-green-500">Rp {build.totalPrice || 0}</span></p>
              </div>

              <h4 className="text-xl font-black text-black mb-6 uppercase">SELECT COMPONENT</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {list.map((comp) => (
                  <button
                    key={comp.id}
                    onClick={() => handleAddComponent(build.id, comp.name)}
                    className="bg-green-400 text-black px-4 py-3 border-3 border-black font-bold uppercase text-sm hover:bg-green-500 transition duration-100 hover:shadow-lg"
                  >
                    {comp.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default BuildPage;
