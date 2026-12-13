"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { modulEntfaltung, weltenAnkunft, weich, type ModulProjektion } from "./werkstatt-reiseablauf";

/** Original Blender model: six independent cartridges, an opening lid and a website screen. */
export default function WerkstattObjekt() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, root = canvas?.closest<HTMLElement>(".ww-reise");
    const welt = canvas?.parentElement;
    if (!canvas || !root || !welt) return;
    const ruhe = matchMedia("(prefers-reduced-motion: reduce)");
    if ((ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus")) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .92;
    const scene = new THREE.Scene(), rig = new THREE.Group();
    scene.add(rig);
    const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, .1, 80);
    const room = new RoomEnvironment(), pmrem = new THREE.PMREMGenerator(renderer);
    const umgebung = pmrem.fromScene(room, .04);
    scene.environment = umgebung.texture;
    scene.environmentIntensity = .6;
    room.dispose(); pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xf2f4ff, 0x352414, .65));
    const key = new THREE.DirectionalLight(0xffdeb0, 2.2); key.position.set(-3, 7, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(0xd2e5ff, 2); rim.position.set(5, 3, -4); scene.add(rim);
    const kern = new THREE.PointLight(0xffb75c, 5, 6); kern.position.set(0, 2, 1); scene.add(kern);
    const bahnGeo = new THREE.BufferGeometry();
    const bahnPunkte = new Float32Array(36); bahnGeo.setAttribute("position", new THREE.BufferAttribute(bahnPunkte, 3));
    const bahnMat = new THREE.LineBasicMaterial({ color: 0xe3b471, transparent: true, opacity: 0 });
    const bahn = new THREE.LineSegments(bahnGeo, bahnMat); rig.add(bahn);
    let entfernt = false, verloren = false, stand = 0, frame = 0, zuletzt = 0, aspect = 1, breite = 1, hoehe = 1;
    let mx = 0, my = 0, zx = 0, zy = 0;
    let geladen: THREE.Group | null = null, deckel: THREE.Object3D | undefined, display: THREE.Object3D | undefined, chassis: THREE.Object3D | undefined;
    let teile: { objekt: THREE.Object3D; start: THREE.Vector3; materialien: THREE.Material[] }[] = [];
    const deckelMaterial: THREE.Material[] = [];
    const ersetzteMaterialien = new Set<THREE.Material>();
    const obenLinks = new THREE.Vector3(), obenRechts = new THREE.Vector3(), untenLinks = new THREE.Vector3();
    const fein = matchMedia("(hover: hover) and (pointer: fine)");
    function entsorgen(obj: THREE.Object3D) {
      const materialien = new Set<THREE.Material>(), texturen = new Set<THREE.Texture>(), geometrien = new Set<THREE.BufferGeometry>();
      obj.traverse(o => {
        if (!(o instanceof THREE.Mesh)) return;
        geometrien.add(o.geometry);
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          materialien.add(m);
          Object.values(m).forEach(v => { if (v instanceof THREE.Texture) texturen.add(v); });
        }
      });
      geometrien.forEach(g => g.dispose()); materialien.forEach(m => m.dispose()); texturen.forEach(t => t.dispose());
    }
    new GLTFLoader().load("/akademie/webkurs/3d/werkzeugkasten.glb", gltf => {
      if (entfernt) { entsorgen(gltf.scene); return; }
      geladen = gltf.scene;
      geladen.traverse(o => {
        if (!(o instanceof THREE.Mesh)) return;
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          if (!(m instanceof THREE.MeshStandardMaterial)) continue;
          if (m.name === "Smoked optical glass") {
            m.color.set(0x263039);
            if (m instanceof THREE.MeshPhysicalMaterial) { m.transmission = .85; m.thickness = .12; m.ior = 1.18; m.roughness = .1; }
          }
          if (m.name === "Brushed champagne titanium") { m.color.set(0xae803d); m.metalness = .95; m.roughness = .22; }
          if (m.name === "Polished light metal") { m.color.set(0xd2b06f); m.metalness = .95; }
        }
      });
      rig.add(geladen);
      teile = Array.from({ length: 6 }, (_, i) => geladen!.getObjectByName("Module_0" + (i + 1))).filter((o): o is THREE.Object3D => !!o).map(objekt => {
        const materialien: THREE.Material[] = [];
        objekt.traverse(o => {
          if (!(o instanceof THREE.Mesh)) return;
          const kopien = (Array.isArray(o.material) ? o.material : [o.material]).map(m => {
            ersetzteMaterialien.add(m);
            const kopie = m.clone(); kopie.userData.deckkraft = m.opacity; kopie.userData.transparent = m.transparent;
            materialien.push(kopie); return kopie;
          });
          o.material = Array.isArray(o.material) ? kopien : kopien[0];
        });
        return { objekt, start: objekt.position.clone(), materialien };
      });
      deckel = geladen.getObjectByName("Lid"); display = geladen.getObjectByName("ProjectScreen"); chassis = geladen.getObjectByName("Chassis");
      deckel?.traverse(o => {
        if (!(o instanceof THREE.Mesh)) return;
        const original = Array.isArray(o.material) ? o.material : [o.material];
        const neu = original.map(m => {
          ersetzteMaterialien.add(m);
          const clone = m.clone(); clone.transparent = true;
          clone.userData.deckkraft = m.name === "Smoked optical glass" ? .18 : 1;
          // The cover must not obscure its tools with an almost transparent depth mask.
          if (m.name === "Smoked optical glass") clone.depthWrite = false;
          deckelMaterial.push(clone); return clone;
        });
        o.material = Array.isArray(o.material) ? neu : neu[0];
      });
      root.dataset.objekt = "bereit";
      anfordern();
    }, undefined, () => { root.removeAttribute("data-objekt"); });
    function zeichnen(zeit: number) {
      frame = 0;
      if (entfernt || verloren || !geladen || document.hidden) return;
      if (root!.dataset.bewegung === "aus") { welt!.style.opacity = "1"; return; }
      const dt = Math.min(50, zuletzt ? zeit - zuletzt : 16); zuletzt = zeit;
      const f = 1 - Math.exp(-dt / 105); mx += (zx - mx) * f; my += (zy - my) * f;
      const p = stand, offen = (ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") ? 0 : weich((p - .15) / 1.35);
      const abflug = weltenAnkunft(p);
      if (p > 4.4) return;
      rig.rotation.set(my * .065 * (1 - abflug), -.3 + offen * .28 + mx * .17 * (1 - abflug), -.035 * (1 - abflug));
      teile.forEach(({ objekt, start, materialien }, i) => {
        const t = (ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") ? 0 : weich((p - .15 - i * .075) / 1.1);
        const entfaltung = modulEntfaltung(p, i);
        objekt.position.set(start.x * (1 + t * .62), start.y + t * (.95 + (i % 3) * .16) + entfaltung * .35, start.z * (1 + t * .62));
        objekt.rotation.set(t * .06 * Math.cos(i), t * .13 * Math.sin(i), t * .06 * Math.sin(i));
        objekt.visible = entfaltung < .999;
        materialien.forEach(m => {
          m.opacity = (1 - entfaltung) * m.userData.deckkraft;
          const transparent = m.userData.transparent || entfaltung > .001;
          if (m.transparent !== transparent) { m.transparent = transparent; m.needsUpdate = true; }
          m.depthWrite = entfaltung < .02;
        });
        bahnPunkte.set([0,.65,0,objekt.position.x,objekt.position.y-.1,objekt.position.z],i * 6);
      });
      bahnGeo.attributes.position.needsUpdate = true; bahnMat.opacity = offen * .4 * (1 - abflug);
      if (deckel) {
        deckel.position.y = 1.16 + offen * 2.8; deckel.position.z = -offen * 1.5;
        deckel.rotation.x = -offen * .75;
        const sicht = 1 - weich((offen - .25) / .55);
        deckel.visible = sicht > .01; deckelMaterial.forEach(m => { m.opacity = sicht * m.userData.deckkraft; });
      }
      if (display) { display.position.y = 1.23 + offen * .8 - abflug * 1.7; display.rotation.x = 1.274 - offen * .2 + abflug * .6; display.scale.setScalar(1 - abflug * .5); }
      if (chassis) { chassis.position.y = -abflug * 1.5; chassis.scale.setScalar(1 - abflug * .12); }
      const h = Math.max(2.75, 3.65 / aspect) * (1 + offen * .22);
      camera.left = -h * aspect; camera.right = h * aspect; camera.top = h; camera.bottom = -h;
      camera.position.set(7.5 - abflug * 1.5, 7.5, 10);
      camera.lookAt(0, .7 + offen * .55, 0);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(); scene.updateMatrixWorld(true);
      // Project the actual module surface. The image starts at this exact place,
      // even after pointer movement, resizing or scrolling backwards.
      const projektionen: ModulProjektion[] = teile.map(({ objekt }, i) => {
        const entfaltung = modulEntfaltung(p, i), y = .23 + entfaltung * .42;
        obenLinks.set(-.525, y, -.51).applyMatrix4(objekt.matrixWorld).project(camera);
        obenRechts.set(.525, y, -.51).applyMatrix4(objekt.matrixWorld).project(camera);
        untenLinks.set(-.525, y, .51).applyMatrix4(objekt.matrixWorld).project(camera);
        const a = (obenRechts.x - obenLinks.x) * breite / 2 / 540;
        const b = -(obenRechts.y - obenLinks.y) * hoehe / 2 / 540;
        const c = (untenLinks.x - obenLinks.x) * breite / 2 / 320;
        const d = -(untenLinks.y - obenLinks.y) * hoehe / 2 / 320;
        return { x: (obenLinks.x + 1) * breite / 2 + a * 270 + c * 160,
          y: (1 - obenLinks.y) * hoehe / 2 + b * 270 + d * 160, a, b, c, d, tiefe: obenLinks.z };
      });
      root!.dispatchEvent(new CustomEvent("werkstatt:projektion", { detail: projektionen }));
      renderer.render(scene, camera);
      if (Math.abs(mx - zx) + Math.abs(my - zy) > .001) anfordern(); else zuletzt = 0;
    }
    function anfordern() { if (!frame && !document.hidden) frame = requestAnimationFrame(zeichnen); }
    function groesse() {
      const r = welt!.getBoundingClientRect();
      breite = r.width; hoehe = r.height;
      renderer.setSize(breite, hoehe, false); aspect = breite / Math.max(1, hoehe); anfordern();
    }
    // The scroll owner reads the projection in the same frame, without a delayed handoff.
    const fortschritt = (event: Event) => { stand = (event as CustomEvent<number>).detail; cancelAnimationFrame(frame); frame = 0; zeichnen(performance.now()); };
    const bewegen = (e: PointerEvent) => {
      if (!fein.matches || root.dataset.bewegung === "aus" || (ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") || stand > 4.4) return;
      const r = welt!.getBoundingClientRect();
      const inBild = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      zx = inBild ? (e.clientX - r.left) / r.width * 2 - 1 : 0; zy = inBild ? (e.clientY - r.top) / r.height * 2 - 1 : 0;
      anfordern();
    };
    const verlust = (event: Event) => { event.preventDefault(); verloren = true; root.removeAttribute("data-objekt"); };
    const ruhewechsel = () => { root.dataset.objekt = (ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") ? "statisch" : "bereit"; anfordern(); };
    const resize = new ResizeObserver(groesse); resize.observe(welt);
    root.addEventListener("werkstatt:fortschritt", fortschritt); addEventListener("pointermove", bewegen, { passive: true });
    canvas.addEventListener("webglcontextlost", verlust); ruhe.addEventListener("change", ruhewechsel);
    stand = Number(root.dataset.fortschritt || 0); groesse();
    return () => {
      entfernt = true; cancelAnimationFrame(frame); resize.disconnect(); root.removeEventListener("werkstatt:fortschritt", fortschritt);
      removeEventListener("pointermove", bewegen); ruhe.removeEventListener("change", ruhewechsel);
      canvas.removeEventListener("webglcontextlost", verlust); root.removeAttribute("data-objekt");
      if (geladen) entsorgen(geladen);
      ersetzteMaterialien.forEach(m => m.dispose());
      bahnGeo.dispose(); bahnMat.dispose(); umgebung.dispose(); renderer.dispose();
    };
  }, []);
  return <div className="ww-objekt-welt" style={{ position: "absolute", inset: 0 }}><Image className="ww-objekt-foto" src="/akademie/webkurs/3d/werkzeugkasten.png" alt="" fill priority sizes="(max-width: 700px) 100vw, 65vw" /><canvas ref={ref} className="ww-objekt" aria-hidden="true" /></div>;
}
