// Generated from the approved welcome concepts (3 December 2026): each age group's own reference artwork, cut into pieces
// and placed where the reference has them on wide screens (percentages of the reference), with a separate composition
// for tall screens. Edit with care: the numbers match the artwork files in public/welcome/.
export interface Piece { id: string; src: string; w: number; h: number; x: number; y: number; pw: number; tall: string }
type Box = [number, number, number, number];
export interface Band { size: [number, number]; sky: string; top: string; ink: string; panel: "board" | "glass" | "frost" | "space"; logoBox: boolean;
  heading: Box; headingK: number; panelBox: Box; logoAt: Box; tallAspect: string; tallMax: string; tallPanel: string;
  pieces: Piece[]; gold: Piece[]; focal: string; alt: string }
export const BANDS: Record<"early" | "child" | "teen" | "adult", Band> = {
 "early": {
  "size": [
   765,
   507
  ],
  "sky": "linear-gradient(180deg, #82b8fc 0.00%, #88bcfd 1.78%, #8dbdfd 3.55%, #99c3fc 5.33%, #b8d1fd 7.10%, #c3d8fc 8.88%, #c8dcfc 10.65%, #d3e0fd 12.43%, #dfebfd 14.20%, #e5ecfd 15.98%, #e9eefc 17.75%, #ecf1fc 19.53%, #f0f3fc 21.30%, #fcf5ef 23.08%, #faf4f4 24.85%, #f2f4fd 26.63%, #f3f4fc 28.40%, #f3f4fc 30.18%, #f2f4fe 31.95%, #f3f4fd 33.73%, #f3f4fd 35.50%, #f4f4fd 37.28%, #f4f5fc 39.05%)",
  "top": "#82b8fc",
  "ink": "#4a1580",
  "panel": "board",
  "logoBox": true,
  "heading": [
   30.85,
   8.679,
   47.059,
   31.558
  ],
  "headingK": 0.046,
  "panelBox": [
   18.039,
   59.369,
   69.804,
   35.7
  ],
  "logoAt": [
   1.569,
   1.972,
   21.438,
   15.779
  ],
  "tallAspect": "390 / 560",
  "tallMax": "47svh",
  "tallPanel": "bottom:4%; height:23%;",
  "pieces": [
   {
    "id": "left",
    "src": "/welcome/early/left.png",
    "w": 238,
    "h": 507,
    "x": 0.0,
    "y": 0.0,
    "pw": 31.111,
    "tall": "left:-18%; bottom:8%; width:66%; z-index:1; -webkit-mask-image: linear-gradient(to bottom, transparent 14%, #000 26%), linear-gradient(to left, transparent 0, #000 22%); -webkit-mask-composite: source-in; mask-composite: intersect; mask-image: linear-gradient(to bottom, transparent 14%, #000 26%), linear-gradient(to left, transparent 0, #000 22%);"
   },
   {
    "id": "pholo",
    "src": "/welcome/early/pholo.png",
    "w": 352,
    "h": 104,
    "x": 29.804,
    "y": 40.039,
    "pw": 46.013,
    "tall": "left:-6%; width:112%; bottom:25%; z-index:2; -webkit-mask-image: linear-gradient(to right, transparent 0, #000 14%, #000 86%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 50%); mask-image: linear-gradient(to right, transparent 0, #000 14%, #000 86%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 50%); -webkit-mask-composite: source-in; mask-composite: intersect;"
   },
   {
    "id": "right",
    "src": "/welcome/early/right.png",
    "w": 193,
    "h": 447,
    "x": 74.771,
    "y": 11.834,
    "pw": 25.229,
    "tall": "right:-14%; bottom:8%; width:58%; z-index:1; -webkit-mask-image: linear-gradient(to right, transparent 0, #000 40%), linear-gradient(to bottom, transparent 0, #000 12%); -webkit-mask-composite: source-in; mask-composite: intersect; mask-image: linear-gradient(to right, transparent 0, #000 40%), linear-gradient(to bottom, transparent 0, #000 12%);"
   },
   {
    "id": "ground",
    "src": "/welcome/early/ground.png",
    "w": 536,
    "h": 25,
    "x": 17.778,
    "y": 95.069,
    "pw": 70.065,
    "tall": "left:-30%; width:160%; bottom:0; z-index:1;"
   }
  ],
  "gold": [
   {
    "id": "spark-l",
    "src": "/welcome/early/spark-l.png",
    "w": 34,
    "h": 38,
    "x": 25.359,
    "y": 15.779,
    "pw": 4.444,
    "tall": "left:4%; top:-10%; width:9%;"
   },
   {
    "id": "spark-r",
    "src": "/welcome/early/spark-r.png",
    "w": 48,
    "h": 62,
    "x": 75.817,
    "y": 12.623,
    "pw": 6.275,
    "tall": "right:4%; top:-12%; width:12%;"
   }
  ],
  "focal": "pholo",
  "alt": "Pholo peeking over the sign and waving hello"
 },
 "child": {
  "size": [
   769,
   512
  ],
  "sky": "linear-gradient(180deg, #0a0e47 0%, #151056 8%, #111357 23%, #15145d 31%, #22196e 39%, #1d1b6c 47%, #1e1e72 55%, #312f91 61%, #4b3f9c 70%, #7e6ca6 100%)",
  "top": "#0a0e47",
  "ink": "#ffffff",
  "panel": "space",
  "logoBox": false,
  "heading": [
   33.5,
   15,
   37,
   30
  ],
  "headingK": 0.043,
  "panelBox": [
   36.2,
   61,
   48.4,
   31.2
  ],
  "logoAt": [
   3.25,
   4.9,
   16.3,
   7.8
  ],
  "tallAspect": "390 / 500",
  "tallMax": "54svh",
  "tallPanel": "bottom:5%; height:auto; padding:18px;",
  "pieces": [
   {
    "id": "left",
    "src": "/welcome/child/pholo-left.png",
    "w": 300,
    "h": 442,
    "x": 0,
    "y": 13.67,
    "pw": 39.01,
    "tall": "left:-2%; bottom:7%; width:80%; z-index:2; -webkit-mask-image: linear-gradient(to right, transparent 0, #000 7%, #000 80%, transparent 99%); mask-image: linear-gradient(to right, transparent 0, #000 7%, #000 80%, transparent 99%);"
   },
   {
    "id": "right",
    "src": "/welcome/child/rocket-right.png",
    "w": 161,
    "h": 442,
    "x": 79.06,
    "y": 13.67,
    "pw": 20.94,
    "tall": "right:-1%; bottom:10%; width:40%; z-index:1; -webkit-mask-image: linear-gradient(to right, transparent 0, #000 30%, #000 90%, transparent 100%); mask-image: linear-gradient(to right, transparent 0, #000 30%, #000 90%, transparent 100%);"
   },
   {
    "id": "ring",
    "src": "/welcome/child/ring-planet.png",
    "w": 56,
    "h": 42,
    "x": 71.5,
    "y": 51.2,
    "pw": 7.28,
    "tall": "right:34%; top:1%; width:12%;"
   },
   {
    "id": "ground",
    "src": "/welcome/child/moon-floor.png",
    "w": 376,
    "h": 38,
    "x": 34,
    "y": 92.03,
    "pw": 52.5,
    "tall": "left:0; bottom:0; width:100%; z-index:3;"
   }
  ],
  "gold": [
   {
    "id": "spark",
    "src": "/welcome/child/sparkle.png",
    "w": 52,
    "h": 74,
    "x": 68.0,
    "y": 19.1,
    "pw": 6.76,
    "tall": "right:4%; top:-12%; width:12%;"
   }
  ],
  "focal": "left",
  "alt": "Pholo, dressed as an astronaut, waving hello on the moon"
 },
 "teen": {
  "size": [
   759,
   505
  ],
  "sky": "linear-gradient(180deg, #c4c0f5 0.00%, #c3bff7 1.78%, #b8b9f6 3.56%, #bbbbf6 5.35%, #bbbbf6 7.13%, #bbbbf6 8.91%, #c1bdf6 10.69%, #d7bde9 12.48%, #cdc1f3 14.26%, #cec3f4 16.04%, #d8c1ef 17.82%, #e2c6ea 19.60%, #eac8e5 21.39%, #f8cbd7 23.17%, #efcae3 24.95%, #f8ccd8 26.73%, #f8ccd8 28.51%, #fac9d8 30.30%, #f6c9db 32.08%, #fdd0cd 33.86%, #f8c6da 35.64%, #f6c7da 37.43%, #fdccc8 39.21%)",
  "top": "#c4c0f5",
  "ink": "#3b0f63",
  "panel": "glass",
  "logoBox": false,
  "heading": [
   38.472,
   11.089,
   31.884,
   28.515
  ],
  "headingK": 0.036,
  "panelBox": [
   39.789,
   48.713,
   41.37,
   28.119
  ],
  "logoAt": [
   5.007,
   3.168,
   18.182,
   9.505
  ],
  "tallAspect": "390 / 500",
  "tallMax": "54svh",
  "tallPanel": "bottom:5%; height:20%;",
  "pieces": [
   {
    "id": "left",
    "src": "/welcome/teen/left.png",
    "w": 330,
    "h": 445,
    "x": 0.0,
    "y": 11.881,
    "pw": 43.478,
    "tall": "left:-8%; bottom:0; width:96%; z-index:2; -webkit-mask-image: linear-gradient(to left, transparent 0, #000 14%); mask-image: linear-gradient(to left, transparent 0, #000 14%);"
   },
   {
    "id": "right",
    "src": "/welcome/teen/right.png",
    "w": 243,
    "h": 447,
    "x": 67.984,
    "y": 11.485,
    "pw": 32.016,
    "tall": "right:-6%; bottom:8%; width:50%; z-index:1; -webkit-mask-image: linear-gradient(to right, transparent 0, #000 46%); mask-image: linear-gradient(to right, transparent 0, #000 46%);"
   },
   {
    "id": "city",
    "src": "/welcome/teen/city.png",
    "w": 244,
    "h": 51,
    "x": 38.999,
    "y": 39.01,
    "pw": 32.148,
    "tall": "left:20%; width:90%; bottom:46%; z-index:0;"
   },
   {
    "id": "ground",
    "src": "/welcome/teen/ground.png",
    "w": 322,
    "h": 119,
    "x": 38.999,
    "y": 76.436,
    "pw": 42.424,
    "tall": "display:none;"
   }
  ],
  "gold": [
   {
    "id": "spark",
    "src": "/welcome/teen/spark.png",
    "w": 44,
    "h": 64,
    "x": 69.302,
    "y": 15.842,
    "pw": 5.797,
    "tall": "right:6%; top:-14%; width:9%;"
   }
  ],
  "focal": "left",
  "alt": "Pholo wearing headphones, sitting on the steps above the city"
 },
 "adult": {
  "size": [
   765,
   511
  ],
  "sky": "linear-gradient(180deg, #c3abcd 0.00%, #beb1d3 1.76%, #c2b0d2 3.52%, #c7b1d2 5.28%, #ceb6d1 7.05%, #d4bdd5 8.81%, #dbc1d6 10.57%, #dfc5d8 12.33%, #e0cada 14.09%, #e8c9da 15.85%, #e9cdda 17.61%, #eed0d9 19.37%, #f3d3d8 21.14%, #f4d7df 22.90%, #fee3ce 24.66%, #fddfd3 26.42%, #fde7cd 28.18%, #fee3d2 29.94%, #fee3d3 31.70%, #fee7d3 33.46%, #f3e9df 35.23%, #f3e9df 36.99%, #f3e9df 38.75%, #feedce 40.51%, #feecc7 42.27%, #fee7c0 44.03%, #fed6b6 45.79%, #fdd6b2 47.55%, #fdcfb9 49.32%, #fed9ae 51.08%)",
  "top": "#c3abcd",
  "ink": "#2c0b57",
  "panel": "frost",
  "logoBox": true,
  "heading": [
   39.739,
   10.568,
   34.248,
   28.571
  ],
  "headingK": 0.037,
  "panelBox": [
   25.621,
   65.362,
   61.176,
   21.526
  ],
  "logoAt": [
   3.399,
   3.523,
   18.562,
   11.742
  ],
  "tallAspect": "390 / 500",
  "tallMax": "46svh",
  "tallPanel": "bottom:5%; height:20%;",
  "pieces": [
   {
    "id": "left",
    "src": "/welcome/adult/left.png",
    "w": 268,
    "h": 433,
    "x": 0.0,
    "y": 15.264,
    "pw": 35.033,
    "tall": "left:-6%; bottom:0; width:96%; z-index:2; -webkit-mask-image: linear-gradient(to left, transparent 0, #000 34%), linear-gradient(to bottom, transparent 0, #000 10%); mask-image: linear-gradient(to left, transparent 0, #000 34%), linear-gradient(to bottom, transparent 0, #000 10%); -webkit-mask-composite: source-in; mask-composite: intersect;"
   },
   {
    "id": "right",
    "src": "/welcome/adult/right.png",
    "w": 140,
    "h": 451,
    "x": 81.699,
    "y": 11.742,
    "pw": 18.301,
    "tall": "right:-8%; bottom:-14%; width:52%; z-index:1; clip-path: inset(0 0 52% 0); -webkit-mask-image: linear-gradient(to right, transparent 0, #000 30%), linear-gradient(to bottom, transparent 0, #000 22%); mask-image: linear-gradient(to right, transparent 0, #000 30%), linear-gradient(to bottom, transparent 0, #000 22%); -webkit-mask-composite: source-in; mask-composite: intersect;"
   },
   {
    "id": "city",
    "src": "/welcome/adult/city.png",
    "w": 357,
    "h": 74,
    "x": 35.033,
    "y": 51.272,
    "pw": 46.667,
    "tall": "left:-24%; width:150%; bottom:28%; z-index:0; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 25%); mask-image: linear-gradient(to bottom, transparent 0, #000 25%);"
   },
   {
    "id": "ground",
    "src": "/welcome/adult/ground.png",
    "w": 472,
    "h": 69,
    "x": 25.359,
    "y": 86.497,
    "pw": 61.699,
    "tall": "left:-25%; width:150%; bottom:0; z-index:1;"
   }
  ],
  "gold": [
   {
    "id": "spark-l",
    "src": "/welcome/adult/spark-l.png",
    "w": 46,
    "h": 48,
    "x": 34.771,
    "y": 16.047,
    "pw": 6.013,
    "tall": "left:2%; top:-6%; width:9%;"
   },
   {
    "id": "spark-r",
    "src": "/welcome/adult/spark-r.png",
    "w": 60,
    "h": 68,
    "x": 74.51,
    "y": 10.959,
    "pw": 7.843,
    "tall": "right:2%; top:-12%; width:11%;"
   },
   {
    "id": "underline",
    "src": "/welcome/adult/underline.png",
    "w": 186,
    "h": 24,
    "x": 50.196,
    "y": 39.922,
    "pw": 24.314,
    "tall": ""
   }
  ],
  "focal": "left",
  "alt": "Pholo with a 2to.iQ backpack, sitting on a rock looking out over Cape Town"
 }
};
