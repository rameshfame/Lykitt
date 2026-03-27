import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Text, RoundedBox, Environment, MeshTransmissionMaterial } from "@react-three/drei";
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

// Packaging-specific visual configs
const packagingConfigs: Record<string, {
  box: string; lid: string; ribbon: string; inner: string;
  roughness: number; metalness: number; lidRoughness: number; lidMetalness: number;
  borderColor: string; accentColor: string; labelBg: string;
  texture: "kraft" | "velvet" | "wood" | "recycled";
}> = {
  standard: {
    box: "#C4956A", lid: "#D4A574", ribbon: "#8B4513", inner: "#F5E6D3",
    roughness: 0.85, metalness: 0, lidRoughness: 0.85, lidMetalness: 0,
    borderColor: "#A0764D", accentColor: "#8B4513", labelBg: "#F5E6D3",
    texture: "kraft",
  },
  premium: {
    box: "#1A0A3E", lid: "#2A1A5E", ribbon: "#D946EF", inner: "#F0E8FF",
    roughness: 0.15, metalness: 0.4, lidRoughness: 0.1, lidMetalness: 0.5,
    borderColor: "#D946EF", accentColor: "#8B5CF6", labelBg: "#2A1A5E",
    texture: "velvet",
  },
  luxury: {
    box: "#3D2B1F", lid: "#4D3B2F", ribbon: "#DAA520", inner: "#FFF8DC",
    roughness: 0.35, metalness: 0.15, lidRoughness: 0.3, lidMetalness: 0.2,
    borderColor: "#DAA520", accentColor: "#B8860B", labelBg: "#2A1A0A",
    texture: "wood",
  },
  eco: {
    box: "#8B9A6B", lid: "#9BAA7B", ribbon: "#4A6B2A", inner: "#F0F5E8",
    roughness: 0.9, metalness: 0, lidRoughness: 0.9, lidMetalness: 0,
    borderColor: "#5D7A3A", accentColor: "#3D5A1A", labelBg: "#E8F0D8",
    texture: "recycled",
  },
};

function ProductItem({ position, image, name, index }: {
  position: [number, number, number]; image?: string; name: string; index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = image ? useLoader(THREE.TextureLoader, image) : null;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2 + index * 1.5) * 0.015;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} position={position} castShadow>
        <boxGeometry args={[0.35, 0.35, 0.04]} />
        <meshStandardMaterial
          color="#ffffff"
          map={texture}
          roughness={0.4}
          metalness={0.02}
        />
      </mesh>
      {/* Product shadow on box floor */}
      <mesh position={[position[0], 0.02, position[2]]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.32, 0.32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.06} />
      </mesh>
    </group>
  );
}

