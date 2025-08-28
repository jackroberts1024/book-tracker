// app/style-guide/page.js
"use client";
import theme from "../theme";

const SHADES = ["50","100","200","300","400","500","600","700","800","900"];

const PALETTES = [
  { key: "brand", label: "Brand" },
  { key: "success", label: "Success" },
  { key: "warning", label: "Warning" },
  { key: "danger", label: "Danger" },
  { key: "info", label: "Info" },
  { key: "neutral", label: "Neutral" },
];

function Swatch({ hex, label }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="w-14 h-14 rounded-md border border-black/10"
        style={{ backgroundColor: hex }}
        title={`${label} ${hex}`}
      />
      <span className="text-xs text-gray-700">{label}</span>
      <code className="text-xs text-gray-500">{hex}</code>
    </div>
  );
}

export default function StyleGuide() {
  const { scales } = theme;

  return (
    <main className="min-h-screen bg-white text-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <header>
          <h1 className="text-2xl font-semibold">Style Guide · Rustic Palette</h1>
          <p className="text-sm text-gray-600">
            Full 50–900 scales for brand, semantic, and neutral colors.
          </p>
        </header>

        {PALETTES.map((p) => (
          <section key={p.key} className="space-y-4">
            <h2 className="text-lg font-medium">{p.label}</h2>
            <div className="grid grid-cols-10 gap-4">
              {SHADES.map((shade) => (
                <Swatch
                  key={shade}
                  hex={scales[p.key][shade]}
                  label={shade}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
