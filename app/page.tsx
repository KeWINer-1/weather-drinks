import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="hero">
      <section className="card">
        <h1 style={{marginTop:0}}>„Időjárás-ízű koktélok”</h1>
        <p>
          Válassz <b>időjárást</b> és <b>intenzitást</b>, és a generátor
          készít neked egy hozzá illő koktélt – összetevőkkel, díszítéssel
          és hangulati leírással. A cél egy többoldalas, modern webalkalmazás
          bemutatása <b>Next.js</b>-ben.
        </p>
        <div className="row">
          <Link className="btn" href="/generator">Induljon a generálás</Link>
          <Link className="btn secondary" href="/info">Hogyan készült?</Link>
        </div>

        <div className="section">
          <span className="badge">Funkciók</span>
          <ul>
            <li>Időjárás + intenzitás alapú koktélötletek</li>
            <li>Hozzávalók, díszítés és elkészítés</li>
            <li>Többoldalas routing: Kezdőlap / Generátor / Információ</li>
          </ul>
        </div>
      </section>

      <aside className="card">
        <Image
          src="/koktelok.png"
          alt="koktelok"
          width={800}
          height={600}
          style={{width:"100%",height:"auto",borderRadius:"12px"}}
          priority
        />
      </aside>
    </div>
  );
}
