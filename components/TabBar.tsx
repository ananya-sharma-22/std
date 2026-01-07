"use client"

export default function TabBar({ activeTab, setActiveTab }: any) {
    return (
      <div className="flex border-b mb-4">
        {["style", "fabric", "details"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 border-b-2 text-sm font-medium
              ${activeTab === tab
                ? "border-[#0A4D3C] text-[#0A4D3C]"
                : "border-transparent text-gray-500"}`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>
    )
  }
  