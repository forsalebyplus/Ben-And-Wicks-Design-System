// Generated from core/tokens.json. Run node tools/generate_core.mjs. Do not hand-edit.
const deepFreeze=o=>{if(o&&typeof o==='object'){for(const v of Object.values(o))deepFreeze(v);Object.freeze(o)}return o};
export const TOKENS=deepFreeze({
  "version": "1.20-candidate",
  "provenance": {
    "button": "tokens.json (v1.1.0 additive neutral faces; original five faces and geometry retained; CSS visual master)",
    "plates": "instrument-tokens.json",
    "marquee": "marquee-tokens.json",
    "typography": "typography-tokens.json",
    "production": "production-profiles.json",
    "semantic": "New opt-in core candidate; not a visual replacement"
  },
  "materials": {
    "bezel": {
      "gold": [
        "#fff4bc",
        "#ca8c25",
        "#714005",
        "#e9bb53",
        "#ffdf8c",
        "#885007",
        "#e8bd6c",
        "#321702"
      ],
      "rose": [
        "#ffe1d1",
        "#c98572",
        "#723b30",
        "#e8a793",
        "#ffceba",
        "#864a3a",
        "#f3bca6",
        "#391b16"
      ],
      "chrome": [
        "#ffffff",
        "#9aabb9",
        "#3a424a",
        "#c5d0d9",
        "#f0f6fc",
        "#616e79",
        "#d4dfe9",
        "#232a31"
      ],
      "bronze": [
        "#ebc28c",
        "#966339",
        "#46301b",
        "#bd8a52",
        "#e0ae76",
        "#654225",
        "#c89a66",
        "#2e1c10"
      ],
      "nickel": [
        "#aeb7c4",
        "#535c69",
        "#181b22",
        "#717a88",
        "#aeb8c4",
        "#323843",
        "#88929e",
        "#111319"
      ]
    },
    "buttonFace": {
      "gold": [
        "#ffe8a2",
        "#e9b33d",
        "#bb7d13",
        "#f4c75e",
        "#81500a",
        "#fff4c8",
        "#e3a028",
        "#351800"
      ],
      "emerald": [
        "#a0f3b0",
        "#27ac52",
        "#075a25",
        "#24b64b",
        "#063c1a",
        "#d3ffcf",
        "#29b653",
        "#fff9de"
      ],
      "ruby": [
        "#ff9eaa",
        "#ce3048",
        "#74091a",
        "#dd3040",
        "#510712",
        "#ffdcdf",
        "#e43847",
        "#fff5df"
      ],
      "sapphire": [
        "#a5dfff",
        "#277dc7",
        "#093c83",
        "#2789e4",
        "#072653",
        "#d9f2ff",
        "#389eff",
        "#fff8e7"
      ],
      "violet": [
        "#e7bbff",
        "#a23bce",
        "#56117b",
        "#b248e0",
        "#3e085a",
        "#f2dcff",
        "#b64cf0",
        "#fff7e6"
      ],
      "white": [
        "#ffffff",
        "#f2f4f6",
        "#c5cdd4",
        "#eff2f4",
        "#818b94",
        "#fffefe",
        "#e6efff",
        "#14171b"
      ],
      "black": [
        "#50565e",
        "#292e35",
        "#090a0d",
        "#262b31",
        "#020307",
        "#c0d7f0",
        "#8699b9",
        "#f9f8f5"
      ]
    },
    "plate": {
      "burgundy": [
        "#982e43",
        "#4b0c19",
        "#26040c",
        "#661425",
        "#ffe5ac"
      ],
      "gold": [
        "#fff0be",
        "#d5aa51",
        "#a87824",
        "#c38c2e",
        "#351805"
      ],
      "ruby": [
        "#e96976",
        "#b82135",
        "#650815",
        "#9d1025",
        "#fff2dd"
      ],
      "emerald": [
        "#64c68b",
        "#218447",
        "#074529",
        "#16773c",
        "#f2ffe6"
      ],
      "sapphire": [
        "#71bdf1",
        "#2463b2",
        "#102b68",
        "#195296",
        "#f1f7ff"
      ],
      "violet": [
        "#ce91ee",
        "#8a37b4",
        "#40145c",
        "#71309a",
        "#fff1ff"
      ],
      "graphite": [
        "#8e929b",
        "#424752",
        "#171a21",
        "#30343e",
        "#fff1d7"
      ],
      "white": [
        "#ffffff",
        "#f9fafb",
        "#dce1e6",
        "#f2f4f6",
        "#101216"
      ],
      "black": [
        "#26272b",
        "#101114",
        "#030405",
        "#16171a",
        "#ffffff"
      ]
    },
    "marqueeMetal": {
      "gold": [
        "#e6ce9a",
        "#9c793f",
        "#68502a",
        "#bd9d63",
        "#dfc28d"
      ],
      "chrome": [
        "#e3e8ec",
        "#929ba4",
        "#565d66",
        "#b0b9c1",
        "#d9dfe5"
      ],
      "rose": [
        "#e4c0b2",
        "#a97969",
        "#6e4942",
        "#c29486",
        "#e0b6a7"
      ],
      "bronze": [
        "#d7b58a",
        "#946b43",
        "#503827",
        "#b38b5c",
        "#cda77b"
      ],
      "nickel": [
        "#a1a7af",
        "#51565f",
        "#292d34",
        "#717781",
        "#a1a7af"
      ]
    },
    "led": {
      "amber": [
        "#ffb128",
        "#fff0b1",
        "#ff8b13"
      ],
      "ruby": [
        "#ff4353",
        "#ffd1c9",
        "#ff193b"
      ],
      "emerald": [
        "#39e87f",
        "#c7ffce",
        "#09c75a"
      ],
      "sapphire": [
        "#43adff",
        "#d7f1ff",
        "#1786ff"
      ],
      "ice": [
        "#d1eeff",
        "#ffffff",
        "#8ab6ee"
      ],
      "violet": [
        "#bd80ff",
        "#f2d9ff",
        "#943fff"
      ]
    },
    "marqueeLight": {
      "warm": "#ffcf85",
      "white": "#eaf2ff",
      "amber": "#ffb648",
      "ruby": "#ee767b",
      "emerald": "#85d9a0",
      "sapphire": "#83bafa",
      "violet": "#c8a2ed"
    },
    "semanticFinish": {
      "gold": {
        "rim": "#ac9166",
        "accent": "#e2c48f"
      },
      "chrome": {
        "rim": "#aeb7bf",
        "accent": "#e0e5ea"
      },
      "nickel": {
        "rim": "#858a92",
        "accent": "#d0d5de"
      },
      "bronze": {
        "rim": "#b58e62",
        "accent": "#e4c096"
      },
      "rose": {
        "rim": "#c49a8e",
        "accent": "#efd0c7"
      }
    }
  },
  "typography": {
    "profiles": {
      "classic": {
        "display": "Georgia, serif",
        "broadcast": "Arial, sans-serif",
        "control": "system-ui, sans-serif",
        "utility": "system-ui, sans-serif"
      },
      "theatrical": {
        "display": "Cinzel, Georgia, serif",
        "broadcast": "'Barlow Condensed', Arial, sans-serif",
        "control": "'Barlow Semi Condensed', system-ui, sans-serif",
        "utility": "Barlow, system-ui, sans-serif"
      },
      "broadcast": {
        "display": "'Barlow Condensed', Arial, sans-serif",
        "broadcast": "'Barlow Condensed', Arial, sans-serif",
        "control": "'Barlow Semi Condensed', system-ui, sans-serif",
        "utility": "Barlow, system-ui, sans-serif"
      },
      "modern": {
        "display": "Barlow, system-ui, sans-serif",
        "broadcast": "'Barlow Semi Condensed', Arial, sans-serif",
        "control": "Barlow, system-ui, sans-serif",
        "utility": "Barlow, system-ui, sans-serif"
      }
    },
    "roles": {
      "display": {
        "weight": 700,
        "lineHeight": 1.15,
        "trackingEm": 0.04
      },
      "broadcast": {
        "weight": 700,
        "lineHeight": 1.18,
        "trackingEm": 0
      },
      "control": {
        "weight": 800,
        "lineHeight": 1.2,
        "trackingEm": 0
      },
      "utility": {
        "weight": 500,
        "lineHeight": 1.45,
        "trackingEm": 0
      },
      "instrument": {
        "implementation": "original seven-segment vector",
        "fontFamily": null
      }
    }
  },
  "geometry": {
    "spacing": [
      0,
      4,
      8,
      12,
      16,
      20,
      24,
      32,
      40,
      48,
      64
    ],
    "radius": {
      "small": 6,
      "medium": 9,
      "large": 12,
      "control": 25,
      "pill": 999
    },
    "minTouch": 48,
    "button": {
      "width": 430,
      "height": 70,
      "bleed": 48,
      "shape": {
        "default": "pill",
        "pillRadius": 25,
        "bubbleRadiusRatio": 0.26
      }
    }
  },
  "appearance": {
    "mechanical": {
      "border": 3,
      "shadow": "0 3px 7px #0006,inset 0 1px 2px #0007"
    },
    "lowProfile": {
      "border": 1,
      "shadow": "0 2px 4px #0004"
    },
    "minimal": {
      "border": 1,
      "shadow": "none"
    }
  },
  "surface": {
    "smoked": {
      "well": "#151318",
      "wellInk": "#f1e5d3",
      "panel": "#272126",
      "ink": "#f1e5d3",
      "muted": "#cebfaa",
      "scheme": "dark"
    },
    "porcelain": {
      "well": "#f3f2ef",
      "wellInk": "#19191c",
      "panel": "#272126",
      "ink": "#f1e5d3",
      "muted": "#cebfaa",
      "scheme": "light"
    }
  },
  "feedback": {
    "focus": "#ffe4ad",
    "error": "#ffb9c2",
    "success": "#a6dfb4"
  },
  "motion": {
    "button": {
      "cycleMs": 8200,
      "pressMs": 70,
      "releaseMs": 145
    },
    "build": {
      "enterMs": 420,
      "exitMs": 240,
      "staggerMs": 85,
      "dissolveMs": 320
    },
    "profiles": {
      "utility": {
        "motion": 0,
        "stagger": 0,
        "lighting": false,
        "audio": false,
        "haptics": false
      },
      "polished": {
        "motion": 0.65,
        "stagger": 0.65,
        "lighting": false,
        "audio": true,
        "haptics": true
      },
      "broadcast": {
        "motion": 1,
        "stagger": 1,
        "lighting": true,
        "audio": true,
        "haptics": true
      },
      "showtime": {
        "motion": 1.35,
        "stagger": 1.25,
        "lighting": true,
        "audio": true,
        "haptics": true
      }
    }
  },
  "defaults": {
    "appearance": "lowProfile",
    "bezel": "gold",
    "buttonFace": "gold",
    "plate": "black",
    "led": "amber",
    "surface": "smoked",
    "typography": "classic",
    "production": "polished",
    "glow": true,
    "motion": true,
    "sound": true,
    "haptics": true,
    "lighting": true
  }
});
