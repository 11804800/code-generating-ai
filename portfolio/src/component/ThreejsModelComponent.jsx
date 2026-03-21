import { OrbitControls, useAnimations, useGLTF, useTexture } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber'
import { useEffect } from 'react';
import * as THREE from 'three'
import { normalMap, texture } from 'three/tsl';



function CanvasComponent() {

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
    <Canvas>
      <CanvasComponent />
    </Canvas>
  )
}

export default ThreejsModelComponent