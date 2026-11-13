"use client";
import "./MenuList.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useApp, API } from "../lib/ctx";
// 👉 DEMO MODE: shows the 8 sample foods below.
//    Set to false later to load the foods added from the admin dashboard (API).
const USE_DEMO = true;
const demo = [
  {
    id: 1,
    name: "Grilled Beef Tibs",
    nameAm: "የተጠበሰ ጥብስ",
    description: "Tender grilled beef served with fresh vegetables and rice.",
    descAm: "የተጠበሰ የበሬ ስጋ ከአትክልትና ሩዝ ጋር።",
    price: 420,
    category: "Main",
  },
  {
    id: 2,
    name: "Doro Wat",
    nameAm: "ዶሮ ወጥ",
    description: "Spicy chicken stew with a boiled egg, served with injera.",
    descAm: "ቅመም የበዛበት የዶሮ ወጥ ከእንቁላል ጋር በእንጀራ።",
    price: 380,
    category: "Main",
  },
  {
    id: 3,
    name: "Special Kitfo",
    nameAm: "ልዩ ክትፎ",
    description:
      "Minced beef seasoned with spiced butter and chili, with cheese.",
    descAm: "በቅቤና ሚጥሚጣ የተዘጋጀ የተከተፈ ስጋ ከአይብ ጋር።",
    price: 450,
    category: "Main",
  },
  {
    id: 4,
    name: "Firfir",
    nameAm: "ፍርፍር",
    description: "Shredded injera simmered in a rich berbere sauce.",
    descAm: "በበርበሬ ወጥ የተሰራ የእንጀራ ፍርፍር።",
    price: 220,
    category: "Breakfast",
  },
  {
    id: 5,
    name: "Jimma Coffee",
    nameAm: "የጅማ ቡና",
    description: "Freshly roasted Jimma coffee, served traditionally.",
    descAm: "አዲስ የተቆላ የጅማ ቡና።",
    price: 45,
    category: "Drinks",
  },
  {
    id: 6,
    name: "Macchiato",
    nameAm: "ማኪያቶ",
    description: "Smooth espresso topped with a touch of creamy milk.",
    descAm: "ለስላሳ ወተት ያለው ጣፋጭ ማኪያቶ።",
    price: 60,
    category: "Drinks",
  },
  {
    id: 7,
    name: "Fresh Fruit Juice",
    nameAm: "ፍሬሽ ጁስ",
    description: "Layered avocado, mango and papaya juice.",
    descAm: "ከአቮካዶ፣ ማንጎና ፓፓያ የተሰራ ትኩስ ጁስ።",
    price: 90,
    category: "Drinks",
  },
  {
    id: 8,
    name: "Chocolate Cake",
    nameAm: "የቸኮሌት ኬክ",
    description: "Soft and rich chocolate cake, freshly baked.",
    descAm: "ለስላሳና ጣፋጭ አዲስ የተጋገረ የቸኮሌት ኬክ።",
    price: 150,
    category: "Dessert",
  },
];
export default function MenuList() {
  const { t, lang } = useApp();
  const [items, setItems] = useState(null);
  const [cat, setCat] = useState("all");
  useEffect(() => {
    if (USE_DEMO) {
      setItems(demo);
      return;
    }
    fetch(API + "/api/menu")
      .then((r) => r.json())
      .then((d) => setItems(d.length ? d : demo))
      .catch(() => setItems(demo));
  }, []);
  const L = (i, f) => {
    const s = lang === "am" ? "Am" : "";
    return (s && i[f + s]) || i[f === "name" ? "name" : "description"];
  };
  const cats = ["all", ...new Set((items || []).map((i) => i.category))];
  const shown = (items || []).filter(
    (i) => i.available !== false && (cat === "all" || i.category === cat),
  );
  return (
    <main className="mlist">
      <div className="mlist-cats">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`btn ${cat === c ? "btn-gold" : "btn-ring"}`}
          >
            {c === "all" ? t("all") : c}
          </button>
        ))}
      </div>
      {!items ? (
        <p className="mlist-msg">…</p>
      ) : !shown.length ? (
        <p className="mlist-msg">{t("empty")}</p>
      ) : (
        <div className="mlist-grid" key={cat}>
          {shown.map((i, n) => (
            <div
              key={i.id}
              className="card mitem"
              style={{ animationDelay: `${n * 70}ms` }}
            >
              <div className="mitem-img">
                <img src={i.imageUrl || "/images/food.jpg"} alt={i.name} />
              </div>
              <div className="mitem-body">
                <h3 className="serif">{L(i, "name")}</h3>
                <p className="mitem-desc">{L(i, "desc")}</p>
                <span className="mitem-price">
                  {i.price} {t("etb")}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mlist-back">
        <Link href="/" className="btn btn-ring">
          ← {t("back")}
        </Link>
      </div>
    </main>
  );
}
