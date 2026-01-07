"use client"
import { useState } from "react"

export default function StyleTab() {
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null)

  const styles = [
    {
      id: "Lehanga",
      name: "Lehanga",
      desc: "Formal traditional",
      img: "/Lehanga.jpg",
    },
    {
      id: "Gown",
      name: "Gown",
      desc: "Designer Wear",
      img: "/Gown.jpg",
    },
    {
      id: "kurti",
      name: "Kurti",
      desc: "Classic Indian tunic",
      popular: true,
      img: "/kurti.jpg",
    },
    {
      id: "Indo-Western",
      name: "Indo Western",
      desc: "Formal traditional coat",
      img: "/Indo-western.jpg",
    },
    {
      id: "saree-blouse",
      name: "Saree Blouse",
      desc: "Elegant blouse design",
      img: "/Saree.jpg",
    },
    {
      id: "Suit-Stiching",
      name: "Suit Stiching",
      desc: "Royal knee-length coat",
      img: "/Suit-Stiching.png",
    },
    {
      id: "One-Piece",
      name: "One-Piece",
      desc: "Contemporary classic",
      img: "/Onepiece.jpg",
    },
  ]

  return (
    <div className="style-list">
      {styles.map(style => {
        const isSelected = selectedStyle === style.id

        return (
          <div
            key={style.id}
            onClick={() => setSelectedStyle(style.id)}
            className={`style-card ${isSelected ? "selected" : ""}`}
          >
            <div className="style-left">
              <div className="image-wrapper">
                <img src={style.img} alt={style.name} />

                {isSelected && (
                  <div className="check-overlay">✓</div>
                )}
              </div>

              <div className="style-text">
                <div className="style-title">
                  {style.name}
                  {style.popular && (
                    <span className="badge">Popular</span>
                  )}
                </div>
                <div className="style-desc">{style.desc}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
