const fabrics = [
    {
      id: 1,
      name: "Pure Silk",
      color: "Golden",
      price: "₹5,999",
      desc: "Smooth, lustrous finish",
      premium: true,
      img: "/puresilk.jpg",
    },
    {
      id: 2,
      name: "Velvet",
      color: "Royal Purple",
      price: "₹7,499",
      desc: "Soft, rich pile",
      premium: true,
      img: "/velvet.jpg",
    },
    {
      id: 3,
      name: "Silk Blend",
      color: "Rose Pink",
      price: "₹4,999",
      desc: "Elegant drape",
      img: "/silk.jpg",
    },
    {
      id: 4,
      name: "Cotton Silk",
      color: "Ivory",
      price: "₹3,499",
      desc: "Breathable, comfortable",
      img: "/cottensilk.jpg",
    },
    {
      id: 5,
      name: "Brocade",
      color: "Emerald",
      price: "₹8,999",
      desc: "Intricate woven patterns",
      premium: true,
      img: "/brocade.jpg",
    },
    {
      id: 6,
      name: "Chanderi",
      color: "Champagne",
      price: "₹4,499",
      desc: "Light, airy weave",
      img: "/chanderi.jpg",
    },
  ]
  
  
  export default function FabricTab() {
    return (
      <div className="grid grid-cols-2 gap-5 px-5 py-6">
        {fabrics.map(fabric => (
          <div
            key={fabric.id}
            className="rounded-2xl bg-white shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="relative">
              <img
                src={fabric.img}
                alt={fabric.name}
                className="relative w-full aspect-square overflow-hidden"

              />
  
              {fabric.premium && (
                <span className="absolute top-3 left-3 bg-[#F5C542] text-black text-sm font-medium px-3 py-1 rounded-full">
                  Premium
                </span>
              )}
            </div>
  
            <div className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">{fabric.name}</p>
                  <p className="text-gray-500">{fabric.color}</p>
                </div>
  
                <p className="font-semibold text-[#0A4D3C]">
                  {fabric.price}
                </p>
              </div>
  
              <p className="mt-2 text-gray-500 italic">
                {fabric.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    )
  }
  