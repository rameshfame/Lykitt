import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Text, RoundedBox, Environment } from "@react-three/drei";
import * as THREE from "three";
import { builderProducts, colorThemes } from "@/data/giftBuilderData";

interface SelectedProduct {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface GiftBoxPreviewProps {
  selectedProducts: SelectedProduct[];
  packaging: string;
  colorTheme: string;
}

const packagingColors: Record<string, { box: string; lid: string; ribbon: string; inner: string }> = {
  standard: { box: "#C4956A", lid: "#D4A574", ribbon: "#8B4513", inner: "#F5E6D3" },
  premium: { box: "#2D1B69", lid: "#3D2B79", ribbon: "#D946EF", inner: "#E8E0F0" },
  luxury: { box: "#1A0F00", lid: "#2A1F10", ribbon: "#DAA520", inner: "#FFF8DC" },
  eco: { box: "#5D7A3A", lid: "#6D8A4A", ribbon: "#2D5016", inner: "#F0F5E8" },
};

function ProductCard({ position, image, name }: { position: [number, number, number]; image?: string; name: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = image ? useLoader(THREE.TextureLoader, image) : null;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + position[0] * 2) * 0.03;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.4, 0.4, 0.05]} />
      <meshStandardMaterial
        color="#ffffff"
        map={texture}
        roughness={0.3}
        metalness={0.05}
      />
    </mesh>
  );
}

