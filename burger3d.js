
import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// SCENE
const container = document.getElementById("burger3d");

if (!container) {
    throw new Error("Burger 3D container not found!");
}

const scene = new THREE.Scene();

// CAMERA
const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.set(2.5, 1.8, 3.8);
camera.lookAt(0, 0.7, 0);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(container.clientWidth, container.clientHeight);

container.appendChild(renderer.domElement);

// BURGER GROUP
const burger = new THREE.Group();
scene.add(burger);

// WIREFRAME MATERIALS
const green = new THREE.MeshBasicMaterial({
    color: 0x7CFC00,
    wireframe: true
});

const lightGreen = new THREE.MeshBasicMaterial({
    color: 0xb5ff75,
    wireframe: true
});

const darkGreen = new THREE.MeshBasicMaterial({
    color: 0x32cd32,
    wireframe: true
});

// FUNCTION TO ADD PARTS
function addPart(geometry, material, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);

    burger.add(mesh);

    return mesh;
}

// BOTTOM BUN
addPart(
    new THREE.CylinderGeometry(0.82, 0.88, 0.28, 12, 2),
    green,
    0, 0.14, 0
);

// LETTUCE
const lettuce = addPart(
    new THREE.TorusGeometry(0.84, 0.08, 4, 16),
    lightGreen,
    0, 0.31, 0
);

lettuce.rotation.x = Math.PI / 2;

// BURGER PATTY
addPart(
    new THREE.CylinderGeometry(0.80, 0.82, 0.21, 12, 2),
    darkGreen,
    0, 0.43, 0
);

// CHEESE
addPart(
    new THREE.CylinderGeometry(0.89, 0.89, 0.10, 8, 1),
    lightGreen,
    0, 0.58, 0
);

// TOP BUN
addPart(
    new THREE.SphereGeometry(
        0.9, 16, 8,
        0, Math.PI * 2,
        0, Math.PI / 2
    ),
    green,
    0, 0.63, 0
).scale.y = 0.75;

// SESAME SEEDS
const seedGeometry = new THREE.SphereGeometry(0.045, 6, 4);

for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * Math.PI * 2;
    const radius = 0.43;

    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    const y =
        0.63 +
        Math.sqrt(0.9 * 0.9 - x * x - z * z) * 0.75;

    const seed = addPart(
        seedGeometry,
        lightGreen,
        x, y, z
    );

    seed.scale.set(1.5, 0.5, 0.7);
}

// MOUSE AND TOUCH ROTATION
let dragging = false;
let lastX = 0;
let lastY = 0;

const canvas = renderer.domElement;

canvas.addEventListener("pointerdown", (event) => {
    dragging = true;

    lastX = event.clientX;
    lastY = event.clientY;

    canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointermove", (event) => {
    if (!dragging) return;

    const deltaX = event.clientX - lastX;
    const deltaY = event.clientY - lastY;

    burger.rotation.y += deltaX * 0.01;
    burger.rotation.x += deltaY * 0.01;

    burger.rotation.x = Math.max(
        -0.7,
        Math.min(0.7, burger.rotation.x)
    );

    lastX = event.clientX;
    lastY = event.clientY;
});

function stopDragging() {
    dragging = false;
}

canvas.addEventListener("pointerup", stopDragging);
canvas.addEventListener("pointercancel", stopDragging);
canvas.addEventListener("lostpointercapture", stopDragging);

// RESIZE
function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

window.addEventListener("resize", resize);

// ANIMATION
function animate() {
    requestAnimationFrame(animate);

    // Automatic rotation
    if (!dragging) {
        burger.rotation.y += 0.005;
    }

    renderer.render(scene, camera);
}

animate();

