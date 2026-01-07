export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-12">
      <div className="ml-auto w-full max-w-sm rounded-xl border bg-white p-6">
        <h3 className="mb-4 font-semibold">Order Summary</h3>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Base Style</span>
            <span>Saree</span>
          </div>
          <div className="flex justify-between">
            <span>Fabric</span>
            <span>Chanderi</span>
          </div>
          <div className="flex justify-between">
            <span>Add-ons</span>
            <span>₹399</span>
          </div>
        </div>

        <hr className="my-4" />

        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span className="text-emerald-700">₹9,008</span>
        </div>

        <button className="mt-4 w-full rounded-lg bg-emerald-700 py-3 text-white">
          Add to Cart
        </button>
      </div>
    </section>
  )
}