function StandardBox({ ribbonColor, productImages, gridPositions }: {
  ribbonColor: string; productImages: any[]; gridPositions: [number, number, number][];
}) {
  const cfg = packagingConfigs.standard;
  return (
    <group>
      {/* Main box body - kraft paper look */}
      <RoundedBox args={[2, 0.7, 1.4]} radius={0.03} position={[0, 0, 0]}>
        <meshStandardMaterial color={cfg.box} roughness={cfg.roughness} metalness={cfg.metalness} />
      </RoundedBox>
      {/* Kraft texture lines */}
      {[-0.5, 0, 0.5].map((x, i) => (
        <mesh key={`kl-${i}`} position={[x, 0.351, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.003, 1.35]} />
          <meshBasicMaterial color={cfg.borderColor} transparent opacity={0.2} />
        </mesh>
      ))}
      {/* Inner */}
      <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.9, 1.3]} />
        <meshStandardMaterial color={cfg.inner} roughness={0.9} />
      </mesh>
      {/* Simple ribbon cross */}
      <RoundedBox args={[2.02, 0.04, 0.1]} radius={0.008} position={[0, 0.36, 0]}>
        <meshStandardMaterial color={ribbonColor} roughness={0.35} metalness={0.15} />
      </RoundedBox>
      <RoundedBox args={[0.1, 0.04, 1.42]} radius={0.008} position={[0, 0.36, 0]}>
        <meshStandardMaterial color={ribbonColor} roughness={0.35} metalness={0.15} />
      </RoundedBox>
      {/* Simple bow */}
      <group position={[0, 0.4, 0]}>
        <mesh rotation={[0, 0, Math.PI / 5]}>
          <torusGeometry args={[0.07, 0.02, 8, 16, Math.PI]} />
          <meshStandardMaterial color={ribbonColor} roughness={0.3} metalness={0.15} />
        </mesh>
        <mesh rotation={[0, 0, -Math.PI / 5 + Math.PI]}>
          <torusGeometry args={[0.07, 0.02, 8, 16, Math.PI]} />
          <meshStandardMaterial color={ribbonColor} roughness={0.3} metalness={0.15} />
        </mesh>
        <mesh><sphereGeometry args={[0.03, 8, 8]} /><meshStandardMaterial color={ribbonColor} roughness={0.3} /></mesh>
      </group>
      {/* Lid - hinged open */}
      <group position={[0, 0.35, -0.7]} rotation={[-0.6, 0, 0]}>
        <RoundedBox args={[2.05, 0.12, 1.45]} radius={0.03} position={[0, 0, 0.725]}>
          <meshStandardMaterial color={cfg.lid} roughness={cfg.lidRoughness} metalness={cfg.lidMetalness} />
        </RoundedBox>
        <mesh position={[0, -0.04, 0.725]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.9, 1.3]} />
          <meshStandardMaterial color={cfg.inner} roughness={0.9} />
        </mesh>
        <Text position={[0, -0.055, 0.725]} rotation={[Math.PI / 2, Math.PI, 0]} fontSize={0.12} color={cfg.borderColor} anchorX="center" anchorY="middle" letterSpacing={0.12}>
          LYKITT
        </Text>
        <Text position={[0, -0.055, 0.45]} rotation={[Math.PI / 2, Math.PI, 0]} fontSize={0.05} color={cfg.borderColor} anchorX="center" anchorY="middle" letterSpacing={0.2}>
          ✦ MAGIC BOX ✦
        </Text>
      </group>
      {/* Front label */}
      <mesh position={[0, 0.05, 0.705]}>
        <planeGeometry args={[1.0, 0.25]} />
        <meshStandardMaterial color={cfg.labelBg} roughness={0.7} />
      </mesh>
      <Text position={[0, 0.08, 0.71]} fontSize={0.06} color={cfg.borderColor} anchorX="center" anchorY="middle" letterSpacing={0.15}>
        LYKITT MAGIC BOX
      </Text>
      <Text position={[0, 0.01, 0.71]} fontSize={0.03} color={cfg.accentColor} anchorX="center" anchorY="middle" letterSpacing={0.1}>
        LYKITT AIR
      </Text>
      {/* Products */}
      <Suspense fallback={null}>
        {productImages.map((p, i) => gridPositions[i] && (
          <ProductItem key={p.id} position={gridPositions[i]} image={p.image} name={p.name} index={i} />
        ))}
      </Suspense>
    </group>
  );
}

