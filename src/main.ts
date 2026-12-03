import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { FontLoader, Font } from "three/addons/loaders/FontLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import * as THREE from "three/webgpu";

async function main() {
  const container = document.querySelector("#app")!;
  const rendererWidth = 400;
  const rendererHeight = 600;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    rendererWidth / rendererHeight,
    0.1,
    1000,
  );
  const renderer = new THREE.WebGPURenderer();

  // Cube
  const cubeGeometry = new THREE.BoxGeometry(100, 100, 100);
  const material = new THREE.MeshBasicMaterial({ color: 0xaf90d1 });
  const cubeMesh = new THREE.Mesh(cubeGeometry, material);

  // Text
  const loader = new FontLoader();
  const font: Font = await loader.loadAsync(
    "/assets/typefaces/balls_on_the_rampage_Regular.json",
  );

  const textGeo = new TextGeometry("Hello three.js!", {
    font: font,
    size: 50,
    depth: 5,
    curveSegments: 12,
  });

  const textMesh = new THREE.Mesh(textGeo, material);

  // Line
  const lineMaterial = new THREE.LineBasicMaterial();
  const ptA = new THREE.Vector3(-50, -50, 50),
    ptB = new THREE.Vector3(-50, -50, -50),
    ptC = new THREE.Vector3(-50, 50, -50),
    ptD = new THREE.Vector3(-50, 50, 50),
    ptE = new THREE.Vector3(50, -50, 50),
    ptF = new THREE.Vector3(50, -50, -50),
    ptG = new THREE.Vector3(50, 50, -50),
    ptH = new THREE.Vector3(50, 50, 50);

  const points = [
    ptA,
    ptB,
    ptC,
    ptD,
    ptA,
    ptE,
    ptF,
    ptB,
    ptC,
    ptG,
    ptF,
    ptE,
    ptH,
    ptG,
    ptH,
    ptD,
  ];

  const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.Line(lineGeometry, lineMaterial);
  lineMaterial.setValues({ linewidth: 70 });

  renderer.setSize(rendererWidth, rendererHeight);
  container.appendChild(renderer.domElement);
  scene.add(cubeMesh);
  scene.add(textMesh);
  scene.add(line);
  scene.background = new THREE.Color(0, 0, 0);

  textMesh.position.y = 100;
  textMesh.position.x = 200;
  cubeMesh.position.z = -300;
  // line.position.y = -80

  camera.position.z = 250;
  let prevTime = 0;

  const controls = new OrbitControls(camera, renderer.domElement);
  
  function animate(time: number) {
    const timeDelta = time - prevTime;
    prevTime = time;
    textMesh.position.x -= timeDelta / 4;
    if (textMesh.position.x < -800) textMesh.position.x = 200;
    cubeMesh.rotation.x = time / 2000;
    cubeMesh.rotation.y = time / 2000;
    line.rotation.x = time / 2000;
    line.rotation.y = time / 2000;
    renderer.render(scene, camera);
  }
  renderer.setAnimationLoop(animate);
}

main().catch(console.error);
