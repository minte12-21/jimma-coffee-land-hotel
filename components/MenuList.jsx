// "use client";
// import "./MenuList.css";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { FaSearch, FaTimes } from "react-icons/fa";
// import { useApp, API } from "../lib/ctx";

// // Amharic names for the admin's categories. Any category not listed
// // here (e.g. one added later) simply shows its original name.
// const CAT_AM = {
//   Breakfast: "ቁርስ",
//   Lunch: "ምሳ",
//   Dinner: "እራት",
//   Drinks: "መጠጦች",
//   Rooms: "ክፍሎች",
//   General: "አጠቃላይ",
//   Main: "ዋና ምግብ",
//   Dessert: "ጣፋጭ",
// };

// // Maps a row from the backend (/api/products) to the shape this
// // component renders, so the markup and styling stay unchanged.
// function fromApi(p) {
//   return {
//     id: p.id,
//     name: p.title,
//     nameAm: p.title_am,
//     description: p.description,
//     descAm: p.description_am,
//     price: p.price,
//     category: p.category,
//     imageUrl: p.image_url,
//   };
// }

// // MySQL returns DECIMAL as "400.00" — show 400, or 400.50 if needed.
// function formatPrice(value) {
//   const n = Number(value);
//   if (Number.isNaN(n)) return value;
//   return Number.isInteger(n) ? n : n.toFixed(2);
// }

// export default function MenuList() {
//   const { t, lang } = useApp();
//   const am = lang === "am";
//   const [items, setItems] = useState(null);
//   const [cat, setCat] = useState("all");
//   const [query, setQuery] = useState("");
//   const [selected, setSelected] = useState(null);

//   useEffect(() => {
//     let alive = true;
//     // 👇 FIXED HERE: Changed from "/api/products" to "/products"
//     fetch(API + "/products", { cache: "no-store" })
//       .then((r) => {
//         if (!r.ok) throw new Error("Bad response");
//         return r.json();
//       })
//       .then((d) => {
//         if (alive) setItems(Array.isArray(d) ? d.map(fromApi) : []);
//       })
//       .catch(() => {
//         if (alive) setItems([]);
//       });
//     return () => {
//       alive = false;
//     };
//   }, []);

//   // Popup: close on Esc and lock page scroll while it is open.
//   useEffect(() => {
//     if (!selected) return;
//     const onKey = (e) => {
//       if (e.key === "Escape") setSelected(null);
//     };
//     document.addEventListener("keydown", onKey);
//     document.documentElement.classList.add("lock");
//     return () => {
//       document.removeEventListener("keydown", onKey);
//       document.documentElement.classList.remove("lock");
//     };
//   }, [selected]);

//   const L = (i, f) => {
//     const s = am ? "Am" : "";
//     return (s && i[f + s]) || i[f === "name" ? "name" : "description"];
//   };

//   // Category label: Amharic when the language is Amharic.
//   const catLabel = (c) => (am && CAT_AM[c]) || c;

//   const q = query.trim().toLowerCase();
//   const cats = ["all", ...new Set((items || []).map((i) => i.category))];
//   const shown = (items || []).filter((i) => {
//     if (cat !== "all" && i.category !== cat) return false;
//     if (!q) return true;
//     return [i.name, i.nameAm, i.description, i.descAm].some(
//       (v) => v && v.toLowerCase().includes(q),
//     );
//   });

//   const searchPlaceholder = am ? "ምናሌውን ይፈልጉ…" : "Search the menu…";
//   const noMatch = am ? "ምንም አልተገኘም።" : "No matching items.";

//   const openItem = (i) => setSelected(i);

//   return (
//     <main className="mlist">
//       <div className="msearch">
//         <FaSearch className="msearch-icon" aria-hidden="true" />
//         <input
//           type="text"
//           className="inp msearch-input"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           placeholder={searchPlaceholder}
//           aria-label={searchPlaceholder}
//         />
//         {query && (
//           <button
//             type="button"
//             className="msearch-clear"
//             onClick={() => setQuery("")}
//             aria-label={am ? "አጽዳ" : "Clear search"}
//           >
//             <FaTimes />
//           </button>
//         )}
//       </div>

