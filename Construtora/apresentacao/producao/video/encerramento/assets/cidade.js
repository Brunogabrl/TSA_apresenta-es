/* As quatro obras prontas, usadas no quadro da maquete e no encerramento. */
import { THREE, Edificio, Grua, arvores } from './mundo.js';
export function cidade(P, { night = false, lit } = {}) {
  const { scene, pal } = P;
  const o = lit === undefined ? {} : { lit };
  const obras = [
    new Edificio(scene, pal, { x: 0, z: 0, nx: 6, ny: 4, bay: 4.5, floors: 10, built: 10, ...o }),
    new Edificio(scene, pal, { x: -4, z: 84, nx: 5, ny: 4, bay: 4.5, floors: 6, built: 6, ...o }),
    new Edificio(scene, pal, { x: 92, z: -6, nx: 9, ny: 6, bay: 5, floors: 3, built: 3, ...o }),
    new Edificio(scene, pal, { x: 90, z: 88, nx: 4, ny: 4, bay: 4.5, floors: 14, built: 14, ...o })
  ];
  const road = (x, z, w, d) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, .04, d), pal.road); m.position.set(x, .02, z); m.receiveShadow = true; scene.add(m); };
  road(38, 36, 520, 13); road(38, 36, 13, 520);
  const trees = [];
  for (let i = -18; i <= 18; i++) if (Math.abs(i * 13) > 12) trees.push([38 + i * 13, 26], [38 + i * 13, 47], [28, 36 + i * 13], [49, 36 + i * 13]);
  arvores(scene, pal, trees.filter(t => !(t[0] < 34 && t[1] < 34)));
  return { obras };
}