function PremiumBox({ ribbonColor, productImages, gridPositions }: {
  ribbonColor: string; productImages: any[]; gridPositions: [number, number, number][];
}) {
  const cfg = packagingConfigs.premium;
  return (
    <group>
      {/* Main body - sleek magnetic box */}
      <RoundedBox args={[2, 0.75, 1.4]} radius={0.06} position={[0, 0, 0]} smoothness={4}>
        <meshStandardMaterial color={cfg.box} roughness={cfg.roughness} metalness={cfg.metalness} />
      </RoundedBox>
      {/* Metallic edge trim */}
      {[0.375, -0.375].map((y, i) => (
        <mesh key={`et-${i}`} position={[0, y, 0]}>
          <boxGeometry args={[2.02, 0.008, 1.42]} />
          <meshStandardMaterial color={cfg.borderColor} roughness={0.1} metalness={0.8} />
        </mesh>
      ))}
      {/* Glowing accent strip */}
      <mesh position={[0, 0, 0.705]}>
        <boxGeometry args={[2.01, 0.02, 0.005]} />
        <meshStandardMaterial color={cfg.borderColor} roughness={0.05} metalness={0.9} emissive={cfg.borderColor} emissiveIntensity={0.3} />
      </mesh>
      {/* Inner - velvet look */}
      <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.88, 1.28]} />
        <meshStandardMaterial color={cfg.inner} roughness={0.95} />
      </mesh>
      {/* Magnetic closure ribbon */}
      <RoundedBox args={[0.6, 0.05, 0.04]} radius={0.01} position={[0, 0.38, 0.72]}>
        <meshStandardMaterial color={cfg.borderColor} roughness={0.05} metalness={0.9} />
      </RoundedBox>
      {/* Lid */}
      <group position={[0, 0.38, -0.7]} rotation={[-0.55, 0, 0]}>
        <RoundedBox args={[2.05, 0.14, 1.45]} radius={0.06} position={[0, 0, 0.725]} smoothness={4}>
          <meshStandardMaterial color={cfg.lid} roughness={cfg.lidRoughness} metalness={cfg.lidMetalness} />
        </RoundedBox>
        {/* Inner lid */}
        <mesh position={[0, -0.04, 0.725]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.88, 1.28]} />
          <meshStandardMaterial color={cfg.inner} roughness={0.95} />
        </mesh>
        {/* Embossed LYKITT logo */}
        <Text position={[0, -0.058, 0.725]} rotation={[Math.PI / 2, Math.PI, 0]} fontSize={0.14} color={cfg.borderColor} anchorX="center" anchorY="middle" letterSpacing={0.15}>
          LYKITT
        </Text>
        <Text position={[0, -0.058, 0.43]} rotation={[Math.PI / 2, Math.PI, 0]} fontSize={0.045} color={cfg.accentColor} anchorX="center" anchorY="middle" letterSpacing={0.25}>
          PREMIUM COLLECTION
        </Text>
      </group>
      {/* Front branding */}
      <Text position={[0, 0.08, 0.71]} fontSize={0.07} color={cfg.borderColor} anchorX="center" anchorY="middle" letterSpacing={0.2}>
        LYKITT
      </Text>
      <Text position={[0, 0.01, 0.71]} fontSize={0.035} color={cfg.accentColor} anchorX="center" anchorY="middle" letterSpacing={0.15}>
        ✦ MAGIC BOX ✦
      </Text>
      <Text position={[0, -0.04, 0.71]} fontSize={0.025} color="#9F8FBF" anchorX="center" anchorY="middle" letterSpacing={0.1}>
        LYKITT AIR
      </Text>
      {/* Corner accents */}
      {[[-0.98, 0.375, 0.68], [0.98, 0.375, 0.68], [-0.98, -0.35, 0.68], [0.98, -0.35, 0.68]].map((pos, i) => (
        <mesh key={`ca-${i}`} position={pos as [number, number, number]}>
          <boxGeometry args={[0.06, 0.06, 0.005]} />
          <meshStandardMaterial color={cfg.borderColor} roughness={0.05} metalness={0.9} />
        </mesh>
      ))}
      <Suspense fallback={null}>
        {productImages.map((p, i) => gridPositions[i] && (
          <ProductItem key={p.id} position={gridPositions[i]} image={p.image} name={p.name} index={i} />
        ))}
      </Suspense>
    </group>
  );
}