//       <div className="mlist-cats">
//         {cats.map((c) => (
//           <button
//             key={c}
//             onClick={() => setCat(c)}
//             className={`btn ${cat === c ? "btn-gold" : "btn-ring"}`}
//           >
//             {c === "all" ? t("all") : catLabel(c)}
//           </button>
//         ))}
//       </div>

//       {!items ? (
//         <p className="mlist-msg">…</p>
//       ) : !shown.length ? (
//         <p className="mlist-msg">{items.length ? noMatch : t("empty")}</p>
//       ) : (
//         <div className="mlist-grid" key={cat}>
//           {shown.map((i, n) => (
//             <div
//               key={i.id}
//               className="card mitem"
//               role="button"
//               tabIndex={0}
//               onClick={() => openItem(i)}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" || e.key === " ") {
//                   e.preventDefault();
//                   openItem(i);
//                 }
//               }}
//               style={{ animationDelay: `${n * 70}ms` }}
//             >
//               <div className="mitem-img">
//                 <img src={i.imageUrl || "/images/food.jpg"} alt={i.name} />
//               </div>
//               <div className="mitem-body">
//                 <h3 className="serif">{L(i, "name")}</h3>
//                 <p className="mitem-desc">{L(i, "desc")}</p>
//                 <span className="mitem-price">
//                   {formatPrice(i.price)} {t("etb")}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       <div className="mlist-back">
//         <Link href="/" className="btn btn-ring">
//           ← {t("back")}
//         </Link>
//       </div>

//       {selected && (
//         <div className="mmodal-backdrop" onClick={() => setSelected(null)}>
//           <div
//             className="mmodal card"
//             role="dialog"
//             aria-modal="true"
//             aria-label={L(selected, "name")}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               type="button"
//               className="mmodal-close"
//               onClick={() => setSelected(null)}
//               aria-label={am ? "ዝጋ" : "Close"}
//               autoFocus
//             >
//               <FaTimes />
//             </button>
//             <div className="mmodal-img">
//               <img
//                 src={selected.imageUrl || "/images/food.jpg"}
//                 alt={selected.name}
//               />
//             </div>
//             <div className="mmodal-body">
//               <span className="mmodal-cat">{catLabel(selected.category)}</span>
//               <h3 className="serif">{L(selected, "name")}</h3>
//               <p className="mmodal-desc">{L(selected, "desc")}</p>
//               <span className="mitem-price mmodal-price">
//                 {formatPrice(selected.price)} {t("etb")}
//               </span>
//             </div>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }
"use client";
import "./MenuList.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import { useApp, API } from "../lib/ctx";

// Amharic names for the admin's categories. Any category not listed
// here (e.g. one added later) simply shows its original name.
const CAT_AM = {
  Breakfast: "ቁርስ",
  Lunch: "ምሳ",
  Dinner: "እራት",
  Drinks: "መጠጦች",
  Rooms: "ክፍሎች",
  General: "አጠቃላይ",
  Main: "ዋና ምግብ",
  Dessert: "ጣፋጭ",
};

// Maps a row from the backend (/api/products) to the shape this
// component renders, so the markup and styling stay unchanged.
function fromApi(p) {
  return {
    id: p.id,
    name: p.title,
    nameAm: p.title_am,
    description: p.description,
    descAm: p.description_am,
    price: p.price,
    category: p.category,
    imageUrl: p.image_url,
  };
}

// MySQL returns DECIMAL as "400.00" — show 400, or 400.50 if needed.
function formatPrice(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return value;
  return Number.isInteger(n) ? n : n.toFixed(2);
}

