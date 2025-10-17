export default function InfoPage() {
  return (
    <article className="card">
      <h2>Hogyan készült?</h2>
      <p>
        A projekt <b>Next.js</b> App Routerrel és <b>TypeScript</b>-tel készült.
        A stílus <b>egyszerű CSS</b> a <code>app/globals.css</code> fájlban.
        Fejlesztéshez <b>Visual Studio Code</b>, verziókezeléshez <b>GitHub</b>.
      </p>
      <ul>
        <li><b>Kezdőlap</b>: projekt és funkciók összefoglalása.</li>
        <li><b>Íz-generátor</b>: időjárás + intenzitás → koktél.</li>
        <li><b>Információ</b>: rövid technikai leírás.</li>
      </ul>
      <p>
        A koktélok generálása determinisztikus, de némi variációval rendelkezik:
        az időjárás meghatározza az alapszeszt és a hangulatot, az intenzitás a
        testességet és az ABV-t. A név opcionális előtaggal színezhető.
      </p>
      </article>
  );
}
