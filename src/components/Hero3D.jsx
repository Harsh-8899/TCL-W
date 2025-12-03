import React, { useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';
import { Physics, RigidBody, CuboidCollider, BallCollider } from '@react-three/rapier';

const Ball = () => {
  const meshRef = useRef();
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.fillStyle = '#C41E3A';
    context.fillRect(0, 0, 256, 128);
    
    const seamY = 64;
    const seamHeight = 8;
    context.fillStyle = 'rgba(255, 255, 255, 0.8)';
    context.fillRect(0, seamY - seamHeight / 2, 256, seamHeight);

    context.strokeStyle = 'rgba(0,0,0,0.5)';
    context.lineWidth = 1;
    for(let i = 0; i < 256; i += 10) {
        context.beginPath();
        context.moveTo(i, seamY - seamHeight / 2);
        context.lineTo(i + 5, seamY);
        context.lineTo(i + 10, seamY - seamHeight / 2);
        context.stroke();

        context.beginPath();
        context.moveTo(i, seamY + seamHeight / 2);
        context.lineTo(i + 5, seamY);
        context.lineTo(i + 10, seamY + seamHeight / 2);
        context.stroke();
    }

    return new THREE.CanvasTexture(canvas);
  }, []);

  return (
    <RigidBody position={[1.5, 2, 0]} colliders="ball" restitution={0.7}>
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial map={texture} roughness={0.3} metalness={0.2} />
      </mesh>
    </RigidBody>
  );
};

const Bat = () => {
  const batRef = useRef();
  const { camera } = useThree();
  const vec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (batRef.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(camera);
      batRef.current.setNextKinematicTranslation({ x: vec.x * 5, y: vec.y * 2, z: -1 });
      batRef.current.setNextKinematicRotation({ x: 0, y: 0, z: state.pointer.x * 0.5, w: 1 });
    }
  });

  return (
    <RigidBody 
      ref={batRef} 
      type="kinematicPosition" 
      colliders={false}
    >
      <group>
        <CuboidCollider args={[0.3, 1, 0.1]} />
        <CuboidCollider args={[0.05, 0.75, 0.05]} position={[0, -1.25, 0]}/>
        <mesh castShadow position={[0, -1.25, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 1.5]} />
          <meshStandardMaterial color="#8B4513" roughness={0.6} />
        </mesh>
        <mesh castShadow position={[0, 0, 0]}>
          <boxGeometry args={[0.6, 2, 0.2]} />
          <meshStandardMaterial color="#A0522D" roughness={0.5} />
        </mesh>
      </group>
    </RigidBody>
  );
};

const Stumps = (props) => {
  return (
    <group {...props}>
      <RigidBody colliders={false}>
        <CuboidCollider args={[0.025, 1.25, 0.025]} position={[-0.15, 0, 0]} />
        <mesh castShadow position={[-0.15, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.5, 16]} />
          <meshStandardMaterial color="ivory" roughness={0.2}/>
        </mesh>
      </RigidBody>
      <RigidBody colliders={false}>
        <CuboidCollider args={[0.025, 1.25, 0.025]} position={[0, 0, 0]} />
        <mesh castShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.5, 16]} />
          <meshStandardMaterial color="ivory" roughness={0.2}/>
        </mesh>
      </RigidBody>
      <RigidBody colliders={false}>
        <CuboidCollider args={[0.025, 1.25, 0.025]} position={[0.15, 0, 0]} />
        <mesh castShadow position={[0.15, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.5, 16]} />
          <meshStandardMaterial color="ivory" roughness={0.2}/>
        </mesh>
      </RigidBody>
      <RigidBody colliders="cuboid" restitution={0.5}>
        <mesh castShadow position={[-0.075, 1.28, 0]} rotation={[0,0,Math.PI/2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.15]} />
          <meshStandardMaterial color="red" />
        </mesh>
      </RigidBody>
      <RigidBody colliders="cuboid" restitution={0.5}>
        <mesh castShadow position={[0.075, 1.28, 0]} rotation={[0,0,Math.PI/2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.15]} />
          <meshStandardMaterial color="red" />
        </mesh>
      </RigidBody>
    </group>
  );
};

const Scene = () => {
  const scroll = useScroll();
  const { camera } = useThree();

  useFrame((state, delta) => {
    const a = scroll.range(0, 1 / 3);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 10 - a * 5, 4, delta);
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={1.5} 
        castShadow 
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[-5, 0, -5]} intensity={0.5} color="#a855f7" />
      <pointLight position={[5, 0, 5]} intensity={0.5} color="#3b82f6" />
      
      <Physics gravity={[0, -9.81, 0]}>
        <Bat />
        <Ball />
        <Stumps position={[0, -1.25, -2]} />
        <RigidBody type="fixed" colliders="cuboid" restitution={0.5}>
          <mesh receiveShadow position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[50, 50]} />
            <meshStandardMaterial color="#0a101f" />
          </mesh>
        </RigidBody>
      </Physics>
    </>
  );
};

const Hero3D = () => {
  return <Scene />;
};

export default Hero3D;