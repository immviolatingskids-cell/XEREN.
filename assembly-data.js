window.assemblyData={
  "canvas": [
    1800,
    760
  ],
  "units": "pixels; positions are image centers",
  "note": "Conceptual single-earcup stack; not exact full headphone registration. Native relative sizes retained. Use assembled reference for opening hero; crossfade to stack before separation. Other components are available for detail views.",
  "layers": [
    {
      "id": "outer-shell",
      "file": "components/outer-shell.png",
      "width": 232.88,
      "height": 314.06,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 877.5,
        "y": 390
      },
      "exploded": {
        "x": 155,
        "y": 390
      },
      "z": 10
    },
    {
      "id": "housing",
      "file": "components/housing.png",
      "width": 219.76,
      "height": 312.42,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 882.5,
        "y": 390
      },
      "exploded": {
        "x": 320,
        "y": 390
      },
      "z": 9
    },
    {
      "id": "pcb",
      "file": "components/pcb.png",
      "width": 171.38,
      "height": 252.56,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 887.5,
        "y": 390
      },
      "exploded": {
        "x": 485,
        "y": 390
      },
      "z": 8
    },
    {
      "id": "driver-magnet",
      "file": "components/driver-magnet.png",
      "width": 184.5,
      "height": 236.16,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 892.5,
        "y": 390
      },
      "exploded": {
        "x": 650,
        "y": 390
      },
      "z": 7
    },
    {
      "id": "voice-coil",
      "file": "components/voice-coil.png",
      "width": 123.0,
      "height": 154.98,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 897.5,
        "y": 390
      },
      "exploded": {
        "x": 815,
        "y": 390
      },
      "z": 6
    },
    {
      "id": "diaphragm",
      "file": "components/diaphragm.png",
      "width": 177.12,
      "height": 243.54,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 902.5,
        "y": 390
      },
      "exploded": {
        "x": 980,
        "y": 390
      },
      "z": 5
    },
    {
      "id": "mounting-ring",
      "file": "components/mounting-ring.png",
      "width": 154.16,
      "height": 249.28,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 907.5,
        "y": 390
      },
      "exploded": {
        "x": 1145,
        "y": 390
      },
      "z": 4
    },
    {
      "id": "grille",
      "file": "components/grille.png",
      "width": 141.04,
      "height": 250.1,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 912.5,
        "y": 390
      },
      "exploded": {
        "x": 1310,
        "y": 390
      },
      "z": 3
    },
    {
      "id": "acoustic-foam",
      "file": "components/acoustic-foam.png",
      "width": 154.16,
      "height": 253.38,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 917.5,
        "y": 390
      },
      "exploded": {
        "x": 1475,
        "y": 390
      },
      "z": 2
    },
    {
      "id": "ear-cushion",
      "file": "components/ear-cushion.png",
      "width": 206.64,
      "height": 317.34,
      "anchor": [
        0.5,
        0.5
      ],
      "assembled": {
        "x": 922.5,
        "y": 390
      },
      "exploded": {
        "x": 1640,
        "y": 390
      },
      "z": 1
    }
  ],
  "transition": {
    "type": "editorial-dissolve",
    "background": "#080808",
    "stages": [
      {
        "start": 0,
        "end": 0.2,
        "view": "assembled.png",
        "action": "hold then zoom toward earcup"
      },
      {
        "start": 0.2,
        "end": 0.38,
        "view": "layer-stack",
        "action": "crossfade full product to compressed stack"
      },
      {
        "start": 0.38,
        "end": 0.85,
        "view": "layer-stack",
        "action": "interpolate assembled to exploded positions"
      },
      {
        "start": 0.85,
        "end": 1,
        "view": "layer-stack",
        "action": "hold expanded layers"
      }
    ],
    "mobile": "fit stack or show static exploded reference; avoid clipping",
    "reducedMotion": "static assembled and exploded references"
  }
};