import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const canvas = document.getElementById('canvas')
const iw = innerWidth
const ih = innerHeight
canvas.width = iw
canvas.height = ih

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(70, iw / ih, 0.1, 100)
camera.position.set(0, 1, 5)

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setSize(iw, ih)

// Lumières
scene.add(new THREE.AmbientLight(0xffffff, 1))
const light = new THREE.DirectionalLight(0xffffff, 3)
light.position.set(2, 3, 4)
scene.add(light)

// Modèle 3D
const pivot = new THREE.Group() // sert de pivot pour la rotation
scene.add(pivot)

const loader = new GLTFLoader()
loader.load(
    '/radar_mesta_210d.glb',
    (gltf) => {
        const model = gltf.scene

        // Centre le modèle et l'adapte à une taille de 2 unités
        const box = new THREE.Box3().setFromObject(model)
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        model.position.sub(center)
        model.scale.setScalar(2 / Math.max(size.x, size.y, size.z))

        pivot.add(model)
    },
    undefined,
    (err) => console.error(err)
)




// import {getSize} from './script.js'

function ScrollWindow() {

    // getSize(canvas)

    if (canvas.getBoundingClientRect().top < 0) {

        pivot.rotation.y = 1
        renderer.render(scene, camera)
        console.log("1")
    } else {
        pivot.rotation.y = 0
        renderer.render(scene, camera)
        console.log("-1")
    }
}

addEventListener("scroll", ScrollWindow)