function GiftBox({ packaging, colorTheme, productImages }: {
  packaging: string;
  colorTheme: string;
  productImages: { id: string; name: string; image?: string }[];
}) {
  const boxRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const colors = packagingColors[packaging] || packagingColors.standard;
  const theme = colorThemes.find((c) => c.id === colorTheme);
  const ribbonColor = theme?.colors[0] || colors.ribbon;

  useFrame((state) => {
    if (boxRef.current) {
      boxRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1 - 0.3;
    }
    if (lidRef.current) {
      // Gentle lid breathing
      lidRef.current.rotation.x = -0.6 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  // Arrange products in grid inside box
  const gridPositions: [number, number, number][] = useMemo(() => {
    const cols = Math.min(3, productImages.length);
    const rows = Math.ceil(productImages.length / cols);
    const positions: [number, number, number][] = [];
    for (let i = 0; i < productImages.length && i < 9; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = (col - (cols - 1) / 2) * 0.5;
      const z = (row - (rows - 1) / 2) * 0.5;
      positions.push([x, 0.15, z]);
    }
    return positions;
  }, [productImages.length]);

  const isLuxury = packaging === "luxury";

  return (
    <group ref={boxRef} position={[0, -0.3, 0]}>
      {/* Box base */}
      <RoundedBox args={[2, 0.8, 1.4]} radius={0.05} position={[0, 0, 0]}>
        <meshStandardMaterial color={colors.box} roughness={isLuxury ? 0.2 : 0.6} metalness={isLuxury ? 0.3 : 0.05} />
      </RoundedBox>

      {/* Inner floor */}
      <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.85, 1.25]} />
        <meshStandardMaterial color={colors.inner} roughness={0.8} />
      </mesh>

      {/* Inner walls - front/back */}
      {[0.6, -0.6].map((z, i) => (
        <mesh key={`fb-${i}`} position={[0, 0.15, z]}>
          <planeGeometry args={[1.85, 0.55]} />
          <meshStandardMaterial color={colors.inner} roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Inner walls - left/right */}
      {[0.9, -0.9].map((x, i) => (
        <mesh key={`lr-${i}`} position={[x, 0.15, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[1.25, 0.55]} />
          <meshStandardMaterial color={colors.inner} roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Ribbon horizontal */}
      <RoundedBox args={[2.02, 0.06, 0.12]} radius={0.01} position={[0, 0.41, 0]}>
        <meshStandardMaterial color={ribbonColor} roughness={0.3} metalness={0.2} />
      </RoundedBox>

      {/* Ribbon vertical */}
      <RoundedBox args={[0.12, 0.06, 1.42]} radius={0.01} position={[0, 0.41, 0]}>
        <meshStandardMaterial color={ribbonColor} roughness={0.3} metalness={0.2} />
      </RoundedBox>

      {/* Ribbon bow on top */}
      <group position={[0, 0.47, 0]}>
        <mesh rotation={[0, 0, Math.PI / 6]}>
          <torusGeometry args={[0.08, 0.025, 8, 16, Math.PI]} />
          <meshStandardMaterial color={ribbonColor} roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh rotation={[0, 0, -Math.PI / 6 + Math.PI]}>
          <torusGeometry args={[0.08, 0.025, 8, 16, Math.PI]} />
          <meshStandardMaterial color={ribbonColor} roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color={ribbonColor} roughness={0.3} metalness={0.3} />
        </mesh>
      </group>

      {/* Lid - hinged open */}
      <group position={[0, 0.4, -0.7]} ref={lidRef}>
        <RoundedBox args={[2.05, 0.15, 1.45]} radius={0.05} position={[0, 0, 0.725]}>
          <meshStandardMaterial color={colors.lid} roughness={isLuxury ? 0.2 : 0.5} metalness={isLuxury ? 0.3 : 0.05} />
        </RoundedBox>
        {/* Lid inner */}
        <mesh position={[0, -0.05, 0.725]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.9, 1.3]} />
          <meshStandardMaterial color={colors.inner} roughness={0.8} />
        </mesh>
        {/* Brand text on lid inner */}
        <Text
          position={[0, -0.06, 0.725]}
          rotation={[Math.PI / 2, Math.PI, 0]}
          fontSize={0.14}
          color={ribbonColor}
          font="https://fonts.gstatic.com/s/poppins/v21/pxiByp8kv8JHgFVrLCz7Z1xlFd2JQEk.woff2"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.15}
        >
          LYKITT
        </Text>
        <Text
          position={[0, -0.06, 0.4]}
          rotation={[Math.PI / 2, Math.PI, 0]}
          fontSize={0.06}
          color={ribbonColor}
          font="https://fonts.gstatic.com/s/poppins/v21/pxiByp8kv8JHgFVrLCz7Z1xlFd2JQEk.woff2"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.25}
        >
          ✦ MAGIC BOX ✦
        </Text>
      </group>

      {/* Products inside box */}
      <Suspense fallback={null}>
        {productImages.map((product, i) => (
          gridPositions[i] && (
            <ProductCard
              key={product.id}
              position={gridPositions[i]}
              image={product.image}
              name={product.name}
            />
          )
        ))}
      </Suspense>

      {/* Brand text on front of box */}
      <Text
        position={[0, 0.05, 0.71]}
        fontSize={0.1}
        color={ribbonColor}
        font="https://fonts.gstatic.com/s/poppins/v21/pxiByp8kv8JHgFVrLCz7Z1xlFd2JQEk.woff2"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.2}
      >
        LYKITT MAGIC BOX
      </Text>
    </group>
  );
}

export const GiftBoxPreview = ({ selectedProducts, packaging, colorTheme }: GiftBoxPreviewProps) => {
  const productImages = useMemo(() => {
    return selectedProducts.slice(0, 9).map((sp) => {
      const full = builderProducts.find((bp) => bp.id === sp.id);
      return { ...sp, image: full?.image };
    });
  }, [selectedProducts]);

  const theme = colorThemes.find((c) => c.id === colorTheme);

  return (
    <div className="w-full max-w-lg mx-auto mb-8">
      <div className="relative rounded-2xl overflow-hidden border border-border bg-gradient-to-b from-muted/30 to-background" style={{ height: "380px" }}>
        <Canvas
          camera={{ position: [2.5, 2, 2.5], fov: 35 }}
          shadows
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 8, 5]} intensity={1} castShadow />
          <directionalLight position={[-3, 4, -2]} intensity={0.3} />
          <pointLight position={[0, 3, 0]} intensity={0.4} color={theme?.colors[0] || "#ffffff"} />

          <Suspense fallback={null}>
            <GiftBox packaging={packaging} colorTheme={colorTheme} productImages={productImages} />
            <Environment preset="studio" />
          </Suspense>

          {/* Ground shadow */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.72, 0]} receiveShadow>
            <planeGeometry args={[6, 6]} />
            <shadowMaterial opacity={0.15} />
          </mesh>

          <OrbitControls
            enableZoom={true}
            enablePan={false}
            minPolarAngle={0.3}
            maxPolarAngle={Math.PI / 2.2}
            minDistance={3}
            maxDistance={7}
            autoRotate
            autoRotateSpeed={0.8}
          />
        </Canvas>

        {/* Overlay badge */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border shadow-sm">
          {theme?.colors.map((c) => (
            <div key={c} className="h-3 w-3 rounded-full" style={{ backgroundColor: c }} />
          ))}
          <span className="text-xs font-semibold text-muted-foreground">
            {selectedProducts.length} items • Drag to rotate
          </span>
        </div>
      </div>
    </div>
  );
};
