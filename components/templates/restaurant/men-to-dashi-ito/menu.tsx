"use client";
import { useState } from "react";

const menus = {
  お食事: [
    ["だし香る、まぜそば", "鰹と昆布のだしに、香味野菜と卵黄を合わせて。", "1,100円"],
    ["季節の野菜と小鉢の膳", "その日の野菜を、少しずつ。ごはんと汁物付き。", "1,600円"],
    ["炊き込みごはん", "だしを含ませてふっくら炊き上げる、季節の一膳。", "450円"],
  ],
  お飲みもの: [
    ["煎茶", "食後にゆっくり味わう、温かいお茶。", "400円"],
    ["自家製 生姜ソーダ", "生姜の辛みと、すっきりとした甘さ。", "600円"],
    ["季節の日本酒", "料理に合わせて、冷酒または燗で。", "800円〜"],
  ],
};
export function RestaurantMenu() {
  const [tab, setTab] = useState<keyof typeof menus>("お食事");
  const keys = Object.keys(menus) as (keyof typeof menus)[];
  return (
    <div>
      <div role="tablist" aria-label="お品書き" className="pt-menuTabs">
        {keys.map((name, i) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={`menu-tab-${i}`}
            aria-controls="menu-panel"
            aria-selected={tab === name}
            tabIndex={tab === name ? 0 : -1}
            onClick={() => setTab(name)}
            onKeyDown={(e) => {
              if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
                e.preventDefault();
                const next =
                  e.key === "Home" ? 0 : e.key === "End" ? keys.length - 1 : (i + 1) % keys.length;
                setTab(keys[next]);
                document.getElementById(`menu-tab-${next}`)?.focus();
              }
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`menu-tab-${keys.indexOf(tab)}`}
        tabIndex={0}
      >
        {menus[tab].map(([name, desc, price]) => (
          <div className="pt-menuRow" key={name}>
            <div>
              <h3>{name}</h3>
              <p>{desc}</p>
            </div>
            <strong>{price}</strong>
          </div>
        ))}
      </div>
      <p className="pt-menuNote">価格は税込です。仕入れにより内容が変わる場合があります。</p>
    </div>
  );
}
