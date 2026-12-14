"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { KOPF_ZEILE_1, KOPF_ZEILE_2, KOPF_SATZ } from "./daten";
import TrainingFakten from "../akademie/TrainingFakten";
import { webkursFakten } from "../akademie/training-fakten";
import WerkstattModell, { HOLO_WELTEN, HoloBild } from "./WerkstattModell";
import { REISE_ENDE as ENDE, WELTEN_START as SCHICHT_START, WELTEN_SCHRITT as SCHRITT, begrenzen as clamp, weich as ease, mischen as mix, modulEntfaltung, weltenAnkunft, type ModulProjektion } from "./werkstatt-reiseablauf";

const WerkstattObjekt = dynamic(() => import("./WerkstattObjekt"), { ssr: false });
const BILD = "/akademie/webkurs/werkstatt";
const FRUEH = `(function(e){if(!matchMedia('(prefers-reduced-motion: reduce)').matches && new URLSearchParams(location.search).get('bewegung')!=='aus' && !(innerWidth <= 700 && innerHeight < 650))e.dataset.bewegung='an'})(document.currentScript.parentElement)`;
const SZENEN = [
  { zeile: "Live-Training · Webseiten bauen mit Claude Code", titel: <>{KOPF_ZEILE_1}<br /><em>{KOPF_ZEILE_2}</em></>, text: KOPF_SATZ },
  { zeile: "Dein Weg im Live-Training", titel: <>Deine Idee ist da.<br /><em>Der Weg fehlt.</em></>, text: "Wie wird aus deiner Idee eine Webseite, die dein Angebot erklärt, für Google und KI verständlich ist und Anfragen ermöglicht?" },
];

function KursBegleitung() {
  return <div className="ww-story-loesung"><h3>Jede Woche ein Schritt weiter.</h3><p>Du baust an deinem Projekt. Mit klarem Ablauf, passenden Tools und persönlicher Rückmeldung.</p></div>;
}