function LuxuryBox({ ribbonColor, productImages, gridPositions }: {
  ribbonColor: string; productImages: any[]; gridPositions: [number, number, number][];
}) {
  const cfg = packagingConfigs.luxury;
  return (
    <group>
      {/* Wooden box body */}
      <RoundedBox args={[2.1, 0.8, 1.5]} radius={0.04} position={[0, 0, 0]}>
        <meshStandardMaterial color={cfg.box} roughness={cfg.roughness} metalness={cfg.metalness} />
      </RoundedBox>
      {/* Wood grain strips */}
      {[-0.7, -0.35, 0, 0.35, 0.7].map((x, i) => (
        <mesh key={`wg-${i}`} position={[x, 0, 0.755]}>
          <planeGeometry args={[0.003, 0.75]} />
          <meshBasicMaterial color="#2A1A0A" transparent opacity={0.15} />
        </mesh>
      ))}
      {/* Gold metal corners */}
      {[
        [-1.05, 0.4, 0.75], [1.05, 0.4, 0.75], [-1.05, -0.4, 0.75], [1.05, -0.4, 0.75],
        [-1.05, 0.4, -0.75], [1.05, 0.4, -0.75], [-1.05, -0.4, -0.75], [1.05, -0.4, -0.75],
      ].map((pos, i) => (
        <mesh key={`gc-${i}`} position={pos as [number, number, number]}>
          <boxGeometry args={[0.08, 0.08, 0.08]} />
          <meshStandardMaterial color={cfg.ribbon} roughness={0.1} metalness={0.85} />
        </mesh>
      ))}
      {/* Gold hinges on back */}
      {[-0.5, 0.5].map((x, i) => (
        <mesh key={`h-${i}`} position={[x, 0.4, -0.755]}>
          <boxGeometry args={[0.15, 0.06, 0.03]} />
          <meshStandardMaterial color={cfg.ribbon} roughness={0.1} metalness={0.85} />
        </mesh>
      ))}
      {/* Satin lining inside */}
      <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.98, 1.38]} />
        <meshStandardMaterial color={cfg.inner} roughness={0.2} metalness={0.05} />
      </mesh>
      {/* Inner wall lining */}
      {[0.67, -0.67].map((z, i) => (
        <mesh key={`iw-${i}`} position={[0, 0.12, z]}>
          <planeGeometry args={[1.98, 0.55]} />
          <meshStandardMaterial color={cfg.inner} roughness={0.2} metalness={0.05} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* Gold latch/clasp */}
      <group position={[0, 0.1, 0.76]}>
        <mesh>
          <boxGeometry args={[0.2, 0.12, 0.03]} />
          <meshStandardMaterial color={cfg.ribbon} roughness={0.08} metalness={0.9} />
        </mesh>
        <mesh position={[0, -0.03, 0.01]}>
          <cylinderGeometry args={[0.02, 0.02, 0.04, 8]} />
          <meshStandardMaterial color={cfg.ribbon} roughness={0.08} metalness={0.9} />
        </mesh>
      </group>
      {/* Lid - wooden */}
      <group position={[0, 0.4, -0.75]} rotation={[-0.5, 0, 0]}>
        <RoundedBox args={[2.12, 0.15, 1.52]} radius={0.04} position={[0, 0, 0.76]}>
          <meshStandardMaterial color={cfg.lid} roughness={cfg.lidRoughness} metalness={cfg.lidMetalness} />
        </RoundedBox>
        {/* Inner satin lining */}
        <mesh position={[0, -0.05, 0.76]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.98, 1.38]} />
          <meshStandardMaterial color={cfg.inner} roughness={0.2} metalness={0.05} />
        </mesh>
        {/* Gold engraved LYKITT */}
        <Text position={[0, -0.065, 0.76]} rotation={[Math.PI / 2, Math.PI, 0]} fontSize={0.15} color={cfg.ribbon} anchorX="center" anchorY="middle" letterSpacing={0.15}>
          LYKITT
        </Text>
        <Text position={[0, -0.065, 0.46]} rotation={[Math.PI / 2, Math.PI, 0]} fontSize={0.04} color={cfg.accentColor} anchorX="center" anchorY="middle" letterSpacing={0.3}>
          LUXURY COLLECTOR'S EDITION
        </Text>
        {/* Decorative gold border on lid inner */}
        <mesh position={[0, -0.055, 0.76]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.55, 0.58, 32]} />
          <meshStandardMaterial color={cfg.ribbon} roughness={0.08} metalness={0.9} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Front gold plaque */}
      <mesh position={[0, 0.05, 0.755]}>
        <planeGeometry args={[1.0, 0.25]} />
        <meshStandardMaterial color={cfg.labelBg} roughness={0.15} metalness={0.3} />
      </mesh>
      <Text position={[0, 0.08, 0.76]} fontSize={0.055} color={cfg.ribbon} anchorX="center" anchorY="middle" letterSpacing={0.2}>
        LYKITT MAGIC BOX
      </Text>
      <Text position={[0, 0.02, 0.76]} fontSize={0.03} color={cfg.accentColor} anchorX="center" anchorY="middle" letterSpacing={0.15}>
        LYKITT AIR • EST. 2024
      </Text>
      <Suspense fallback={null}>
        {productImages.map((p, i) => gridPositions[i] && (
          <ProductItem key={p.id} position={gridPositions[i]} image={p.image} name={p.name} index={i} />
        ))}
      </Suspense>
    </group>
  );
}

