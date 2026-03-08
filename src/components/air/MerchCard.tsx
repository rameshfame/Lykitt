import { useState, useRef, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Plus, ZoomIn, ZoomOut, RotateCcw, Search } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { type MerchItem } from "@/data/airMerchData";

// Map color names to actual CSS colors for tinting
const colorMap: Record<string, string> = {
  // Basics
  "Black": "#1a1a1a", "White": "#f5f5f5", "Grey": "#808080", "Navy": "#1e3a5f",
  "Red": "#dc2626", "Blue": "#2563eb", "Green": "#16a34a", "Orange": "#ea580c",
  "Pink": "#ec4899", "Purple": "#9333ea", "Yellow": "#eab308", "Brown": "#92400e",
  "Cream": "#fdf5e6", "Beige": "#d4b896", "Ivory": "#fffff0", "Tan": "#d2b48c",
  // Fashion colors
  "Rose": "#f43f5e", "Teal": "#14b8a6", "Midnight": "#1e1b4b", "Wine": "#722f37",
  "Burgundy": "#800020", "Olive": "#6b7f3b", "Charcoal": "#36454f", "Sage": "#9caf88",
  "Coral": "#ff7f50", "Lavender": "#b4a7d6", "Peach": "#ffcba4", "Mint": "#98fb98",
  "Mauve": "#c08497", "Indigo": "#3f51b5", "Maroon": "#800000", "Khaki": "#c3b091",
  "Aqua": "#00d4ff", "Lime": "#84cc16", "Blush": "#de5d83", "Lilac": "#c8a2c8",
  "Forest": "#228b22", "Oatmeal": "#d8c8a8", "Camel": "#c19a6b",
  // Specialty
  "Sky Blue": "#87ceeb", "Dusty Blue": "#6c8ebf", "Dusty Rose": "#dcae96",
  "Ocean Blue": "#0077be", "Rose Gold": "#b76e79", "Neon Green": "#39ff14",
  "Royal Blue": "#4169e1", "Matte Black": "#28282b", "Off-White": "#faf9f6",
  "Washed Black": "#3d3d3d", "Tie-Dye": "#ff69b4", "Forest Green": "#228b22",
  "Pink Glitter": "#ff69b4", "Blue Glitter": "#6495ed", "Purple Glitter": "#9370db",
  "Gold Glitter": "#ffd700", "Gold": "#ffd700", "Silver": "#c0c0c0",
  "Turmeric": "#e8b830", "Pomegranate": "#c0392b",
  // Goggles
  "Rainbow": "#ff6b6b", "Neon Yellow": "#ffff00", "Neon Pink": "#ff1493",
  "Electric Blue": "#0000ff", "Holographic": "#e0b0ff", "Gunmetal": "#536878",
  "Carbon": "#4a4a4a", "Titanium": "#878681", "Carbon Fiber": "#3c3c3c", "Champagne": "#f7e7ce",
  // Compound colors - use first color
  "Black/Smoke": "#1a1a1a", "Black/Gold": "#1a1a1a", "Black/Pink": "#1a1a1a",
  "Gold/Green": "#ffd700", "Gold/Brown": "#ffd700", "Gold/Dark": "#ffd700",
  "Silver/Blue": "#c0c0c0", "Silver/Grey": "#c0c0c0",
  "Rose Gold/Pink": "#b76e79", "Rose Gold/Brown": "#b76e79",
  "Tortoise": "#8b6914", "Pink/Mirror": "#ec4899", "Blue/Mirror": "#2563eb",
  "Matte Black/Red": "#1a1a1a", "White/Blue": "#f5f5f5", "White/Red": "#f5f5f5",
  "White/Teal": "#f5f5f5", "Grey/Neon": "#808080", "Grey/Rose": "#808080",
  "Clear/Aqua": "#00d4ff", "Smoke/Black": "#696969", "Mirror/Gold": "#ffd700",
  "Teal/White": "#14b8a6", "Clear/Blue": "#87ceeb", "Blue/White": "#2563eb",
  "Pink/Clear": "#ec4899", "Blue/Yellow": "#2563eb", "Green/Orange": "#16a34a",
  "Navy/White": "#1e3a5f", "Navy/Orange": "#1e3a5f", "Navy/Silver": "#1e3a5f",
  "Red/Black": "#dc2626", "Black/Red": "#1a1a1a",
  "Burgundy/Rose": "#800020", "Tortoise/Amber": "#8b6914",
  "Aqua/Clear": "#00d4ff", "Pink/White": "#ec4899",
  "Carbon/Yellow": "#4a4a4a", "Berry/Silver": "#8e4585",
  "White Marble": "#f0ece2", "Midnight Blue": "#191970",
  "Gradient Purple": "#7c3aed", "Steel": "#71797e",
  "Camo": "#5c6d47", "All Black": "#1a1a1a",
  "Natural": "#f5f0e1", "Pastel Pink": "#fadadd", "Pastel Gradient": "#f0c6e0",
  "Neon": "#39ff14",
  // Specific
  "Tropical": "#20b2aa", "Ocean": "#006994", "Sunset": "#fd5e53", "Palm Green": "#2e8b57",
};

