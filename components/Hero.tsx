export default function Hero() {
  return (
    <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-6 md:grid-cols-[260px_1fr_300px]">
      
      {/* Left Panel */}
      <aside className="space-y-4 rounded-xl border bg-white p-4">
        <h3 className="font-semibold">Design Studio</h3>
        <p className="text-sm text-gray-500">Customize every detail</p>

        <div className="space-y-3">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4" />
            <span className="text-sm">Premium Lining (+ ₹899)</span>
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4" />
            <span className="text-sm">Gold-Plated Buttons (+ ₹599)</span>
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4" />
            <span className="text-sm">Hand Embroidery (+ ₹2499)</span>
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4" defaultChecked />
            <span className="text-sm">Decorative Tassels (+ ₹399)</span>
          </label>
        </div>
      </aside>

      {/* Center Preview */}
      <section className="flex flex-col items-center justify-center rounded-xl bg-neutral-50 p-6">
        <div className="mb-4 rounded-full bg-white px-4 py-1 text-sm shadow">
          Fabric: Chanderi
        </div>

        <div className="h-[420px] w-[300px] rounded-xl bg-gray-300" />

        <p className="mt-4 text-sm text-gray-500">Preview Area</p>
      </section>

      {/* Right Panel */}
      <aside className="space-y-3 rounded-xl border bg-white p-4 text-sm">
        <h3 className="font-semibold">Fit & Finalize</h3>
        <p className="text-gray-500">Perfect measurements, perfect fit</p>

        {[
          ["Chest", "38 in"],
          ["Waist", "32 in"],
          ["Shoulder", "16 in"],
          ["Sleeve", "24 in"],
          ["Length", "42 in"],
          ["Neck", "15 in"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <span>{k}</span>
            <span>{v}</span>
          </div>
        ))}
      </aside>

    </main>
  )
}