function EcoBox({ ribbonColor, productImages, gridPositions }: {
  ribbonColor: string; productImages: any[]; gridPositions: [number, number, number][];
}) {
  const cfg = packagingConfigs.eco;
  return (
    <group>
      {/* Recycled paper body */}
      <RoundedBox args={[2, 0.7, 1.4]} radius={0.02} position={[0, 0, 0]}>
        <meshStandardMaterial color={cfg.box} roughness={cfg.roughness} metalness={cfg.metalness} />
      </RoundedBox>
      {/* Recycled paper texture - horizontal fibers */}
      {[-0.2, -0.1, 0, 0.1, 0.2].map((y, i) => (
        <mesh key={`rf-${i}`} position={[0, y, 0.705]}>
          <planeGeometry args={[1.98, 0.002]} />
          <meshBasicMaterial color="#7A8A5B" transparent opacity={0.15} />
        </mesh>
      ))}
      {/* Jute twine wrap - horizontal */}
      <mesh position={[0, 0.15, 0]}>
        <torusGeometry args={[1.15, 0.015, 6, 4]} />
        <meshStandardMaterial color="#8B7355" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <torusGeometry args={[1.15, 0.015, 6, 4]} />
        <meshStandardMaterial color="#8B7355" roughness={0.95} />
      </mesh>
      {/* Jute twine vertical */}
      <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.88, 0.015, 6, 4]} />
        <meshStandardMaterial color="#8B7355" roughness={0.95} />
      </mesh>
      {/* Inner */}
      <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.88, 1.28]} />
        <meshStandardMaterial color={cfg.inner} roughness={0.95} />
      </mesh>
      {/* Small leaf decoration */}
      <group position={[0, 0.36, 0]}>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[0.15, 0.08]} />
          <meshStandardMaterial color="#4A6B2A" roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[0, 0, -Math.PI / 4]}>
          <planeGeometry args={[0.15, 0.08]} />
          <meshStandardMaterial color="#5D7A3A" roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Lid */}
      <group position={[0, 0.35, -0.7]} rotation={[-0.6, 0, 0]}>
        <RoundedBox args={[2.05, 0.1, 1.45]} radius={0.02} position={[0, 0, 0.725]}>
          <meshStandardMaterial color={cfg.lid} roughness={cfg.lidRoughness} metalness={cfg.lidMetalness} />
        </RoundedBox>
        <mesh position={[0, -0.04, 0.725]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.88, 1.28]} />
          <meshStandardMaterial color={cfg.inner} roughness={0.95} />
        </mesh>
        <Text position={[0, -0.048, 0.725]} rotation={[Math.PI / 2, Math.PI, 0]} fontSize={0.12} color={cfg.accentColor} anchorX="center" anchorY="middle" letterSpacing={0.12}>
          LYKITT
        </Text>
        <Text position={[0, -0.048, 0.45]} rotation={[Math.PI / 2, Math.PI, 0]} fontSize={0.04} color={cfg.borderColor} anchorX="center" anchorY="middle" letterSpacing={0.2}>
          ♻ ECO FRIENDLY ♻
        </Text>
      </group>
      {/* Eco stamp on front */}
      <mesh position={[0, 0.05, 0.705]}>
        <planeGeometry args={[0.9, 0.22]} />
        <meshStandardMaterial color={cfg.labelBg} roughness={0.85} />
      </mesh>
      <Text position={[0, 0.08, 0.71]} fontSize={0.055} color={cfg.accentColor} anchorX="center" anchorY="middle" letterSpacing={0.15}>
        LYKITT MAGIC BOX
      </Text>
      <Text position={[0, 0.02, 0.71]} fontSize={0.025} color={cfg.borderColor} anchorX="center" anchorY="middle" letterSpacing={0.1}>
        LYKITT AIR • 100% RECYCLABLE
      </Text>
      <Suspense fallback={null}>
        {productImages.map((p, i) => gridPositions[i] && (
          <ProductItem key={p.id} position={gridPositions[i]} image={p.image} name={p.name} index={i} />
        ))}
      </Suspense>
    </group>
  );
}

