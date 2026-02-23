import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { aiRecommend } from "../store/slices/buildSlice";
import Navbar from "../components/Navbar";

function AIPage() {
  const dispatch = useDispatch();
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAI = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a description!", {
        style: { borderLeft: "4px solid #ef4444" }
      });
      return;
    }

    setLoading(true);
    try {
      const response = await dispatch(aiRecommend(prompt));
      setResult(response.payload.recommendation);
      toast.success("Recommendation generated!", {
        style: { borderLeft: "4px solid #22c55e" }
      });
    } catch (error) {
      toast.error("Error generating recommendation", {
        style: { borderLeft: "4px solid #ef4444" }
      });
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <div className="bg-black min-h-screen p-8">
        <h2 className="text-5xl font-black text-white mb-12 uppercase tracking-widest border-l-4 border-green-400 pl-4">
          🤖 AI RECOMMENDATION
        </h2>

        <div className="max-w-3xl mx-auto bg-white border-4 border-black p-8 shadow-xl">
          <label className="text-xl font-black uppercase text-black mb-4 block">
            DESCRIBE YOUR IDEAL BUILD
          </label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Budget: $2000, Gaming at 4K, Also for video editing..."
            className="w-full p-4 bg-black text-white border-3 border-black text-lg font-bold uppercase focus:outline-none focus:ring-2 focus:ring-green-400 resize-none h-40"
          />
          
          <button 
            onClick={handleAI}
            disabled={loading}
            className="mt-6 bg-green-400 text-black text-xl font-black uppercase px-8 py-4 border-4 border-black hover:bg-green-500 transition duration-100 disabled:opacity-50 w-full"
          >
            {loading ? "⏳ GENERATING..." : "⚡ GENERATE BUILD"}
          </button>

          {result && (
            <div className="mt-8 bg-black border-4 border-black p-6">
              <h4 className="text-green-400 font-black text-2xl mb-4 uppercase">📋 RECOMMENDATION:</h4>
              <pre className="text-white font-mono text-sm whitespace-pre-wrap">{result}</pre>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default AIPage;
