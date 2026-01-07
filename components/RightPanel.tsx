"use client"

import { useState } from "react"
import { Upload, Ruler, ShoppingBag } from "lucide-react"

type Unit = "in" | "cm"

export default function Page() {
  const [unit, setUnit] = useState<Unit>("in")

  const fields = [
    { label: "Chest", hint: "Measure around the fullest part", value: 38 },
    { label: "Waist", hint: "Measure around natural waistline", value: 32 },
    { label: "Shoulder", hint: "Measure across shoulders", value: 16 },
    { label: "Sleeve", hint: "Measure from shoulder to wrist", value: 24 },
    { label: "Length", hint: "Measure from neck to desired length", value: 42 },
    { label: "Neck", hint: "Measure around the neck base", value: 15 },
  ]

  return (
    <main className="min-h-screen bg-[#faf8f3] p-6 flex justify-center font-sans">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-sm p-6">

        {/* Header */}
        <div className="mb-6">
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <Ruler size={20} /> Fit & Finalize
          </h1>
          <p className="text-sm text-gray-500">Perfect measurements, perfect fit</p>
        </div>

        {/* Unit Toggle */}
        <div className="relative mb-6 flex rounded-full bg-[#e7e3d8] p-1">
          <div
            className={`absolute top-1 left-1 h-9 w-1/2 rounded-full bg-white shadow-sm transition-transform duration-300 ${
              unit === "cm" ? "translate-x-full" : ""
            }`}
          />

          <button
            onClick={() => setUnit("in")}
            className="relative z-10 flex-1 py-2 text-sm font-medium"
          >
            Inches
          </button>

          <button
            onClick={() => setUnit("cm")}
            className="relative z-10 flex-1 py-2 text-sm font-medium"
          >
            Centimeters
          </button>
        </div>

        {/* AI Assisted */}
        <div className="mb-6 rounded-xl border border-[#f1e6b8] bg-[#fffbea] p-4">
          <h3 className="font-medium mb-1">⚡ AI-Assisted Measurement</h3>
          <p className="text-sm text-gray-600 mb-3">
            Upload a full-body photo for instant measurement estimation
          </p>
          <button className="flex w-full items-center justify-center gap-2 rounded-lg border bg-white py-2 font-medium">
            <Upload size={18} />
            Upload Photo for AI Estimation
          </button>
        </div>

        {/* Manual Measurements */}
        <h3 className="mb-4 text-lg font-semibold">Manual Measurements</h3>

        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
          {fields.map((field) => (
            <div key={field.label}>
              <label className="block text-sm font-semibold mb-2">
                {field.label}
              </label>

              {/* Single input bubble */}
              <div className="flex items-center h-12 rounded-xl border border-[#dedad0] bg-white px-4 focus-within:ring-4 focus-within:ring-[#edeadf]">
                <input
                  type="number"
                  defaultValue={field.value}
                  className="flex-1 bg-transparent text-base font-medium outline-none"
                />
                <span className="ml-3 text-sm text-gray-400">
                  {unit}
                </span>
              </div>

              <p className="mt-2 text-xs text-gray-500">
                {field.hint}
              </p>
            </div>
          ))}
        </div>
        {/* Order Summary Section */}
        <div className="p-6 bg-[#FDFCF0]">
          <h3 className="flex items-center gap-2 text-xl font-serif font-bold text-[#2D3926] mb-6">
            <span className="text-teal-700">✦</span> Order Summary
          </h3>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Base Style</span>
              <span className="font-bold text-[#2D3926]"></span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Style Price</span>
              <span className="font-bold text-[#2D3926]">₹</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Fabric</span>
              <span className="font-bold text-[#2D3926]"></span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Fabric Price</span>
              <span className="font-bold text-[#2D3926]">₹</span>
            </div>
            
            <div className="py-2">
              <p className="text-xs font-bold text-gray-800 mb-2 uppercase tracking-tighter">Add-ons (1)</p>
              <div className="flex justify-between">
                <span className="text-gray-600">Tassels</span>
                <span className="font-bold text-[#2D3926]">₹</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-bold text-[#2D3926]">₹</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax (GST 18%)</span>
                <span className="font-bold text-[#2D3926]">₹</span>
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center">
              <span className="text-2xl font-serif font-black text-[#2D3926]">Total</span>
              <span className="text-2xl font-serif font-black text-[#0A4D3C]">₹</span>
            </div>
          </div>

        {/* Add to cart */}
        <button className="mt-8 w-full bg-[#0A4D3C] text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2">
          <ShoppingBag size={18} />
          Add to Cart
        </button>
        <p className="text-center text-[11px] text-gray-400 mt-4 leading-relaxed">
            Free alterations within 30 days • 100% satisfaction guaranteed
          </p>
          </div>

      </section>
    </main>
  )
}
