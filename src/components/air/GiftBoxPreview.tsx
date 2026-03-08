import { useMemo } from "react";
import { builderProducts, colorThemes, packagingOptions } from "@/data/giftBuilderData";
import { Sparkles } from "lucide-react";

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

const packagingStyles: Record<string, { border: string; bg: string; lid: string; label: string }> = {
  standard: {
    border: "border-amber-700/40",
    bg: "bg-gradient-to-br from-amber-100 to-amber-200",
    lid: "bg-gradient-to-br from-amber-200 to-amber-300",
    label: "Kraft Box",
  },
  premium: {
    border: "border-primary/40",
    bg: "bg-gradient-to-br from-primary/10 to-primary/20",
    lid: "bg-gradient-to-br from-primary/20 to-primary/30",
    label: "Premium Box",
  },
  luxury: {
    border: "border-amber-500/50",
    bg: "bg-gradient-to-br from-amber-900/80 to-amber-800/70",
    lid: "bg-gradient-to-br from-amber-800/80 to-amber-700/60",
    label: "Luxury Wood",
  },
  eco: {
    border: "border-green-600/40",
    bg: "bg-gradient-to-br from-green-50 to-emerald-100",
    lid: "bg-gradient-to-br from-green-100 to-emerald-200",
    label: "Eco Wrap",
  },
};

export const GiftBoxPreview = ({ selectedProducts, packaging, colorTheme }: GiftBoxPreviewProps) => {
  const theme = colorThemes.find((c) => c.id === colorTheme);
  const pkgStyle = packagingStyles[packaging] || packagingStyles.standard;
  const isLuxury = packaging === "luxury";

  const productImages = useMemo(() => {
    return selectedProducts.slice(0, 9).map((sp) => {
      const full = builderProducts.find((bp) => bp.id === sp.id);
      return { ...sp, image: full?.image };
    });
  }, [selectedProducts]);

  const accentGradient = theme
    ? `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]}, ${theme.colors[2]})`
    : undefined;

  return (
    <div className="relative w-full max-w-md mx-auto mb-8" style={{ perspective: "900px" }}>
      {/* Floating sparkles */}
      <div className="absolute -top-3 -right-3 z-20 animate-pulse">
        <Sparkles className="h-6 w-6 text-primary" />
      </div>
      <div className="absolute -bottom-2 -left-2 z-20 animate-pulse" style={{ animationDelay: "0.5s" }}>
        <Sparkles className="h-5 w-5 text-primary/60" />
      </div>

      {/* 3D Box Container */}
      <div
        className="relative transition-transform duration-700 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateX(12deg) rotateY(-8deg)",
        }}
      >
        {/* Lid (tilted open) */}
        <div
          className={`absolute -top-1 left-0 right-0 h-14 rounded-t-xl ${pkgStyle.lid} ${pkgStyle.border} border-2 border-b-0 z-10`}
          style={{
            transformOrigin: "bottom center",
            transform: "rotateX(-55deg) translateZ(4px)",
            boxShadow: "0 -8px 20px -6px rgba(0,0,0,0.15)",
          }}
        >
          {/* Lid ribbon accent */}
          <div
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-3 opacity-70 rounded-sm mx-4"
            style={{ background: accentGradient }}
          />
          {/* Brand text on lid */}
          <div className="absolute inset-0 flex items-end justify-center pb-1">
            <span
              className="text-[8px] font-bold tracking-[0.2em] uppercase opacity-40"
              style={{ color: theme?.colors[0] }}
            >
              LYKITT
            </span>
          </div>
        </div>

        {/* Main Box */}
        <div
          className={`relative rounded-xl ${pkgStyle.bg} ${pkgStyle.border} border-2 overflow-hidden`}
          style={{
            minHeight: "280px",
            boxShadow: `0 20px 50px -12px rgba(0,0,0,0.25), 0 8px 20px -8px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.3)`,
          }}
        >
          {/* Inner shadow for depth */}
          <div className="absolute inset-0 rounded-xl" style={{ boxShadow: "inset 0 4px 16px rgba(0,0,0,0.08)" }} />

          {/* Ribbon / accent stripe */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-full opacity-20 z-0"
            style={{ background: accentGradient }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-10 opacity-20 z-0"
            style={{ background: accentGradient }}
          />

          {/* Brand header inside box */}
          <div className="relative z-10 pt-4 pb-2 text-center">
            <h3
              className="text-lg font-extrabold tracking-widest uppercase"
              style={{
                background: accentGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              LYKITT
            </h3>
            <p
              className="text-[10px] font-bold tracking-[0.3em] uppercase mt-0.5"
              style={{ color: theme?.colors[1] || "hsl(var(--primary))" }}
            >
              ✦ MAGIC BOX ✦
            </p>
            {/* Theme color dots */}
            <div className="flex justify-center gap-1 mt-1.5">
              {theme?.colors.map((c) => (
                <div key={c} className="h-2 w-2 rounded-full shadow-sm" style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>

          {/* Products grid inside box */}
          <div className="relative z-10 px-4 pb-4">
            <div
              className={`grid gap-2 ${
                productImages.length <= 4
                  ? "grid-cols-2"
                  : productImages.length <= 6
                  ? "grid-cols-3"
                  : "grid-cols-3"
              }`}
            >
              {productImages.map((product, i) => (
                <div
                  key={product.id}
                  className="relative group"
                  style={{
                    transform: `translateZ(${(i % 3) * 4 + 8}px)`,
                    animation: `float-item ${2 + (i % 3) * 0.3}s ease-in-out infinite alternate`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                >
                  <div
                    className={`aspect-square rounded-lg overflow-hidden border ${
                      isLuxury ? "border-amber-500/30 bg-amber-950/20" : "border-border/50 bg-background/60"
                    } backdrop-blur-sm shadow-md`}
                    style={{
                      boxShadow: `0 4px 12px -2px rgba(0,0,0,0.15), 0 0 0 1px ${theme?.colors[0]}15`,
                    }}
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-xl">📦</div>
                    )}
                    {/* Qty badge */}
                    {product.qty > 1 && (
                      <div
                        className="absolute -top-1 -right-1 h-4 w-4 rounded-full flex items-center justify-center text-[8px] font-bold text-white shadow"
                        style={{ background: theme?.colors[0] || "hsl(var(--primary))" }}
                      >
                        {product.qty}
                      </div>
                    )}
                  </div>
                  <p className="text-[8px] text-center mt-1 font-medium text-muted-foreground truncate px-0.5">
                    {product.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Packaging label */}
          <div className="relative z-10 pb-3 text-center">
            <span
              className="inline-block text-[9px] font-semibold tracking-wider uppercase px-3 py-0.5 rounded-full border"
              style={{
                borderColor: theme?.colors[0] || "hsl(var(--border))",
                color: theme?.colors[0] || "hsl(var(--muted-foreground))",
                backgroundColor: `${theme?.colors[0]}10`,
              }}
            >
              {pkgStyle.label}
            </span>
          </div>
        </div>

        {/* Bottom shadow for 3D effect */}
        <div
          className="absolute -bottom-4 left-4 right-4 h-6 rounded-full opacity-20 blur-md"
          style={{
            background: accentGradient || "hsl(var(--foreground))",
          }}
        />
      </div>

      {/* Float animation keyframes */}
      <style>{`
        @keyframes float-item {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
};
