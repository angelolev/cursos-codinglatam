// Primitivas UI compartidas por las landings con look & feel de Claude Code.
// Sin "use client": se pueden usar tanto desde server components (home) como
// desde las landings cliente (/claude, /claude-no-programadores).

// WhatsApp brand glyph
export const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.42 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// LinkedIn brand glyph
export const LinkedInIcon = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

interface FlagProps {
  // Se puede pasar un tamaño explícito (ej. para filas compactas de
  // horarios); por defecto queda igual que el uso histórico de PEFlag.
  className?: string;
}

// Peru Flag Component
export const PEFlag = ({ className = "w-5 h-5 inline-block" }: FlagProps) => (
  <svg
    className={className}
    viewBox="0 0 512 512"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect y="0" width="512" height="512" fill="#fff" />
    <rect y="0" width="170.67" height="512" fill="#D80027" />
    <rect x="341.33" width="170.67" height="512" fill="#D80027" />
  </svg>
);

// Banderas simplificadas por franjas de color, mismo estilo que PEFlag.
// Se usan como SVG (no emoji): Windows no siempre trae la fuente de emoji
// de banderas y cae al código de país en texto plano ("PE", "CO"...).
export const COFlag = ({ className = "w-5 h-5 inline-block" }: FlagProps) => (
  <svg
    className={className}
    viewBox="0 0 512 512"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="512" height="512" fill="#FCD116" />
    <rect y="256" width="512" height="128" fill="#003893" />
    <rect y="384" width="512" height="128" fill="#CE1126" />
  </svg>
);

export const ECFlag = ({ className = "w-5 h-5 inline-block" }: FlagProps) => (
  <svg
    className={className}
    viewBox="0 0 512 512"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="512" height="512" fill="#FFDD00" />
    <rect y="256" width="512" height="128" fill="#034EA2" />
    <rect y="384" width="512" height="128" fill="#ED1C24" />
  </svg>
);

export const MXFlag = ({ className = "w-5 h-5 inline-block" }: FlagProps) => (
  <svg
    className={className}
    viewBox="0 0 512 512"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="512" height="512" fill="#fff" />
    <rect width="170.67" height="512" fill="#006341" />
    <rect x="341.33" width="170.67" height="512" fill="#CE1126" />
  </svg>
);

export const ARFlag = ({ className = "w-5 h-5 inline-block" }: FlagProps) => (
  <svg
    className={className}
    viewBox="0 0 512 512"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="512" height="512" fill="#fff" />
    <rect width="512" height="170.67" fill="#75AADB" />
    <rect y="341.33" width="512" height="170.67" fill="#75AADB" />
  </svg>
);

export const CLFlag = ({ className = "w-5 h-5 inline-block" }: FlagProps) => (
  <svg
    className={className}
    viewBox="0 0 512 512"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="512" height="512" fill="#fff" />
    <rect y="256" width="512" height="256" fill="#D52B1E" />
    <rect width="256" height="256" fill="#0039A6" />
    <g transform="translate(88,88) scale(3.3)">
      <path
        fill="#fff"
        d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 19.771l-7.416 3.642 1.48-8.279L0 9.306l8.332-1.151z"
      />
    </g>
  </svg>
);

// Uppercase letter-spaced eyebrow label with a code-comment motif (// PROGRAMA)
export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-accent-deep">
    <span className="text-accent/40">{"// "}</span>
    {children}
  </span>
);

// Dark card: layered gradient surface, hairline border, inner top highlight + soft depth shadow
export const cardClass =
  "relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.055] to-white/[0.015] backdrop-blur-sm overflow-hidden shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_24px_48px_-28px_rgba(0,0,0,0.7)]";

export const TopAccent = () => (
  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent/80 via-accent/20 to-transparent" />
);

// Terminal window — chrome bar + prompt, echoing the testimonial editor tabs
export const TerminalSnippet = ({
  title = "claude — zsh",
  command = "claude",
  prompt = "Crea una app fullstack",
  result = "Planificando arquitectura…",
  className = "",
}: {
  title?: string;
  command?: string;
  prompt?: string;
  result?: string;
  // Permite que una superficie ensanche la ventana (p. ej. cuando ocupa toda
  // una columna del hero en lugar de ir centrada en el ancho por defecto).
  className?: string;
}) => (
  <div
    className={`mx-auto max-w-md overflow-hidden rounded-xl border border-white/10 bg-black/50 font-mono text-left shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] ${className}`}
  >
    <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      </span>
      <span className="ml-1 text-xs text-white/40">{title}</span>
    </div>
    <div className="px-5 py-4 text-sm leading-relaxed">
      <div className="text-terminal-green">
        <span className="text-accent">$</span> {command}
      </div>
      <div className="mt-1 text-white/55">
        &quot;{prompt}&quot;
        <span className="animate-caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
      </div>
      <div className="mt-2 text-white/30">
        <span className="text-terminal-green">✓</span> {result}
      </div>
    </div>
  </div>
);
