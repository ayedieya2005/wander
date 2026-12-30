"use client";
import { Heart, MapPin, Search, Star, ArrowRight } from "lucide-react";
import { useState } from "react";

const destinations = [
  { id: 1, city: "Sidi Bou Said", region: "Tunis", cat: "Culture", rating: 4.9, price: "40 DT / jour", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80", desc: "Blanc & bleu, café des nattes et coucher de soleil sur la mer." },
  { id: 2, city: "Djerba", region: "Sud", cat: "Plage", rating: 4.8, price: "60 DT / jour", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", desc: "Plages turquoise, palmiers et vibes chill." },
  { id: 3, city: "Douz - Sahara", region: "Sud", cat: "Désert", rating: 4.9, price: "90 DT / jour", img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80", desc: "Dunes dorées, balade à dos de chameau au coucher du soleil." },
  { id: 4, city: "Médina de Sfax", region: "Sfax", cat: "Médina", rating: 4.7, price: "25 DT / jour", img: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80", desc: "Souk authentique, architecture ancienne et street food." },
  { id: 5, city: "Hammamet", region: "Nord-Est", cat: "Plage", rating: 4.6, price: "50 DT / jour", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80", desc: "Plage, médina, w ambiance été - el classique eli ma yemoutech." },
  { id: 6, city: "Kairouan", region: "Centre", cat: "Culture", rating: 4.8, price: "30 DT / jour", img: "https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?w=800&q=80", desc: "Première capitale islamique, Grande Mosquée w souk artisanal." },
  { id: 7, city: "Tozeur", region: "Sud-Ouest", cat: "Désert", rating: 4.9, price: "80 DT / jour", img: "https://images.unsplash.com/photo-1547234935-80c7145ec969?w=800&q=80", desc: "Oasis, palmeraie, w musée Dar Cheraït - voyage autre monde." },
  { id: 8, city: "Bizerte", region: "Nord", cat: "Plage", rating: 4.7, price: "35 DT / jour", img: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80", desc: "Vieux port, corniche, w a7sen fruits de mer fi Tunis." },
];

export default function Home() {
  const [fav, setFav] = useState<number[]>([]);
  const [filter, setFilter] = useState("Tout");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const filtered = destinations.filter(d => (filter === "Tout" || d.cat === filter) && d.city.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <nav className="flex justify-between items-center px-8 py-5 max-w-7xl mx-auto">
        <h1 className="text-2xl font-serif font-bold tracking-widest">WANDER<span className="text-[#C9A86A]">.</span></h1>
        <div className="hidden md:flex gap-8 text-sm text-zinc-400">
          <span className="text-white">Destinations</span><span>Expériences</span><span>Itinéraires</span><span>Favoris ({fav.length}) ❤️</span>
        </div>
        <button className="bg-[#C9A86A] text-black px-5 py-2 rounded-full font-semibold text-sm">Créer un compte</button>
      </nav>
      <header className="text-center px-6 pt-16 pb-12 max-w-4xl mx-auto">
        <p className="text-[#C9A86A] tracking-[0.3em] text-xs mb-4">TUNISIE • GUIDE CURATED</p>
        <h2 className="text-5xl md:text-7xl font-serif leading-tight">Ektechif Tunis <br/><span className="text-[#C9A86A] italic">autrement.</span></h2>
        <p className="text-zinc-400 mt-5 text-lg">Les vrais bons plans, les spots mezyenin, w les itinéraires mta3 nhar kemel.</p>
        <div className="flex bg-white/10 rounded-full p-2 mt-8 max-w-xl mx-auto border border-white/10">
          <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Win t7eb temchi? Ex: Djerba..." className="flex-1 bg-transparent outline-none px-4 text-sm placeholder:text-zinc-500" />
          <button className="bg-[#C9A86A] text-black px-6 py-3 rounded-full flex items-center gap-2 font-semibold text-sm"><Search size={16}/> Rechercher</button>
        </div>
      </header>
      <div className="flex justify-center gap-2 flex-wrap px-6">
        {["Tout","Plage","Médina","Désert","Culture"].map(c => (
          <button key={c} onClick={()=>setFilter(c)} className={`px-5 py-2 rounded-full text-sm border ${filter===c ? "bg-[#C9A86A] text-black border-[#C9A86A] font-bold" : "border-white/20 text-zinc-300"}`}>{c}</button>
        ))}
      </div>
      <main className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-6 py-12">
        {filtered.map(d => (
          <div key={d.id} className="bg-[#141414] rounded-3xl overflow-hidden border border-white/10">
            <div className="relative h-64 overflow-hidden">
              <img src={d.img} className="w-full h-full object-cover" />
              <button onClick={()=>setFav(f=> f.includes(d.id) ? f.filter(x=>x!==d.id) : [...f,d.id])} className="absolute top-3 right-3 bg-black/60 w-9 h-9 rounded-full flex items-center justify-center">
                <Heart size={18} className={fav.includes(d.id) ? "fill-red-500 text-red-500" : "text-white"} />
              </button>
              <span className="absolute top-3 left-3 bg-[#C9A86A] text-black text-xs font-bold px-3 py-1 rounded-full">{d.cat}</span>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between"><h3 className="font-serif text-xl">{d.city}</h3><span className="flex items-center gap-1 text-sm"><Star size={14} className="fill-[#C9A86A] text-[#C9A86A]"/> {d.rating}</span></div>
              <p className="text-zinc-500 text-xs flex items-center gap-1 mt-1"><MapPin size={12}/> {d.region}</p>
              <p className="text-zinc-400 text-sm mt-3">{d.desc}</p>
              <div className="flex justify-between items-center mt-5"><span className="text-[#C9A86A] font-semibold text-sm">{d.price}</span><button onClick={()=>setSelected(d)} className="flex items-center gap-1 text-sm font-semibold">Voir le guide <ArrowRight size={14}/></button></div>
            </div>
          </div>
        ))}
      </main>
      {selected && (
  <div className="fixed inset-0 bg-black/80 backdrop-blur flex items-center justify-center p-4 z-50" onClick={()=>setSelected(null)}>
    <div className="bg-[#141414] rounded-3xl max-w-2xl w-full overflow-hidden border border-[#C9A86A]/30 max-h-[90vh] overflow-y-auto" onClick={(e)=>e.stopPropagation()}>
      <img src={selected.img} className="w-full h-64 object-cover" />
      <div className="p-6">
        <div className="flex justify-between"><h3 className="text-3xl font-serif">{selected.city}</h3><button onClick={()=>setSelected(null)} className="text-2xl">✕</button></div>
        <p className="text-[#C9A86A] mt-1">{selected.price} • ⭐ {selected.rating}</p>
        <p className="text-zinc-400 mt-3">{selected.desc}</p>
        <h4 className="font-bold mt-6 mb-3">📋 Programme d'une journée parfaite :</h4>
        <div className="space-y-2 text-sm">
          <p>☀️ <b>09:00</b> - Petit-déjeuner w café vue mer</p>
          <p>📸 <b>11:00</b> - Visite w photos des spots mezyenin</p>
          <p>🍽️ <b>13:00</b> - Déjeuner local authentique</p>
          <p>🌅 <b>17:00</b> - Coucher de soleil</p>
          <p>🌙 <b>20:00</b> - Dîner w balade nocturne</p>
        </div>
        <button onClick={()=>{setFav(f=> f.includes(selected.id) ? f : [...f,selected.id]); setSelected(null);}} className="w-full bg-[#C9A86A] text-black font-bold py-3 rounded-full mt-6">❤️ Ajouter à mon itinéraire</button>
      </div>
    </div>
  </div>
)}
      <footer className="text-center py-10 text-zinc-600 text-sm border-t border-white/5">WANDER © 2026 - Made with ❤️ in Tunisia</footer>
    </div>
  );
}