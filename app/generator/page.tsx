"use client";

import { useMemo, useState } from "react";
import { generateCocktail, WeatherType, Intensity } from "@/lib/generateCocktail";
import CocktailCard from "@/components/CocktailCard";

export default function GeneratorPage() {
  const [weather, setWeather] = useState<WeatherType>("napos");
  const [intensity, setIntensity] = useState<Intensity>(2);
  const [nameHint, setNameHint] = useState("");

  const cocktail = useMemo(
    () => generateCocktail(weather, intensity, nameHint),
    [weather, intensity, nameHint]
  );

  return (
    <section className="card">
      <h2>Íz-generátor</h2>
      <p style={{color:"var(--muted)"}}>
        Válassz időjárást és intenzitást (0–4), opcionálisan adj egy név-indítót
        (pl. „Városi”), és megkapod a koktélt.
      </p>

      <div className="grid" style={{marginTop:8}}>
        <div>
          <label>Időjárás</label>
          <select className="select" value={weather} onChange={e=>setWeather(e.target.value as WeatherType)}>
            <option value="napos">Napos</option>
            <option value="esős">Esős</option>
            <option value="szeles">Szeles</option>
            <option value="havas">Havas</option>
            <option value="borús">Borús</option>
            <option value="viharos">Viharos</option>
          </select>
        </div>

        <div>
          <label>Intenzitás (0 = könnyű, 4 = erős)</label>
          <input
            className="range"
            type="range"
            min={0}
            max={4}
            step={1}
            value={intensity}
            onChange={(e)=>setIntensity(parseInt(e.target.value) as Intensity)}
          />
          <div style={{marginTop:6}}>Jelenleg: <b>{intensity}</b></div>
        </div>

        <div>
          <label>Előtag a névhez (opcionális)</label>
          <input
            className="input"
            placeholder="pl. „Városi” vagy „Téli”"
            value={nameHint}
            onChange={(e)=>setNameHint(e.target.value)}
          />
        </div>
      </div>

      <hr />

      <CocktailCard cocktail={cocktail} />
    </section>
  );
}
