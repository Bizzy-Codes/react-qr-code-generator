import React, { useRef, useState, useEffect } from "react";
import QRCode from "react-qr-code";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [text, setText] = useState("");
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [darkMode, setDarkMode] = useState(false);
  const qrWrapperRef = useRef(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const downloadSVG = () => {
    const svg = qrWrapperRef.current.querySelector("svg");
    const serializer = new XMLSerializer();
    let svgString = serializer.serializeToString(svg);
    if (!svgString.includes("http://www.w3.org/2000/svg")) {
      svgString = svgString.replace(
        /^<svg/,
        '<svg xmlns="http://www.w3.org/2000/svg"'
      );
    }
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "qr-code.svg";
    link.click();
    toast.success("✅ SVG downloaded!");
  };

  const downloadPNG = () => {
    const svg = qrWrapperRef.current.querySelector("svg");
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);
    const canvas = document.createElement("canvas");
    const img = new Image();
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, size, size);
      const pngUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = "qr-code.png";
      link.click();
      URL.revokeObjectURL(url);
      toast.success("✅ PNG downloaded!");
    };
    img.src = url;
  };

  const copyText = () => {
    navigator.clipboard.writeText(text);
    toast.success("✅ Text copied!");
  };

  return (
    <div
      className={`flex items-center justify-center min-h-screen transition-all duration-500 ${
        darkMode ? "bg-gray-900" : "bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400"
      }`}
    >
      <div className="absolute top-6 right-6">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-lg bg-white/20 dark:bg-gray-800 hover:scale-105 transition-transform"
        >
          {darkMode ? "🌞 Light" : "🌙 Dark"}
        </button>
      </div>

      <div className="glass-card p-8 w-full max-w-md mx-4 text-white text-center">
        <h1 className="text-3xl font-bold mb-6">QR Code Generator</h1>

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text or URL"
          className="w-full p-3 rounded-xl border border-white/30 bg-white/10 text-white placeholder-gray-200 focus:ring-2 focus:outline-none mb-4"
        />

        <div className="mb-4">
          <label className="text-sm font-medium">Size: {size}px</label>
          <input
            type="range"
            min="128"
            max="512"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="w-full accent-pink-500"
          />
        </div>

        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <label className="text-sm block mb-1">Foreground</label>
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="w-full h-10 rounded"
            />
          </div>
          <div className="flex-1">
            <label className="text-sm block mb-1">Background</label>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="w-full h-10 rounded"
            />
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <button
            onClick={downloadSVG}
            className="px-5 py-2.5 bg-white text-indigo-700 font-semibold rounded-xl hover:bg-gray-200 transition"
          >
            Download SVG
          </button>
          <button
            onClick={downloadPNG}
            className="px-5 py-2.5 bg-white text-green-700 font-semibold rounded-xl hover:bg-gray-200 transition"
          >
            Download PNG
          </button>
          <button
            onClick={copyText}
            className="px-5 py-2.5 bg-white text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition"
          >
            Copy Text
          </button>
        </div>

        <div className="p-6 rounded-2xl shadow-2xl border border-white/20 bg-white/10 inline-block">
          <div ref={qrWrapperRef}>
            <QRCode value={text || " "} size={size} fgColor={fgColor} bgColor={bgColor} />
          </div>
        </div>

        <footer className="text-xs text-gray-200 mt-6">
          Made with ❤️ by Blossom
        </footer>
      </div>

      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
    </div>
  );
}