function getColorHex(colorName: string): string | null {
  return colorMap[colorName] || null;
}

interface MerchCardProps {
  item: MerchItem;
}

const MerchCard = ({ item }: MerchCardProps) => {
  const [selectedColor, setSelectedColor] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const panStart = useRef({ x: 0, y: 0 });
  const { addItem } = useCart();

  const activeColor = item.colors[selectedColor];
  const colorHex = getColorHex(activeColor);
  const showTint = selectedColor !== 0 && colorHex;

  const handleZoomIn = useCallback(() => setZoomLevel((z) => Math.min(z + 0.5, 4)), []);
  const handleZoomOut = useCallback(() => setZoomLevel((z) => Math.max(z - 0.5, 0.5)), []);
  const handleReset = useCallback(() => { setZoomLevel(1); setPan({ x: 0, y: 0 }); }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (zoomLevel <= 1) return;
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    panStart.current = { ...pan };
  }, [zoomLevel, pan]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current) return;
    setPan({
      x: panStart.current.x + (e.clientX - dragStart.current.x),
      y: panStart.current.y + (e.clientY - dragStart.current.y),
    });
  }, []);

  const handleMouseUp = useCallback(() => { isDragging.current = false; }, []);

  return (
    <>
      <Card hover variant="elevated" className="group overflow-hidden">
        <div
          className="h-52 bg-muted/30 flex items-center justify-center overflow-hidden p-4 relative cursor-pointer"
          onClick={() => { setZoomOpen(true); setZoomLevel(1); setPan({ x: 0, y: 0 }); }}
        >
          <img
            src={item.image}
            alt={`${item.name} in ${activeColor}`}
            className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
            style={showTint ? { filter: "grayscale(0.3) brightness(0.95)" } : undefined}
          />
          {showTint && (
            <div
              className="absolute inset-0 mix-blend-color opacity-40 pointer-events-none transition-all duration-300"
              style={{ backgroundColor: colorHex }}
            />
          )}
          {selectedColor !== 0 && (
            <Badge className="absolute top-2 left-2 text-[10px] bg-background/80 text-foreground border-none backdrop-blur-sm">
              {activeColor}
            </Badge>
          )}
          <div className="absolute bottom-2 right-2 bg-background/80 backdrop-blur-sm rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
        </div>
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-2 gap-2">
          <h3 className="font-bold text-sm leading-tight">{item.name}</h3>
          <div className="flex flex-wrap gap-1 flex-shrink-0">
            {item.tag && (
              <Badge className="text-[10px] bg-primary/10 text-primary border-none whitespace-nowrap">
                {item.tag}
              </Badge>
            )}
            <Badge variant="outline" className="text-[10px] capitalize whitespace-nowrap">
              {item.season === "allseason" ? "All-Season" : item.season}
            </Badge>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mb-3">{item.desc}</p>
        {item.colors.length > 0 && (
          <div className="mb-3">
            <p className="text-xs text-muted-foreground mb-1">Colors:</p>
            <div className="flex flex-wrap gap-1.5">
              {item.colors.map((c, idx) => {
                const hex = getColorHex(c);
                return (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(idx)}
                    title={c}
                    className={`relative w-6 h-6 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                      selectedColor === idx
                        ? "border-primary ring-2 ring-primary/30 scale-110"
                        : "border-border hover:border-primary/50"
                    }`}
                    style={{
                      backgroundColor: hex || "#ccc",
                      boxShadow: selectedColor === idx ? `0 0 8px ${hex || "#ccc"}40` : undefined,
                    }}
                  >
                    {selectedColor === idx && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor:
                              hex && isLightColor(hex) ? "#000" : "#fff",
                          }}
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{activeColor}</p>
          </div>
        )}
        {item.sizes && item.sizes.length > 0 && (
          <div className="mb-3">
            <p className="text-xs text-muted-foreground mb-1">Sizes:</p>
            <div className="flex flex-wrap gap-1">
              {item.sizes.map((s) => (
                <span key={s} className="text-[10px] px-2 py-0.5 rounded bg-muted font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-primary">₹{item.price}</span>
          <Button
            variant="gradient"
            size="sm"
            onClick={() =>
              addItem({
                id: item.id,
                name: `${item.name} (${activeColor})`,
                price: item.price,
                category: "Merchandise",
              })
            }
          >
            <Plus className="h-3 w-3 mr-1" /> Add
          </Button>
        </div>
      </CardContent>
      </Card>

      {/* Zoom Dialog */}
      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-3xl w-[95vw] max-h-[90vh] p-0 overflow-hidden">
          <DialogTitle className="sr-only">{item.name} - Detailed View</DialogTitle>
          <DialogDescription className="sr-only">Zoom and pan to inspect {item.name} in detail</DialogDescription>
          <div className="flex flex-col">
            {/* Controls */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm">{item.name}</h3>
                <Badge className="text-[10px] bg-primary/10 text-primary border-none">{activeColor}</Badge>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={handleZoomOut} disabled={zoomLevel <= 0.5}>
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <span className="text-xs font-medium w-12 text-center text-muted-foreground">{Math.round(zoomLevel * 100)}%</span>
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={handleZoomIn} disabled={zoomLevel >= 4}>
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 ml-1" onClick={handleReset}>
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </div>
            {/* Image area */}
            <div
              className="relative w-full h-[60vh] bg-muted/20 overflow-hidden select-none"
              style={{ cursor: zoomLevel > 1 ? "grab" : "zoom-in" }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onClick={() => { if (zoomLevel === 1) handleZoomIn(); }}
              onWheel={(e) => { e.preventDefault(); e.deltaY < 0 ? handleZoomIn() : handleZoomOut(); }}
            >
              <div
                className="w-full h-full flex items-center justify-center transition-transform duration-150"
                style={{
                  transform: `scale(${zoomLevel}) translate(${pan.x / zoomLevel}px, ${pan.y / zoomLevel}px)`,
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-w-full max-h-full object-contain pointer-events-none"
                  style={showTint ? { filter: "grayscale(0.3) brightness(0.95)" } : undefined}
                  draggable={false}
                />
                {showTint && (
                  <div
                    className="absolute inset-0 mix-blend-color opacity-40 pointer-events-none"
                    style={{ backgroundColor: colorHex }}
                  />
                )}
              </div>
            </div>
            {/* Color swatches in dialog */}
            {item.colors.length > 1 && (
              <div className="flex items-center gap-2 px-4 py-3 border-t border-border bg-muted/30">
                <span className="text-xs text-muted-foreground">Color:</span>
                <div className="flex flex-wrap gap-1.5">
                  {item.colors.map((c, idx) => {
                    const hex = getColorHex(c);
                    return (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(idx)}
                        title={c}
                        className={`relative w-6 h-6 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                          selectedColor === idx
                            ? "border-primary ring-2 ring-primary/30 scale-110"
                            : "border-border hover:border-primary/50"
                        }`}
                        style={{ backgroundColor: hex || "#ccc" }}
                      >
                        {selectedColor === idx && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: hex && isLightColor(hex) ? "#000" : "#fff" }} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-medium ml-1">{activeColor}</span>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

function isLightColor(hex: string): boolean {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

export default MerchCard;