export default function MenuList() {
  const { t, lang } = useApp();
  const am = lang === "am";
  const [items, setItems] = useState(null);
  const [cat, setCat] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let alive = true;
    // 👇 FIXED HERE: Changed from "/api/products" to "/products"
    fetch(API + "/products", { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error("Bad response");
        return r.json();
      })
      .then((d) => {
        if (alive) setItems(Array.isArray(d) ? d.map(fromApi) : []);
      })
      .catch(() => {
        if (alive) setItems([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  // Popup: close on Esc and lock page scroll while it is open.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("lock");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("lock");
    };
  }, [selected]);

  const L = (i, f) => {
    const s = am ? "Am" : "";
    return (s && i[f + s]) || i[f === "name" ? "name" : "description"];
  };

  // Category label: Amharic when the language is Amharic.
  const catLabel = (c) => (am && CAT_AM[c]) || c;

  const q = query.trim().toLowerCase();
  
  // 👇 FIXED HERE: Enforced category order (All, Breakfast, Lunch, Dinner, Drinks)
  const preferredOrder = ["Breakfast", "Lunch", "Dinner", "Drinks"];
  const existing = [...new Set((items || []).map((i) => i.category))];
  const sorted = existing.sort((a, b) => {
    const indexA = preferredOrder.indexOf(a);
    const indexB = preferredOrder.indexOf(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });
  const cats = ["all", ...sorted];

  const shown = (items || []).filter((i) => {
    if (cat !== "all" && i.category !== cat) return false;
    if (!q) return true;
    return [i.name, i.nameAm, i.description, i.descAm].some(
      (v) => v && v.toLowerCase().includes(q),
    );
  });

  const searchPlaceholder = am ? "ምናሌውን ይፈልጉ…" : "Search the menu…";
  const noMatch = am ? "ምንም አልተገኘም።" : "No matching items.";

  const openItem = (i) => setSelected(i);

  return (
    <main className="mlist">
      <div className="msearch">
        <FaSearch className="msearch-icon" aria-hidden="true" />
        <input
          type="text"
          className="inp msearch-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
        />
        {query && (
          <button
            type="button"
            className="msearch-clear"
            onClick={() => setQuery("")}
            aria-label={am ? "አጽዳ" : "Clear search"}
          >
            <FaTimes />
          </button>
        )}
      </div>

      <div className="mlist-cats">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`btn ${cat === c ? "btn-gold" : "btn-ring"}`}
          >
            {c === "all" ? t("all") : catLabel(c)}
          </button>
        ))}
      </div>

      {!items ? (
        <p className="mlist-msg">…</p>
      ) : !shown.length ? (
        <p className="mlist-msg">{items.length ? noMatch : t("empty")}</p>
      ) : (
        <div className="mlist-grid" key={cat}>
          {shown.map((i, n) => (
            <div
              key={i.id}
              className="card mitem"
              role="button"
              tabIndex={0}
              onClick={() => openItem(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openItem(i);
                }
              }}
              style={{ animationDelay: `${n * 70}ms` }}
            >
              <div className="mitem-img">
                <img src={i.imageUrl || "/images/food.jpg"} alt={i.name} />
              </div>
              <div className="mitem-body">
                <h3 className="serif">{L(i, "name")}</h3>
                <p className="mitem-desc">{L(i, "desc")}</p>
                <span className="mitem-price">
                  {formatPrice(i.price)} {t("etb")}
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

      {selected && (
        <div className="mmodal-backdrop" onClick={() => setSelected(null)}>
          <div
            className="mmodal card"
            role="dialog"
            aria-modal="true"
            aria-label={L(selected, "name")}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="mmodal-close"
              onClick={() => setSelected(null)}
              aria-label={am ? "ዝጋ" : "Close"}
              autoFocus
            >
              <FaTimes />
            </button>
            <div className="mmodal-img">
              <img
                src={selected.imageUrl || "/images/food.jpg"}
                alt={selected.name}
              />
            </div>
            <div className="mmodal-body">
              <span className="mmodal-cat">{catLabel(selected.category)}</span>
              <h3 className="serif">{L(selected, "name")}</h3>
              <p className="mmodal-desc">{L(selected, "desc")}</p>
              <span className="mitem-price mmodal-price">
                {formatPrice(selected.price)} {t("etb")}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}