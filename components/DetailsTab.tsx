"use client"
import { useState } from "react"

export default function DetailsTab() {
  const [selected, setSelected] = useState<string[]>([])

  const items = [
    {
      id: "lining",
      title: "Premium Lining",
      desc: "Soft satin lining for comfort",
      price: 899,
      tag: "Recommended",
    },
    {
      id: "buttons",
      title: "Gold-Plated Buttons",
      desc: "Elegant metallic buttons",
      price: 599,
    },
    {
      id: "embroidery",
      title: "Hand Embroidery",
      desc: "Traditional zari work",
      price: 2499,
      tag: "Premium",
    },
    {
      id: "tassels",
      title: "Decorative Tassels",
      desc: "Handmade silk tassels",
      price: 399,
    },
    {
      id: "pocket",
      title: "Matching Pocket Square",
      desc: "Coordinated accessory",
      price: 299,
    },
    {
      id: "collar",
      title: "Contrast Collar",
      desc: "Designer collar accent",
      price: 799,
    },
  ]

  const toggle = (id: string) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="details-list">
      {items.map(item => {
        const checked = selected.includes(item.id)

        return (
          <div
            key={item.id}
            className={`details-card ${checked ? "checked" : ""}`}
            onClick={() => toggle(item.id)}
          >
            <div className="details-left">
              <div className={`details-checkbox ${checked ? "checked" : ""}`}>
                {checked && "✓"}
              </div>

              <div>
                <div className="details-title-row">
                  <span className="details-title">{item.title}</span>

                  {item.tag && (
                    <span
                      className={`details-tag ${item.tag.toLowerCase()}`}
                    >
                      {item.tag}
                    </span>
                  )}
                </div>

                <div className="details-desc">{item.desc}</div>
              </div>
            </div>

            <div className="details-price">+₹{item.price}</div>
          </div>
        )
      })}
    </div>
  )
}
