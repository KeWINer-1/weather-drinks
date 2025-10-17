import React from "react";

type Cocktail = ReturnType<any>;

export default function CocktailCard({ cocktail }: { cocktail: any }) {
  return (
    <div className="card" style={{background:"linear-gradient(180deg,#141935,#11162a)", borderColor:"var(--border)"}}>
      <h3 style={{marginTop:0}}>{cocktail.name}</h3>
      <p style={{color:"var(--muted)"}}>{cocktail.tagline}</p>

      <div className="grid" style={{marginTop:8}}>
        <div>
          <h4>Hozzávalók</h4>
          <ul>
            {cocktail.ingredients.map((i: string, idx: number)=> <li key={idx}>{i}</li>)}
          </ul>
        </div>
        <div>
          <h4>Elkészítés</h4>
          <ol>
            {cocktail.instructions.map((s: string, idx: number)=> <li key={idx}>{s}</li>)}
          </ol>
        </div>
        <div>
          <h4>Adatok</h4>
          <ul>
            <li><b>Alapszesz:</b> {cocktail.base}</li>
            <li><b>Erősség (0–4):</b> {cocktail.intensity}</li>
            <li><b>Garnírung:</b> {cocktail.garnish}</li>
            <li><b>Pohár:</b> {cocktail.glass}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
