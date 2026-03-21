import { OrbitControls, useAnimations, useGLTF, useTexture } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react';
import * as THREE from 'three'
import { normalMap, texture } from 'three/tsl';
import { useGSAP } from '@gsap/react';
import ScrollTrigger from "gsap/ScrollTrigger";
import gsap from 'gsap';


function CanvasComponent() {

  gsap.registerPlugin(useGSAP());
  gsap.registerPlugin(ScrollTrigger);

  const model = useGLTF("/model/dog.drc.glb");
  useThree(({ camera, scene, gl }) => {
    camera.position.z = 0.55;
    gl.toneMapping = THREE.ReinhardToneMapping;
    gl.outputColorSpace = THREE.SRGBColorSpace;
  });
  const { actions } = useAnimations(model.animations, model.scene);

  useEffect(() => {
    actions["Take 001"].play()
  }, [actions]);

  const [normalMap, sampleMatCap,] = (useTexture(["/model/dog_normals.jpg", "/matcap/mat-2.png", "/branches_diffuse.jpeg", "/model/branches_normals.jpg"])).map((texture) => {
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  })

  const [branchMap, branchNormalMap] = (useTexture(["/branches_diffuse.jpeg", "/model/branches_normals.jpg"])).map((texture) => {
    // texture.flipY = f
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  })

  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap: normalMap,
    matcap: sampleMatCap
  })

  const branchMaterial = new THREE.MeshMatcapMaterial({
    normalMap: branchNormalMap,
    map: branchMap
  })

  model.scene.traverse((child) => {
    if (child.name.includes("DOG")) {
      child.material = dogMaterial;
    }
    else {
      child.material = branchMaterial
    }
  });

  const dogModel = useRef(model);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#section1",
        endTrigger: "#section3",
        start: "top top",
        end: "bottom bottom",
        scrub: true
      }
    });
    tl.to(dogModel.current.scene.position, {
      z: "-=0.5",
      y: "+=0.1"
    })

  }, []);

  return (
    <>
      <primitive object={model.scene} position={[0.25, -0.55, 0]} rotation={[0, Math.PI / 3.9, 0]} />
      <directionalLight intensity={10} color={0x00FF00} position={[0, 5, 5]} />
      {/* <OrbitControls /> */}
    </>
  )
}
function ThreejsModelComponent() {


  return (
    <Canvas style={{
      width: "100vw",
      height: "100vh",
      position: "fixed",
      top: 0,
      left: 0,
      zIndex: 1,
      backgroundImage: "url(/background-l.png)",
      backgroundRepeat: "no-repeat",
      backgroundSize: "cover"
    }}>
      <CanvasComponent />
    </Canvas>
  )
}

export default ThreejsModelComponent