function GiftBoxScene({ packaging, colorTheme, productImages }: {
  packaging: string; colorTheme: string; productImages: { id: string; name: string; image?: string }[];
}) {
  const boxRef = useRef<THREE.Group>(null);
  const theme = colorThemes.find((c) => c.id === colorTheme);
  const ribbonColor = theme?.colors[0] || packagingConfigs[packaging]?.ribbon || "#D946EF";

  useFrame((state) => {
    if (boxRef.current) {
      boxRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.12 - 0.3;
    }
  });

  const gridPositions: [number, number, number][] = useMemo(() => {
    const count = Math.min(productImages.length, 9);
    const cols = Math.min(3, count);
    const rows = Math.ceil(count / cols);
    const positions: [number, number, number][] = [];
    for (let i = 0; i < count; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = (col - (cols - 1) / 2) * 0.45;
      const z = (row - (rows - 1) / 2) * 0.45;
      positions.push([x, 0.15, z]);
    }
    return positions;
  }, [productImages.length]);

  const BoxComponent = {
    standard: StandardBox,
    premium: PremiumBox,
    luxury: LuxuryBox,
    eco: EcoBox,
  }[packaging] || StandardBox;

  return (
    <group ref={boxRef} position={[0, -0.3, 0]}>
      <BoxComponent ribbonColor={ribbonColor} productImages={productImages} gridPositions={gridPositions} />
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
  const pkgLabel = {
    standard: "Standard Gift Box",
    premium: "Premium LYKITT Box",
    luxury: "Luxury Collector's Box",
    eco: "Eco-Friendly Wrap",
  }[packaging] || "Gift Box";

  return (
    <div className="w-full max-w-lg mx-auto mb-8">
      <div className="relative rounded-2xl overflow-hidden border border-border bg-gradient-to-b from-muted/30 to-background" style={{ height: "400px" }}>
        <Canvas
          camera={{ position: [2.8, 2.2, 2.8], fov: 32 }}
          shadows
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 8, 5]} intensity={1.1} castShadow shadow-mapSize={1024} />
          <directionalLight position={[-3, 4, -2]} intensity={0.25} />
          <pointLight position={[0, 3, 0]} intensity={0.3} color={theme?.colors[0] || "#ffffff"} />
          <spotLight position={[2, 5, 2]} intensity={0.4} angle={0.4} penumbra={0.8} castShadow />

          <Suspense fallback={null}>
            <GiftBoxScene packaging={packaging} colorTheme={colorTheme} productImages={productImages} />
            <Environment preset="studio" />
          </Suspense>

          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.72, 0]} receiveShadow>
            <planeGeometry args={[6, 6]} />
            <shadowMaterial opacity={0.12} />
          </mesh>

          <OrbitControls
            enableZoom={true}
            enablePan={false}
            minPolarAngle={0.3}
            maxPolarAngle={Math.PI / 2.2}
            minDistance={2.5}
            maxDistance={7}
            autoRotate
            autoRotateSpeed={0.6}
          />
        </Canvas>

        {/* Overlay badge */}
        <div className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border shadow-sm">
          <span className="text-xs font-bold text-foreground">{pkgLabel}</span>
        </div>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border shadow-sm">
          {theme?.colors.map((c) => (
            <div key={c} className="h-3 w-3 rounded-full border border-border/50" style={{ backgroundColor: c }} />
          ))}
          <span className="text-xs font-semibold text-muted-foreground">
            {selectedProducts.length} items • Drag to rotate
          </span>
        </div>
      </div>
    </div>
  );
};
