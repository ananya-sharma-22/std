"use client"

import { useState } from "react"
import TabBar from "./TabBar"
import StyleTab from "./StyleTab"
import FabricTab from "./FabricTab"
import DetailsTab from "./DetailsTab"

export default function LeftPanel() {
  const [activeTab, setActiveTab] =
    useState<"style" | "fabric" | "details">("style")

  return (
    <aside className="left-panel p-4">
      <div className="px-5 pt-6">
        <h1 className="flex items-center gap-2 text-3xl font-semibold text-[#0A4D3C]">
          <span className="text-[#0A4D3C]">✦</span>
          Design Studio
        </h1>

        <p className="mt-1 text-gray-500 text-lg">
          Customize every detail
        </p>
      </div>

      {/* TABS */}
      <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* CONTENT */}
      {activeTab === "style" && <StyleTab />}
      {activeTab === "fabric" && <FabricTab />}
      {activeTab === "details" && <DetailsTab />}
    </aside>
  )
}