/** Native scroll drives a spatial exhibition. Its last surface lands in the next scene. */
export default function WerkstattReise() {
  const ref = useRef<HTMLElement>(null);
  const flugRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current, flug = flugRef.current;
    if (!root || !flug) return;
    const $ = (s: string) => root.querySelector<HTMLElement>(s)!;
    const all = (s: string) => [...root.querySelectorAll<HTMLElement>(s)];
    const buehne = $(".ww-buehne"), szene = $(".ww-szene");
    const modell = flug.querySelector<HTMLElement>(".ww-modell")!;
    const mass = flug.querySelector<HTMLElement>(".ww-modell-mass")!;
    const blaetter = [...flug.querySelectorAll<HTMLElement>(".ww-blatt")];
    const texte = all(".ww-story-panel"), lernen = all(".ww-ebenentext");
    const geschichte = $(".ww-geschichte"), kapitel = $(".ww-ebenen-kapitel");
    const zielBild = document.querySelector<HTMLElement>(".ww-atelier-papier");
    const atelier = document.querySelector<HTMLElement>(".ww-atelier");
    const ruhe = matchMedia("(prefers-reduced-motion: reduce)");
    const ruhigeAnsicht = new URLSearchParams(location.search).get("bewegung") === "aus";
    const statisch = () => ruhe.matches || ruhigeAnsicht || (innerWidth <= 700 && innerHeight < 650);
    const mausErlaubt = matchMedia("(hover: hover) and (pointer: fine)");
    let p = 0, ziel = 0, frame = 0, zuletzt = 0, start = 0, weg = 1, ueberhang = 0, zeichnet = false;
    let mausX = 0, mausY = 0, xZiel = 0, yZiel = 0, akt = -1, ebene = -1;
    let projektionen: ModulProjektion[] = [];
    const box = { left: 0, top: 0, width: 1, height: 1 };
    function messen() {
      root!.dataset.bewegung = statisch() ? "aus" : "an";
      root!.closest<HTMLElement>(".ww-page")!.dataset.ruhe = ruhe.matches || ruhigeAnsicht ? "an" : "aus";
      const ansicht = $(".ww-ruhe-link") as HTMLAnchorElement;
      ansicht.textContent = ruhigeAnsicht ? "Mit Bewegung ansehen" : "Ohne Bewegung ansehen";
      ansicht.href = ruhigeAnsicht ? "?bewegung=an#top" : "?bewegung=aus#top";
      // Let the complete offer scroll naturally on small or zoomed screens before pinning.
      const mobil = innerWidth <= 700;
      const kopfEnde = (mobil ? 98 : 110) + texte[0].offsetHeight;
      const hoehe = Math.ceil(Math.max(innerHeight, kopfEnde + (mobil ? innerHeight * .44 + 36 : 72)));
      ueberhang = statisch() ? 0 : Math.max(0, hoehe - innerHeight);
      root!.style.setProperty("--ww-buehnenhoehe", `${hoehe}px`);
      root!.style.setProperty("--ww-ueberhang", `${ueberhang}px`);
      start = root!.getBoundingClientRect().top + scrollY + ueberhang;
      weg = Math.max(1, root!.offsetHeight - buehne.clientHeight);
      const r = szene.getBoundingClientRect(), b = buehne.getBoundingClientRect();
      box.left = r.left; box.top = r.top - b.top - ueberhang; box.width = r.width; box.height = r.height;
      $(".ww-schichten-marke").style.top = statisch() ? "auto" : `${ueberhang + weg * SCHICHT_START / ENDE}px`;
    }
    function texteSetzen(index: number, schicht: number) {
      if (index !== akt) {
        akt = index;
        texte.forEach((el, i) => { el.inert = index !== i; el.setAttribute("aria-hidden", String(index !== i)); el.classList.toggle("ww-aktiv", index === i); });
      }
      if (schicht !== ebene) {
        ebene = schicht;
        lernen.forEach((el, i) => { el.inert = i !== schicht; el.setAttribute("aria-hidden", String(i !== schicht)); el.classList.toggle("ww-aktiv", i === schicht); });
        blaetter.forEach((el, i) => el.classList.toggle("ww-blatt-fokus", i === schicht));
      }
    }
    function zeichnen() {
      const q = statisch() ? 0 : p;
      root!.dataset.fortschritt = q.toFixed(3);
      root!.dataset.kapitel = q < 1.7 ? "einstieg" : "kursweg";
      zeichnet = true;
      root!.dispatchEvent(new CustomEvent("werkstatt:fortschritt", { detail: q }));
      zeichnet = false;
      const ankommen = weltenAnkunft(q);
      const lesen = ease((q - 3.55) / .7);
      const abschnitt = clamp((q - SCHICHT_START) / SCHRITT, 0, 5);
      const ganz = Math.floor(abschnitt);
      // A long still interval makes every image and message readable.
      const stand = ganz + ease((abschnitt - ganz - .56) / .44);
      const schicht = Math.round(stand);
      const sprung = scrollY - start - weg;
      const zielRect = zielBild?.getBoundingClientRect();
      const brueckeWeg = zielRect ? Math.max(innerHeight * .65, zielRect.top + scrollY - (start + weg) - innerHeight * .3) : innerHeight;
      const bruecke = statisch() ? 0 : ease(sprung / brueckeWeg);
      const abgabe = ease((bruecke - .86) / .14);
      atelier?.style.setProperty("--ww-landung", String(statisch() ? 1 : abgabe));
      const passt = !statisch() && scrollY >= start - innerHeight && sprung <= brueckeWeg + innerHeight * .1;
      flug!.style.visibility = passt ? "visible" : "hidden";
      flug!.style.opacity = String(1 - abgabe);
      const rect = {
        left: mix(box.left, zielRect?.left ?? box.left, bruecke),
        top: mix(box.top, zielRect?.top ?? box.top, bruecke),
        width: mix(box.width, zielRect?.width ?? box.width, bruecke),
        height: mix(box.height, zielRect?.height ?? box.height, bruecke),
      };
      Object.assign(flug!.style, { left: rect.left + "px", top: rect.top + "px", width: rect.width + "px", height: rect.height + "px" });
      const perspektive = 1500;
      mass.style.transform = "none";
      modell.style.transform = "none";
      flug!.style.setProperty("--ww-mx", String(mausX * ankommen * (1 - bruecke)));
      flug!.style.setProperty("--ww-my", String(mausY * ankommen * (1 - bruecke)));
      flug!.style.setProperty("--ww-strom", String(q));
      blaetter.forEach((el, i) => {
        const d = i - stand, dist = Math.abs(d);
        const vorne = 1 - ease(dist);
        const x = (i - 2.5) * rect.width / 6.2 * (1 - vorne) * (1 - bruecke);
        const y = mix(rect.height * .42, -rect.height * .065, vorne) * (1 - bruecke);
        const z = mix(-65, 160, vorne) * (1 - bruecke);
        const frontWidth = Math.min(rect.width * mix(.94, 1, bruecke), rect.height * mix(.74, 1, bruecke) * 1.6875);
        const breite = mix(Math.min(rect.width * .13, 110), frontWidth, vorne);
        const scale = breite / 540 * (1 - z / perspektive);
        const zielMatrix = new DOMMatrix().translate(x, y, z)
          .rotate(mix(-12, 1.5, vorne) * (1 - bruecke), (i - 2.5) * -7 * (1 - vorne) * (1 - bruecke), 0)
          .scale(scale).toFloat64Array();
        // WebGL and DOM share one camera projection at the moment of unfolding.
        // Without WebGL the rendered toolbox still leads into the same six worlds.
        const fallback = [[.76,.53],[.61,.28],[.4,.25],[.22,.5],[.42,.7],[.65,.74]][i];
        const quelle = projektionen[i] ?? { x: rect.width * fallback[0], y: rect.height * fallback[1], a: rect.width * .14 / 540, b: -.025, c: .06, d: rect.width * .11 / 320, tiefe: 0 };
        const startMatrix = new DOMMatrix([quelle.a, quelle.b, quelle.c, quelle.d, quelle.x - rect.width / 2, quelle.y - rect.height / 2]).toFloat64Array();
        const matrix = Array.from(zielMatrix, (v, n) => mix(startMatrix[n], v, ankommen));
        el.style.transform = `matrix3d(${matrix.join(",")})`;
        el.style.opacity = String(modulEntfaltung(q, i) * mix(1, .6 + vorne * .4, ankommen) * (i === 5 ? 1 : 1 - bruecke));
        el.style.setProperty("--ww-lesefokus", String(vorne * lesen));
        el.style.setProperty("--ww-entfaltung", String(ankommen));
        el.style.zIndex = String(ankommen < .5 ? Math.round(1000 - quelle.tiefe * 100) : 20 + Math.round(vorne * 10));
      });
      szene.style.opacity = String(1 - ankommen);
      $(".ww-ruhe-licht").style.opacity = String(ease((q - 2.2) / 2.1));
      root!.style.setProperty("--ww-zurueck", "1");
      root!.style.setProperty("--ww-weg", `${q / ENDE * 100}%`);
      geschichte.style.opacity = String(1 - ease((q - 3.25) / .4));
      geschichte.inert = lesen > .1;
      kapitel.style.opacity = String(lesen);
      kapitel.inert = lesen <= .5;
      kapitel.setAttribute("aria-hidden", String(lesen <= .5));
      $(".ww-kapitel-name").textContent = q < 1.7 ? "Deine Webseite bauen" : q < 4.25 ? "Dein Weg im Kurs" : `Woche 0${schicht + 1} / 06`;
      $(".ww-weiter-text").textContent = q < 4.25 ? "So läuft der Kurs ab" : "Zum nächsten Kursschritt";
      texteSetzen(q < 1.7 ? 0 : 1, schicht);
    }
    function anfordern() { if (!frame && !document.hidden) frame = requestAnimationFrame(bild); }
    function bild(zeit: number) {
      frame = 0;
      const dt = Math.min(50, zuletzt ? zeit - zuletzt : 16); zuletzt = zeit;
      const faktor = statisch() ? 1 : 1 - Math.exp(-dt / 75);
      p = Math.abs(ziel - p) < .0005 ? ziel : mix(p, ziel, faktor);
      mausX = mix(mausX, xZiel, faktor); mausY = mix(mausY, yZiel, faktor);
      zeichnen();
      if (Math.abs(ziel - p) > .0005 || Math.abs(mausX - xZiel) + Math.abs(mausY - yZiel) > .002) anfordern();
      else zuletzt = 0;
    }
    function scrollen() {
      ziel = clamp((scrollY - start) / weg) * ENDE;
      if (scrollY > start + weg + innerHeight * 3 && p === ENDE) { flug!.style.visibility = "hidden"; return; }
      anfordern();
    }
    const neu = () => { messen(); scrollen(); };
    const maus = (e: PointerEvent) => {
      if (!mausErlaubt.matches || statisch()) return;
      const r = flug!.getBoundingClientRect();
      const innen = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      xZiel = innen ? clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1) : 0;
      yZiel = innen ? clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1) : 0;
      if (innen || Math.abs(mausX) + Math.abs(mausY) > .002) anfordern();
    };
    const verlassen = () => { xZiel = 0; yZiel = 0; anfordern(); };
    const verborgen = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else neu(); };
    const projektion = (event: Event) => {
      projektionen = (event as CustomEvent<ModulProjektion[]>).detail;
      if (!zeichnet && p < 4.4) anfordern();
    };
    root.addEventListener("werkstatt:projektion", projektion);
    addEventListener("scroll", scrollen, { passive: true }); addEventListener("resize", neu, { passive: true });
    addEventListener("pointermove", maus, { passive: true }); document.documentElement.addEventListener("pointerleave", verlassen);
    document.addEventListener("visibilitychange", verborgen); ruhe.addEventListener("change", neu);
    const resize = new ResizeObserver(neu); resize.observe(buehne); resize.observe(texte[0]);
    messen(); ziel = clamp((scrollY - start) / weg) * ENDE; p = ziel; zeichnen();
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); removeEventListener("scroll", scrollen); removeEventListener("resize", neu);
      removeEventListener("pointermove", maus); document.documentElement.removeEventListener("pointerleave", verlassen);
      document.removeEventListener("visibilitychange", verborgen); ruhe.removeEventListener("change", neu);
      root.removeEventListener("werkstatt:projektion", projektion);
      atelier?.style.removeProperty("--ww-landung");
    };
  }, []);

  return <>
    <section ref={ref} className="ww-reise" data-bewegung="aus" data-kapitel="einstieg" id="top" aria-label="Webseiten bauen mit Claude Code: Live-Training und Kursinhalte" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: FRUEH }} />
      <div className="ww-buehne">
        <div className="ww-kulisse" aria-hidden="true"><Image src={`${BILD}/stage.png`} alt="" fill priority sizes="100vw" /><div /></div>
        <div className="ww-ruhe-licht" aria-hidden="true"><div className="ww-raumnetz" /><div className="ww-raumring" /></div>
        <div className="ww-kopfzeile"><Link href="/akademie-hub">KI-Akademie</Link><span>/</span><span>Webdesign</span><a href="#rahmen">Kurs &amp; Preis <span aria-hidden="true">↓</span></a></div>
        <div className="ww-geschichte">
          {SZENEN.map((s, i) => <div className={`ww-story-panel${i === 0 ? " ww-aktiv" : ""}`} key={s.zeile} aria-hidden={i !== 0} inert={i !== 0}>
            <p className="ww-kicker">{s.zeile}</p>{i === 0 ? <h1>{s.titel}</h1> : <h2>{s.titel}</h2>}
            <p className="ww-story-text">{s.text}</p>
            {i === 0 ? <>
              <div className="ww-header-umfang"><strong>6 Live-Workshops à 2 Stunden</strong><span>5 Fragestunden · 1 persönliche Einzelstunde</span></div>
              <p className="ww-header-format">Live per Zoom · Technik-Check vorab · Aufzeichnungen</p>
              <div className="ww-story-knopf"><a className="ww-knopf ww-knopf-gold" href="#warteliste">Auf die Warteliste<span aria-hidden="true">↗</span></a><a className="ww-textlink" href="#schichten">Kursinhalte ansehen <span aria-hidden="true">↓</span></a></div>
              <div className="ww-training-fakten"><TrainingFakten angebot={webkursFakten} dunkel kompakt /></div>
              <a className="ww-ruhe-link" href="?bewegung=aus#top">Ohne Bewegung ansehen</a>
            </> : <KursBegleitung />}
          </div>)}
        </div>
        <section className="ww-ebenen-kapitel" aria-label="In sechs Wochen von der Idee bis zum Launch" aria-hidden="true" inert>
          {HOLO_WELTEN.map((s, i) => <div className="ww-ebenentext" key={s.name} aria-hidden="true" inert>
            <p className="ww-ebenen-zaehler">Woche 0{i + 1} <span>/ 06</span></p><h2>{s.name}</h2><p>{s.text}</p>
          </div>)}
        </section>
        <div className="ww-szene" aria-hidden="true"><WerkstattObjekt /></div>
        <div className="ww-weiter" aria-hidden="true"><span className="ww-kapitel-name">Deine Webseite bauen</span><div className="ww-scroll-linie"><i /></div><span className="ww-weiter-text">So läuft der Kurs ab</span><span className="ww-weiter-pfeil">↓</span></div>
      </div>
      <div id="schichten" className="ww-schichten-marke" aria-hidden="true" />
      <div className="ww-kursinhalt-lesehilfe"><h2>{SZENEN[1].titel}</h2><p>{SZENEN[1].text}</p><KursBegleitung /><h2>Die sechs Kursinhalte</h2><ol>{HOLO_WELTEN.map(s => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol></div>
      <section className="ww-stille-schichten ww-abschnitt" aria-label="Dein Lernweg"><div className="ww-innen"><div className="ww-stille-einstieg"><h2>{SZENEN[1].titel}</h2><p>{SZENEN[1].text}</p><KursBegleitung /></div><h2>Sechs Wochen.<br /><em>Sechs Schritte zur Webseite.</em></h2><ol className="ww-stille-welten">{HOLO_WELTEN.map((s, i) => <li key={s.name}><div className="ww-stille-bild" aria-hidden="true"><HoloBild index={i} /></div><p className="ww-kicker">Woche 0{i + 1}</p><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol></div></section>
    </section>
    <div ref={flugRef} className="ww-flugraum" aria-hidden="true"><WerkstattModell /></div>
  </>;
}
