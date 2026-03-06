"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import SignatureCanvas from "react-signature-canvas";
import { Eraser, Download, RotateCcw, Palette } from "lucide-react";

const COLORS = [
    "#0F0F0F", // Black
    "#5A2EA6", // Purple
    "#FF6A00", // Orange
    "#FFD84D", // Yellow
    "#4DA8FF", // Blue
    "#25D366"  // Green
];

export function InteractiveCanvas() {
    const canvasRef = useRef<any>(null);
    const [color, setColor] = useState(COLORS[0]);
    const [brushSize, setBrushSize] = useState(3);
    const [isErasing, setIsErasing] = useState(false);

    const handleClear = () => {
        canvasRef.current?.clear();
    };

    const handleDownload = () => {
        if (canvasRef.current?.isEmpty()) {
            alert("Please draw something first!");
            return;
        }
        const dataURL = canvasRef.current?.getTrimmedCanvas().toDataURL("image/png");
        const link = document.createElement("a");
        link.href = dataURL;
        link.download = "my-creation.png";
        link.click();
    };

    return (
        <section id="canvas" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-paint-yellow/20 mb-6">
                        <Palette className="w-4 h-4 text-midnight-black" />
                        <span className="text-sm font-bold text-midnight-black uppercase tracking-wider">Try Your Creativity</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-6">
                        Interactive Drawing Board
                    </h2>
                    <p className="text-lg text-midnight-black/70">
                        Express yourself right here on the website. Use the tools below to create a masterpiece and download it!
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto bg-soft-cream p-4 md:p-8 rounded-3xl shadow-xl border border-soft-grey"
                >
                    {/* Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl shadow-sm border border-soft-grey/50">

                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-midnight-black/70 uppercase">Colors</span>
                            <div className="flex gap-2">
                                {COLORS.map((c) => (
                                    <button
                                        key={c}
                                        onClick={() => { setColor(c); setIsErasing(false); }}
                                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${color === c && !isErasing ? 'border-midnight-black scale-110' : 'border-transparent'}`}
                                        style={{ backgroundColor: c }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-midnight-black/70 uppercase">Size</span>
                                <input
                                    type="range"
                                    min="1"
                                    max="20"
                                    value={brushSize}
                                    onChange={(e) => setBrushSize(parseInt(e.target.value))}
                                    className="w-24 accent-deep-purple"
                                />
                            </div>

                            <div className="h-8 w-px bg-soft-grey mx-2 hidden sm:block"></div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setIsErasing(!isErasing)}
                                    className={`p-2 rounded-xl flex items-center gap-2 font-medium transition-colors ${isErasing ? 'bg-deep-purple text-white' : 'bg-soft-cream hover:bg-soft-grey text-midnight-black'}`}
                                >
                                    <Eraser className="w-5 h-5" />
                                    <span className="hidden sm:inline">Eraser</span>
                                </button>

                                <button
                                    onClick={handleClear}
                                    className="p-2 rounded-xl bg-soft-cream hover:bg-soft-grey text-midnight-black flex items-center gap-2 font-medium transition-colors"
                                    title="Clear Canvas"
                                >
                                    <RotateCcw className="w-5 h-5" />
                                </button>

                                <button
                                    onClick={handleDownload}
                                    className="p-2 rounded-xl bg-creative-orange text-white hover:bg-creative-orange/90 flex items-center gap-2 font-medium transition-colors"
                                >
                                    <Download className="w-5 h-5" />
                                    <span className="hidden sm:inline">Download</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Canvas Area */}
                    <div className="bg-white rounded-2xl overflow-hidden shadow-inner border border-soft-grey cursor-crosshair h-[400px] w-full relative">
                        {/* We style the canvas inline to fit the parent container perfectly */}
                        <div className="absolute inset-0">
                            <SignatureCanvas
                                ref={canvasRef}
                                penColor={isErasing ? "#ffffff" : color}
                                minWidth={brushSize * 0.5}
                                maxWidth={brushSize * 1.5}
                                dotSize={brushSize}
                                velocityFilterWeight={0.7}
                                canvasProps={{
                                    className: "w-full h-full"
                                }}
                            />
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
