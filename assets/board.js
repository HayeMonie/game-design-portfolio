/* A board is an optional input device. The portfolio and its directory work without WebGL. */
(() => {
'use strict';
function mountBoard(stage, {onPick, onLimit, onFailure, pointAtPiece, initialId, dark, positionNames, labelZones, crosses}) {
  const {
    AmbientLight, BoxGeometry, CanvasTexture, Color, DirectionalLight, EdgesGeometry, Euler, Group,
    HemisphereLight, InstancedMesh, LatheGeometry, LineBasicMaterial, LineSegments, Mesh,
    MeshBasicMaterial, MeshStandardMaterial, Object3D, OrthographicCamera, PCFSoftShadowMap,
    PlaneGeometry, QuadraticBezierCurve3, Quaternion, Raycaster, Scene, Shape, ExtrudeGeometry, SphereGeometry, TubeGeometry, Vector2, Vector3,
    WebGLRenderer
  } = WhiteboxThree;

  const viewport = stage.querySelector('.viewport');
  const canvas = viewport.querySelector('canvas');
  const crownTag = stage.querySelector('.crown-id');
  const labels = Array.from(stage.querySelectorAll('.piece-label'));
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const scene = new Scene();
  const camera = new OrthographicCamera(-10, 10, 6, -6, 0.1, 100);
  const restFocus = new Vector3(0, 1.27, 0);
  const focus = restFocus.clone();
  const home = { azimuth: 0.61, elevation: 0.57, zoom: 1 };
  const view = { ...home };
  // The user's tilt and magnification are independent of temporary map framing.
  let preferredTilt=home.elevation, shownZoom=home.zoom;
  const clamp = (number, min, max) => Math.max(min, Math.min(max, number));
  const key = new DirectionalLight(0xfff2e9, 2.4);
  key.position.set(-4, 10, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 9, bottom: -9, near: 0.1, far: 24 });
  key.shadow.bias = -0.00015;
  key.shadow.normalBias = 0.035;
  const ambient = new AmbientLight(0xb297dd, .31);
  const fill = new HemisphereLight(0xfff8ff, 0x756294, 1.39);
  const rim = new DirectionalLight(0xffdda8,.55);
  rim.position.set(6,5,-6);
  scene.add(key,ambient,fill,rim);

  const tiles = [];
  const surfaceHeights = new Map();
  const verticalGap = 0.01;
  const palette = [0xe2def3, 0xf0e9f3, 0xe9e3f6, 0xd7d4ee, 0xf6f1ff];
  function brick(x, y, z, width = 1, height = 1, depth = 1, shade = 2) {
    tiles.push({ x, y, z, width, height, depth, shade });
  }
  function platform(minX, maxX, minZ, maxZ, top, depth) {
    for (let x = minX; x <= maxX; x += 1) {
      for (let z = minZ; z <= maxZ; z += 1) {
        brick(x + 0.5, top - depth / 2, z + 0.5, 1, depth, 1, ((x * x + 23 * z * z) % 5));
        const cell = `${x},${z}`;
        const surface = top - verticalGap / 2;
        surfaceHeights.set(cell, Math.max(surfaceHeights.get(cell) ?? -Infinity, surface));
      }
    }
  }
  function pillar(x, z, top, width = 1) {
    const courses = Math.ceil(top / 0.95);
    for (let course = 0; course < courses; course += 1) {
      const height = top / courses;
      brick(x, height * (course + 0.5), z, width, height, 1, (course + 1) % 4);
    }
  }
  function staircase(x, highZ, lowZ, highY, lowY, width, count) {
    const depth = (lowZ - highZ) / count;
    for (let step = 0; step < count; step += 1) {
      const top = highY - ((highY - lowY) / count) * step;
      brick(x, (top + lowY) / 2, highZ + depth * (step + 0.5), width, top - lowY, depth, 4);
    }
  }

  platform(-6, 5, -5, 4, 0, 0.47);
  platform(-5, -3, -2, 0, 3.15, 0.66);
  pillar(-4.5, -1.5, 2.49);
  pillar(-2.5, -1.5, 2.49);
  pillar(-4.5, 0.5, 2.49);
  pillar(-2.5, 0.5, 2.49);
  platform(-5, -4, 1, 1, 1.74, 0.49);
  platform(-5, -5, 2, 2, 0.9, 0.9);
  pillar(-4.5, 1.5, 1.25);
  brick(-4.5, 3.55, -1.5, 0.85, 0.8, 0.85, 4);
  platform(-2, 1, -2, -2, 3.15, 0.43);
  pillar(-0.5, -1.5, 2.72, 0.73);

  platform(2, 4, -4, -2, 4.02, 0.63);
  pillar(2.5, -3.5, 3.39);
  pillar(4.5, -3.5, 3.39);
  pillar(2.5, -1.5, 3.39);
  pillar(4.5, -1.5, 3.39);
  platform(2, 3, -1, 0, 2.17, 0.48);
  platform(4, 5, -1, -1, 1.83, 0.56);
  pillar(4.5, -0.5, 1.27);
  staircase(3.5, -1, 0.79, 3.89, 2.17, 0.84, 8);
  brick(4.53, 4.27, -1.58, 0.55, 0.5, 0.55, 4);
  brick(2.46, 4.27, -3.59, 0.55, 0.5, 0.55, 4);
  platform(3, 3, -3, -3, 4.88, 0.86);

  platform(-2, 3, 1, 1, 2.17, 0.5);
  pillar(-1.5, 1.5, 1.67);
  pillar(1.5, 1.5, 1.67);
  pillar(3.5, 1.5, 1.67);
  platform(-1, 1, 0, 0, 1.48, 0.53);
  pillar(0.5, 0.5, 0.95);
  brick(-0.45, 1.79, 0.5, 0.7, 0.62, 0.7, 4);
  staircase(-1.5, 2, 3.9, 2.04, 0, 0.87, 9);
  platform(1, 3, 3, 4, 0.62, 0.62);
  platform(4, 4, 2, 3, 0.52, 0.52);
  [[-4.2, 3.65, 0.57], [0.25, 3.34, 0.6], [4.48, 1.6, 0.7], [-2.52, -3.4, 0.63], [0.4, -3.5, 0.45]].forEach(
    ([x, z, h]) => brick(x, h / 2, z, 0.76, h, 0.76, 4)
  );

  const blocks = new InstancedMesh(new BoxGeometry(), new MeshStandardMaterial({ roughness: 0.83 }), tiles.length);
  const dummy = new Object3D();
  const color = new Color();
  tiles.forEach((tile, index) => {
    dummy.position.set(tile.x, tile.y, tile.z);
    dummy.scale.set(tile.width - 0.012, tile.height - verticalGap, tile.depth - 0.012);
    dummy.updateMatrix();
    blocks.setMatrixAt(index, dummy.matrix);
    blocks.setColorAt(index, color.set(palette[tile.shade % palette.length]));
  });
  blocks.castShadow = true;
  blocks.receiveShadow = true;
  scene.add(blocks);

  function glowTexture(stops) {
    const texture = document.createElement('canvas');
    texture.width = texture.height = 128;
    const context = texture.getContext('2d');
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
    stops.forEach(([point, tint]) => gradient.addColorStop(point, tint));
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
    return new CanvasTexture(texture);
  }
  function floorGlow(x, y, z, width, height, texture) {
    const mesh = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({
      map: texture, transparent: true, depthWrite: false
    }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  }
  floorGlow(0.05, -0.486, 0.25, 18, 14.2,
    glowTexture([[0, 'rgba(42, 28, 84, .69)'], [0.61, 'rgba(58, 35, 107, .39)'], [1, 'rgba(84, 52, 119, 0)']]));

  const checkpointSize = 0.51;
  const checkpoint = new Mesh(new BoxGeometry(checkpointSize, checkpointSize, checkpointSize), new MeshStandardMaterial({
    color: 0xff9f4a, emissive: 0xff8a27, emissiveIntensity: 0.82, roughness: 0.22
  }));
  const edges = new LineSegments(new EdgesGeometry(checkpoint.geometry), new LineBasicMaterial({ color: 0xfff3bc }));
  function cellPosition(column, row) {
    return new Vector3(column + 0.5, surfaceHeights.get(`${column},${row}`), row + 0.5);
  }
  const checkpointCell = cellPosition(4, -4);
  checkpoint.position.copy(checkpointCell);
  checkpoint.position.y += checkpointSize / 2;
  checkpoint.userData.piece = 'library';
  checkpoint.add(edges);
  scene.add(checkpoint);
  floorGlow(checkpointCell.x, checkpointCell.y + verticalGap, checkpointCell.z, 2.26, 2.26,
    glowTexture([[0, 'rgba(255, 173, 77, .72)'], [0.4, 'rgba(255, 183, 100, .42)'], [1, 'rgba(255, 183, 100, 0)']]));

  const animatedFaces = [];
  const crownStars = [];
  const labelAnchors = new Map([['library', { position: checkpointCell, height: 0.825 }]]);
  const pickMeshes = [checkpoint];
  const sphere = new SphereGeometry(1, 28, 20);
  const eyeWhite = new MeshBasicMaterial({ color: 0xfff5ec });
  const pupilInk = new MeshBasicMaterial({ color: 0x20122e });
  const catchlight = new MeshBasicMaterial({ color: 0xffffff });
  const mouthInk = new MeshBasicMaterial({ color: 0x3a2252 });
  const twilight={ value:0 };
  function ceramic(color) {
    const material=new MeshStandardMaterial({ color, roughness:0.41, metalness:0.06 });
    material.onBeforeCompile=shader=>{
      shader.uniforms.stageTwilight=twilight;
      const output='#include <opaque_fragment>';
      shader.fragmentShader='uniform float stageTwilight;\n'+shader.fragmentShader.replace(output,[
        'float edge = 1.0 - max(0.0, dot(normalize(vViewPosition), normal));',
        'outgoingLight += vec3(0.42,0.65,0.98) * stageTwilight * edge * edge * (0.58+0.42*edge);',
        'outgoingLight += diffuseColor.rgb * stageTwilight * 0.18;',
        output
      ].join('\n'));
    };
    return material;
  }
  const pieceScale = 0.74;

  function piece(id, column, row, kind, tint, trim) {
    const group = new Group();
    group.position.copy(cellPosition(column, row));
    const scale = kind === 'king' ? 0.86 : pieceScale;
    group.scale.setScalar(scale);
    const facing = new Group();
    facing.position.y = kind === 'knight' ? 1.28 : 1.22;
    group.add(facing);
    const eyes = [];
    const finish = ceramic(tint);
    const accent = new MeshStandardMaterial({ color: trim, roughness: 0.3, metalness: 0.21 });
    const skin = ceramic({ player: 0xffe2b7, king: 0xffd3a9, queen: 0xc393e6, rook: 0x8b88d4, knight: id === 'vergil' ? 0x83bde0 : 0x9c70cc }[kind]);
    const iris = new MeshBasicMaterial({ color: { player: 0x087b80, king: 0x107e85, queen: 0x267678, rook: 0x5444a6, knight: 0x93562f }[kind] });

    function add(geometry, material = finish, parent = group) {
      const mesh = new Mesh(geometry, material);
      mesh.castShadow = parent === group;
      mesh.receiveShadow = parent === group;
      mesh.userData.piece = id;
      parent.add(mesh);
      pickMeshes.push(mesh);
      return mesh;
    }
    function turned(profile, material = finish, parent = group) {
      return add(new LatheGeometry(profile.map(([r, h]) => new Vector2(r, h)), 36), material, parent);
    }
    function ball(x, y, z, rx, ry, rz, material, parent = facing) {
      const mesh = add(sphere, material, parent);
      mesh.position.set(x, y, z);
      mesh.scale.set(rx, ry, rz);
      return mesh;
    }
    function stone(width, height, depth, bevel, material) {
      const outline = new Shape();
      outline.moveTo(-width / 2, -height / 2);
      outline.lineTo(width / 2, -height / 2);
      outline.lineTo(width / 2, height / 2);
      outline.lineTo(-width / 2, height / 2);
      outline.closePath();
      const geometry = new ExtrudeGeometry(outline, {
        depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel,
        bevelSegments: 3, steps: 1,
      });
      geometry.translate(0, 0, -depth / 2);
      return add(geometry, material, facing);
    }
    function curve(points, radius, material) {
      const line = new QuadraticBezierCurve3(...points.map(point => new Vector3(...point)));
      return add(new TubeGeometry(line, 14, radius, 8, false), material, facing);
    }

    turned([[0, 0], [0.47, 0], [0.52, 0.07], [0.49, 0.15], [0.43, 0.18], [0.37, 0.22], [0.31, 0.31], [0, 0.32]]);
    turned([[0.481, 0.154], [0.506, 0.162], [0.494, 0.193], [0.452, 0.206]], accent);
    turned([[0, 0.25], [0.32, 0.25], [0.36, 0.37], [0.29, 0.46], [0.18, 0.73], [0.20, 0.91], [0.29, 1.01], [0, 1.1]]);

    if (kind === 'king') {
      // Royal seal: a ruby robe, enamelled crown and a cut star above it.
      const gold = new MeshStandardMaterial({
        color: trim, roughness: 0.24, metalness: 0.34, emissive: 0xfa8b0b, emissiveIntensity: 0.42
      });
      const pearl = new MeshStandardMaterial({ color: 0xfff4da, roughness: 0.24, emissive: 0xffd8a3, emissiveIntensity: 0.22 });
      const gem = new MeshStandardMaterial({ color: 0x00d6d0, emissive: 0x007477, emissiveIntensity: 0.45, roughness: 0.15 });
      const light = new MeshBasicMaterial({ color: 0xfff8bb });
      const blush = ceramic(0xff8974);
      turned([[0.48, 0.02], [0.525, 0.065], [0.518, 0.102], [0.49, 0.12]], gold);
      turned([[0.338, 0.278], [0.395, 0.312], [0.407, 0.355], [0.381, 0.374]], gold);
      turned([[0.38, 0.357], [0.36, 0.435], [0.255, 0.645], [0.255, 0.822], [0.31, 0.86]], finish);
      turned([[0.24, 0.782], [0.349, 0.804], [0.381, 0.887], [0.338, 0.94], [0.21, 0.955]], pearl);
      turned([[0.23, 0.726], [0.33, 0.758], [0.35, 0.81], [0.26, 0.834]], gold);
      for (let i = 0; i < 12; i += 1) {
        const a = i * Math.PI / 6;
        ball(Math.sin(a) * 0.318, 0.86, Math.cos(a) * 0.318, 0.088, 0.074, 0.088, pearl, group);
      }
      for (const side of [-1, 1]) {
        ball(side * 0.323, 0.64, 0.025, 0.111, 0.213, 0.108, finish, group).rotation.z = side * 0.41;
        ball(side * 0.301, -0.087, 0.237, 0.089, 0.045, 0.027, blush).rotation.y = side * 0.28;
      }
      ball(0, 0, 0, 0.423, 0.36, 0.32, skin);
      curve([[-0.092, -0.133, 0.304], [0, -0.239, 0.321], [0.092, -0.133, 0.304]], 0.016, mouthInk);

      // The crown moves with the eyes, but the collar and plinth stay on the tile.
      ball(0, 0.4, 0, 0.354, 0.255, 0.34, finish);
      turned([[0.252, 0.219], [0.38, 0.228], [0.41, 0.297], [0.405, 0.387], [0.31, 0.363]], gold, facing);
      turned([[0.403, 0.285], [0.414, 0.302], [0.413, 0.324]], light, facing);
      for (let j = 0; j < 8; j += 1) {
        const a = j * Math.PI / 4;
        const x = Math.sin(a), z = Math.cos(a);
        const h = j % 2 ? 0.509 : 0.606;
        curve([[x * 0.353, 0.321, z * 0.353], [x * 0.405, h, z * 0.405], [x * 0.438, h, z * 0.438]], 0.047, gold);
        ball(x * 0.438, h, z * 0.438, 0.062, 0.065, 0.062, j % 2 ? pearl : gold);
        if (j % 2 === 0) curve([[x * 0.38, 0.42, z * 0.38], [x * 0.26, 0.706, z * 0.26], [0, 0.672, 0]], 0.033, gold);
      }
      const jewel = stone(0.144, 0.144, 0.036, 0.017, gold);
      jewel.rotation.z = Math.PI / 4;
      jewel.position.set(0, 0.365, 0.433);
      const cut = stone(0.1, 0.1, 0.042, 0.008, gem);
      cut.rotation.z = Math.PI / 4;
      cut.position.set(0, 0.365, 0.463);
      ball(0, 0.668, 0, 0.092, 0.078, 0.092, gold);

      function sparkle(x, y, z, size, material) {
        const star = new Shape();
        star.moveTo(0, 1);
        for (const [u, v] of [[0.23, 0.25], [0.81, 0], [0.23, -0.25], [0, -1], [-0.23, -0.25], [-0.81, 0], [-0.23, 0.25]]) {
          star.lineTo(u, v);
        }
        star.closePath();
        const mesh = add(new ExtrudeGeometry(star, { depth: 0.09, bevelEnabled: false }), material, facing);
        mesh.position.set(x, y, z);
        mesh.scale.setScalar(size);
        if (x !== 0) crownStars.push({ mesh, size });
      }
      sparkle(0, 0.784, 0, 0.194, gold);
      sparkle(0, 0.784, 0.022, 0.104, light);
      sparkle(-0.601, 0.33, 0, 0.109, light);
      sparkle(0.562, 0.69, -0.08, 0.076, light);
      sparkle(0.65, 0.09, 0, 0.104, light);
      // A soft, non-interactive halo. It never captures picking rays.
      const halo = new Mesh(new PlaneGeometry(2.64, 2.64), new MeshBasicMaterial({
        map: glowTexture([[0, 'rgba(255, 248, 168, .96)'], [0.36, 'rgba(255, 199, 46, .46)'], [1, 'rgba(255, 175, 35, 0)']]),
        transparent: true, depthWrite: false
      }));
      halo.position.set(0, 0.223, -0.52);
      facing.add(halo);
      const { x, y, z } = group.position;
      floorGlow(x, y + verticalGap, z, 1.78, 1.78, glowTexture([
        [0, 'rgba(255, 208, 66, .96)'], [0.5, 'rgba(255, 226, 93, .64)'], [1, 'rgba(255, 217, 59, 0)']
      ]));
    } else if (kind === 'queen') {
      ball(0, 0, 0, 0.43, 0.36, 0.32, skin);
      const blush = ceramic(0xe694c1);
      for (const side of [-1, 1]) {
        ball(side * 0.30, -0.095, 0.226, 0.093, 0.049, 0.035, blush).rotation.y = side * 0.28;
        ball(side * 0.295, 0.66, 0.025, 0.105, 0.23, 0.11, finish, group).rotation.z = side * 0.47;
      }
      turned([[0.24, 0.23], [0.38, 0.25], [0.40, 0.37], [0.37, 0.45], [0.31, 0.40], [0.30, 0.31]], accent, facing);
      for (let point = 0; point < 7; point += 1) {
        const theta = (point / 7) * Math.PI * 2;
        ball(Math.cos(theta) * 0.36, 0.44, Math.sin(theta) * 0.36, 0.083, 0.093, 0.083, accent);
      }
      ball(0, 0.38, 0.37, 0.098, 0.115, 0.057, ceramic(0xb657c8));
      ball(0, -0.069, 0.307, 0.062, 0.046, 0.048, skin);
      curve([[-0.11, -0.14, 0.29], [0, -0.248, 0.29], [0.11, -0.14, 0.29]], 0.016, mouthInk);
    } else if (kind === 'player') {
      // A little arcade cabinet on the bridge. Its headset, face and two
      // grips are part of the same turning group, so it follows the last gaze.
      const visor = ceramic(0x352445);
      const shell = ceramic(0xffddd0);
      const mint = ceramic(0x75f6d2);
      const spare = ceramic(0xffc43d);
      const jacket = stone(.664,.518,.314,.095,finish);
      jacket.position.y = .036;
      stone(.577,.362,.061,.067,visor).position.set(0,.021,.242);
      curve([[-.396,.052,0],[0,.865,-.068],[.396,.052,0]],.047,visor);
      curve([[-.251,.286,.085],[0,.513,.084],[.251,.286,.085]],.037,accent);
      for (const side of [-1,1]) {
        ball(side*.416,.024,-.012,.09,.184,.17,visor);
        ball(side*.46,.025,-.005,.078,.139,.143,accent);
        ball(side*.494,.035,.015,.039,.078,.079,finish);
        ball(side*.235,-.311,.271,.122,.133,.068,shell).rotation.z=-side*.35;
      }
      curve([[-.08,-.098,.338],[0,-.177,.34],[.08,-.098,.338]],.015,accent);
      // The ivory controller is readable even in a small silhouette.
      stone(.501,.108,.043,.054,shell).position.set(0,-.294,.295);
      stone(.143,.024,.021,.007,visor).position.set(-.186,-.286,.376);
      stone(.024,.143,.02,.007,visor).position.set(-.186,-.286,.377);
      ball(.153,-.32,.38,.041,.042,.021,mint);
      ball(.239,-.26,.369,.041,.042,.021,finish);
      ball(0,.316,.235,.045,.046,.032,spare);
    } else if (kind === 'rook') {
      stone(0.61, 0.49, 0.39, 0.095, skin);
      const helmet = stone(0.71, 0.13, 0.46, 0.055, finish);
      helmet.position.y = 0.31;
      const band = stone(0.71, 0.025, 0.47, 0.041, accent);
      band.position.y = 0.244;
      for (const x of [-0.265, 0, 0.265]) {
        for (const z of [-0.188, 0.188]) {
          const tooth = stone(0.105, 0.115, 0.105, 0.03, finish);
          tooth.position.set(x, 0.43, z);
        }
      }
      for (const side of [-1, 1]) {
        ball(side * 0.401, -0.035, 0, 0.074, 0.135, 0.14, finish);
        ball(side * 0.322, -0.104, 0.258, 0.039, 0.041, 0.035, accent);
      }
      curve([[-0.106, -0.144, 0.286], [0.009, -0.212, 0.299], [0.103, -0.127, 0.286]], 0.017, mouthInk);
    } else {
      ball(0, 0.011, 0, 0.371, 0.397, 0.314, skin);
      const mane = ceramic({ 'coin-legion': 0xa45915, vergil: 0xe5f6ff }[id] ?? 0x593388);
      for (const side of [-1, 1]) {
        ball(side * 0.222, 0.33, -0.056, 0.111, 0.233, 0.091, skin).rotation.z = -side * 0.22;
        ball(side * 0.228, 0.352, 0.014, 0.062, 0.143, 0.034, ceramic(0xce95d2)).rotation.z = -side * 0.22;
      }
      ball(0, 0.115, -0.244, 0.222, 0.413, 0.152, mane).rotation.x = -0.35;
      ball(-0.062, 0.26, 0.172, 0.131, 0.19, 0.112, mane).rotation.z = -0.49;
      if (id === 'coin-legion') {
        // A gold coin with a square centre, set between the knight's ears.
        ball(0, 0.347, 0.267, 0.139, 0.139, 0.046, accent);
        ball(0, 0.347, 0.298, 0.109, 0.109, 0.023, finish);
        stone(0.067, 0.067, 0.012, 0.006, accent).position.set(0, 0.347, 0.322);
      } else if (id === 'vergil') {
        const crest = stone(0.153, 0.153, 0.035, 0.012, accent);
        crest.position.set(0, 0.35, 0.267);
        crest.rotation.z = Math.PI / 4;
        const inset = stone(0.087, 0.087, 0.02, 0.008, finish);
        inset.position.set(0, 0.35, 0.296);
        inset.rotation.z = Math.PI / 4;
      }
      const muzzle = ceramic(id === 'vergil' ? 0xc9e9fa : 0xd1a4dd);
      ball(0, -0.179, 0.24, 0.238, 0.156, 0.179, muzzle);
      for (const side of [-1, 1]) {
        ball(side * 0.075, -0.164, 0.402, 0.027, 0.022, 0.014, mouthInk);
      }
      curve([[-0.071, -0.233, 0.381], [0, -0.284, 0.39], [0.076, -0.237, 0.38]], 0.012, mouthInk);
    }

    for (const side of [-1, 1]) {
      const lids = new Group();
      lids.position.set(side * 0.173, 0.032, kind === 'player' ? 0.329 : kind === 'rook' ? 0.276 : 0.253);
      lids.rotation.y = side * 0.16;
      facing.add(lids);
      ball(0, 0, 0.001, 0.131, 0.151, 0.047, finish, lids);
      ball(0, 0, 0.038, 0.112, 0.129, 0.045, eyeWhite, lids);
      const gaze = new Group();
      lids.add(gaze);
      ball(0, 0, 0, 0.063, 0.076, 0.021, iris, gaze);
      ball(0, 0, 0.016, 0.041, 0.059, 0.013, pupilInk, gaze);
      ball(-0.019, 0.034, 0.028, 0.02, 0.022, 0.009, catchlight, gaze);
      ball(0.021, -0.022, 0.027, 0.009, 0.009, 0.007, catchlight, gaze);
      eyes.push({ lids, gaze });
    }
    scene.add(group);
    animatedFaces.push({ facing, eyes });
    labelAnchors.set(id, { body:group, scale, position: group.position, height: (kind === 'king' ? 2.47 : kind === 'rook' ? 1.95 : 2.03) * scale });
  }
  piece('resume', 3, -3, 'king', 0xbc244c, 0xffc033);
  piece('games', 0, -2, 'player', 0xcf485c, 0xffb683);
  piece('vergil', -1, 4, 'knight', 0x225ca8, 0xaff6ff);
  piece('crunch', -4, -1, 'rook', 0x5147a8, 0xc2b0ff);
  piece('warrior', 2, 3, 'knight', 0x6e3da3, 0xe2bcff);
  piece('crown-sprint', -4, 4, 'queen', 0xb56b31, 0xffde91);
  piece('warducks', 4, 2, 'rook', 0x28797c, 0x95e0cf);
  piece('coin-legion', 0, 1, 'knight', 0xbd7c1d, 0xffde75);

  const raycaster = new Raycaster();
  const pointer = new Vector2();
  const projected = new Vector3();
  let frame = 0;
  let active = true;
  let renderWidth = 0;
  let renderHeight = 0;
  let positionLabels = true;
  const gazePointer = new Vector2();
  const faceCenter = new Vector3();
  const faceProjection = new Vector3();
  const rayToPointer = new Vector3();
  const eyeDirection = new Vector3();
  const inverseFacing = new Quaternion();
  const desiredFacing = new Quaternion();
  const faceAngles = new Euler(0, 0, 0, 'YXZ');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let followingPointer = false;
  let blinkStarted = -Infinity;
  let lastFrameTime = 0;

  // Light is applied to the existing board instances, not a second render layer.
  const softGold = new Color(0xffd27b);
  const touchLight = new Color(0xffefb0);
  const dayColors = palette.map(value => new Color(value));
  const nightColors = [0x66659a,0x8280b7,0x7176b1,0x67629f,0x9a91c7].map(v => new Color(v));
  const lightSets = [
    [key, 0xfff1df, 0xc7d4ff, 2.08, 1.54],
    [rim, 0xffdda8, 0xffd39a, .59, 1.79],
    [fill, 0xfff8ff, 0xb7bfff, 1.42, 1.33],
    [ambient, 0xb297dd, 0x7868d8, .32, .44],
  ].map(([lamp,a,b,day,night])=>({lamp,a:new Color(a),b:new Color(b),day,night}));
  let night = dark ? 1 : 0, fromNight = night, toNight = night, switchAt = -Infinity;
  let entrance = -Infinity, rippleStart = -Infinity, cueStart = -Infinity;
  let hoverX = 0, hoverZ = 0, hoverCell = null, selected = initialId;
  let lastDial = NaN, colorDirty = true;
  const ripplePoint = new Vector3();
  const restingShadow = glowTexture([[0,'rgba(52, 30, 70, .80)'],[.55,'rgba(52, 30, 70, .21)'],[1,'rgba(48, 24, 58, 0)']]);
  for (const [id, anchor] of labelAnchors) {
    const { position:p }=anchor;
    anchor.rest = p.clone();
    anchor.delay = id==='resume' ? 640 : 78 * Math.hypot(p.x - .5, p.z - 1.5);
    const shadow = floorGlow(p.x, p.y+.008, p.z, 1.13,1.13,restingShadow);
    shadow.material.opacity = id==='library' ? .23 : .64;
    anchor.shadow = shadow;
  }

  const footLight = floorGlow(0,0,0,1.84,1.84,glowTexture([[0,'rgba(255,224,147,.86)'],[.44,'rgba(255,202,87,.63)'],[1,'rgba(250,166,68,0)']]));
  function band(width, color) {
    const profile=[new Vector2(1,0),new Vector2(1-width,0)];
    const mesh=new Mesh(new LatheGeometry(profile,64),new MeshBasicMaterial({color,transparent:true,depthWrite:false}));
    scene.add(mesh);
    return mesh;
  }
  const porcelainEdges=[];
  for(const [id,a] of labelAnchors){
    if(id==='resume'||id==='library')continue;
    const rim=band(.063,0xe4edff);
    rim.position.copy(a.rest);
    rim.position.y+=.015;
    rim.scale.setScalar(.436);
    porcelainEdges.push({id,rim});
  }
  const beacon=band(.045,0xfffbcd), wake=band(.019,0xfff6ce);
  const sparks=[];
  const glintMaterial=new MeshBasicMaterial({color:0xfff7c8});
  const glintOutline = new Shape();
  glintOutline.moveTo(0, 1);
  for (const [x,y] of [[.19,.19],[.76,0],[.19,-.19],[0,-1],[-.19,-.19],[-.76,0],[-.19,.19]])glintOutline.lineTo(x,y);
  glintOutline.closePath();
  const glintMesh = new ExtrudeGeometry(glintOutline,{depth:.06,bevelEnabled:false});
  for(let i=0;i<5;i++){
    const m=new Mesh(glintMesh,glintMaterial);
    m.visible=false;
    scene.add(m);
    sparks.push(m);
  }
  const smooth = t => t*t*(3-2*t);
  const decay = t => 1-(1-t)**3;
  function relight(dark) {
    fromNight = night;
    toNight = dark?1:0;
    switchAt=performance.now();
    queueDraw();
  }
  function ripple(x,z) {
    if(reducedMotion.matches)return;
    ripplePoint.set(x,0,z); rippleStart=performance.now();
    scheduleDraw();
  }
  function pointTo(id, animate=true, repeat=false) {
    if(!labelAnchors.has(id))return;
    const changed = id!==selected;
    if(changed)endOpening();
    if(changed)orbit=null;
    selected=id;
    if((changed || repeat) && animate && !reducedMotion.matches) cueStart=performance.now();
    else if(!animate) cueStart = -Infinity;
    colorDirty=true;
    queueDraw();
  }
  function replayOpening() {
    orbit=null;
    if(reducedMotion.matches) return;
    Object.assign(view,home);
    preferredTilt=home.elevation;
    entrance=performance.now();
    cueStart = -Infinity;
    ripplePoint.set(.5,0,1.5);
    rippleStart=entrance+904;
    stage.classList.remove('sweep');
    void stage.offsetWidth;
    stage.classList.add('sweep');
    queueDraw();
  }
  function endOpening(){
    if(entrance===-Infinity)return;
    entrance=-Infinity;
    rippleStart=-Infinity;
    colorDirty=true;
    stage.classList.remove('sweep');
    queueDraw();
  }
  function colorScene(time,splash,changing){
    const lightFrom = labelAnchors.get(selected).rest;
    if(night!==lastDial){
      lastDial=night;
      for(const {lamp,a,b,day,night:target} of lightSets){
        lamp.color.copy(a).lerp(b,night); lamp.intensity=day+(target-day)*night;
      }
      colorDirty=true;
    }
    if(!colorDirty && !changing)return;
    colorDirty=changing;
    tiles.forEach(({x,y,z,height,shade},i)=>{
      color.copy(dayColors[shade%5]).lerp(nightColors[shade%5],night);
      const top = y + height / 2;
      const exposed = top + .04 > (surfaceHeights.get(Math.floor(x)+','+Math.floor(z))??0);
      const distance=Math.hypot(x-ripplePoint.x,z-ripplePoint.z);
      if(exposed) {
        if(splash>=0 && splash<1) {
          const beam=Math.max(0,1-Math.abs(distance-splash*13+1.2)/1.85);
          if(beam>0)color.lerp(touchLight,beam*beam*.63);
        }
        if (hoverCell!==null){
          const d2=(hoverX-x)**2+(hoverZ-z)**2;
          if(d2<3.4)color.lerp(touchLight,Math.max(0,1-Math.sqrt(d2)/1.85)*.56);
        }
        if(Math.abs(x-lightFrom.x)<.015 && Math.abs(z-lightFrom.z)<.015 && Math.abs(top-lightFrom.y)<.04)color.lerp(softGold,.43);
      }
      blocks.setColorAt(i,color);
    });
    blocks.instanceColor.needsUpdate=true;
  }
  function choreography(time) {
    const still = reducedMotion.matches;
    const age = still?Infinity:Math.max(0,time-entrance);
    const arrival = clamp(age/1890,0,1);
    const splash = still?1:clamp((time-rippleStart)/934,-1,1);
    const cue=still?1:clamp((time-cueStart)/650,0,1);
    const dial=still?1:clamp((time-switchAt)/810,0,1);
    night=fromNight+(toNight-fromNight)*smooth(dial);
    twilight.value=night;
    for(const {id,rim} of porcelainEdges){
      rim.visible=night>.01 && id!==selected;
      rim.material.opacity=night*.88;
    }
    colorScene(time,splash,dial<1||splash<1);
    const hero=labelAnchors.get(selected);
    for(const [id,anchor] of labelAnchors){
      const t=clamp((age-anchor.delay*.51)/448,0,1);
      const wobble=clamp((age-913-anchor.delay*.72)/402,0,1);
      const arc=t>=1 ? .092*Math.sin(wobble*Math.PI)**2 : (1-t)**3*(id==='resume' ? .155 : .42) + Math.sin(Math.PI*t)**2*.13;
      const pick=id===selected;
      const accent=pick&&cue<1 ? Math.sin(Math.PI*clamp(cue*1.5,0,1))**2 : 0;
      anchor.position.y = anchor.rest.y + arc + accent*.135;
      if(anchor.body)anchor.body.scale.setScalar(anchor.scale*(1+accent*.065));
      anchor.shadow.material.opacity=(id==='library'?.24:.60)*Math.max(.24,1-arc*.78);
    }
    const p=hero.rest;
    const r=selected==='resume'?.481:selected==='library'?.417:.428;
    footLight.position.set(p.x, p.y+.012, p.z);
    footLight.material.opacity=.77+night*.23;
    beacon.position.set(p.x,p.y+.019,p.z);
    beacon.scale.setScalar(r);
    beacon.material.opacity=.98;
    wake.position.set(p.x,p.y+.022,p.z);
    wake.scale.setScalar(r+decay(cue)*.63);
    wake.material.opacity=(1-cue)*.83;
    const a=arrival<1 ? labelAnchors.get('resume'):hero;
    const glintAge = arrival<1 ? (age-1143)/656 : cue;
    sparks.forEach((m,i)=>{
      const phase=clamp((glintAge-i*.054)*1.3,0,1);
      m.visible=!still&&phase>0&&phase<1;
      if(!m.visible)return;
      const side=i%2===0?-1:1;
      const distance=side*(.38+phase*.27+i*.048);
      m.position.set(a.position.x+distance*Math.cos(view.azimuth),a.position.y+.86+i*.201+.6*phase,a.position.z-distance*Math.sin(view.azimuth));
      m.quaternion.copy(camera.quaternion);
      m.scale.setScalar((.116+.017*(i%3))*Math.sin(Math.PI*phase));
    });
    const motif = !still && time-cueStart<(selected==='crown-sprint'?1250:940);
    if(arrival<1 || cue<1 || dial<1 || splash<1 || motif) {
      if(arrival<1||cue<1)positionLabels = true;
      scheduleDraw();
    }else if (entrance!==-Infinity) {
      entrance=-Infinity;
      stage.classList.remove('sweep');
      renderer.shadowMap.needsUpdate=true;
      positionLabels=true;
    }
    return 1-decay(clamp(age/1340,0,1));
  }
  function onGround(id) {
    const next=id==null?null:tiles[id];
    if(hoverCell===id)return;
    hoverCell=id;
    if(next){hoverX=next.x;hoverZ=next.z;}
    colorDirty=true;scheduleDraw();
  }
  reducedMotion.addEventListener('change',()=>{
    if(reducedMotion.matches){endOpening();cueStart=-Infinity;rippleStart=-Infinity;}
    colorDirty=true;queueDraw();
  });
  // Opening move. The four-point dot travels from the signature to the first board cell.
  const thread=stage.querySelector('.thread');
  const emblem=stage.querySelector('h1 svg');
  const goldLine=thread.querySelector('.gold-wire');
  const tailLine=thread.querySelector('.silver-wire');
  const pilot=thread.querySelector('.pilot');
  const filament=thread.querySelector('linearGradient');
  const comet = new Vector2();
  let guiding=false;
  function traceSignature(time){
    guiding=false;
    const age=time-entrance;
    if (reducedMotion.matches||age<243||age>987) {
      thread.style.visibility='hidden';
      return;
    }
    const plane=stage.getBoundingClientRect();
    const viewportRect=canvas.getBoundingClientRect();
    const origin=emblem.getBoundingClientRect();
    const ax=origin.x+origin.width/2-plane.x;
    const ay=origin.y+origin.height/2-plane.y;
    const coin=labelAnchors.get('coin-legion');
    projected.copy(coin.rest);projected.y+=.25;projected.project(camera);
    const bx=viewportRect.left-plane.x+(1+projected.x)*viewportRect.width/2;
    const by=viewportRect.top-plane.y+(1-projected.y)*viewportRect.height/2;
    const portrait=viewportRect.width<plane.width*.90?false:true;
    const t=clamp((age-243)/744,0,1);
    const v=t*t*(2-t);
    const width=bx-ax,height=by-ay;
    const mx=portrait?-plane.width*.48:width*.10;
    const my=portrait?height*.15:-Math.min(160,plane.height*.18);
    function point(u,extra=0){
      const bend=4*u*(1-u);
      return [ax+width*u+(mx+(portrait?extra:0))*bend,ay+height*u+(my+(portrait?0:extra))*bend];
    }
    const [x,y]=point(v);
    const prev=Math.max(0,v-.43);
    const [px,py]=point(prev);
    function track(offset){
      const [sx,sy]=point(prev,offset);
      const [tx,ty]=point(v,offset);
      const [cx,cy]=point((v+prev)/2,offset);
      return 'M'+sx+' '+sy+' Q'+(2*cx-(sx+tx)/2)+' '+(2*cy-(sy+ty)/2)+' '+tx+' '+ty;
    }
    filament.setAttribute('x1',px);filament.setAttribute('y1',py);
    filament.setAttribute('x2',x);filament.setAttribute('y2',y);
    goldLine.setAttribute('d',track(0));tailLine.setAttribute('d',track(4));
    const amount=(portrait ? .63 : 1)*Math.min(1, .42+t*5, .4+(1-t)*7);
    pilot.setAttribute('transform','translate('+x+' '+y+') scale('+amount+') rotate('+(t*90)+')');
    thread.style.opacity = Math.min(1,t*11,(1-t)*12);
    thread.style.visibility='visible';
    if(t>.15) {
      comet.set(clamp((x+plane.x-viewportRect.x)/viewportRect.width*2-1,-1,1),clamp(1-(y+plane.y-viewportRect.y)/viewportRect.height*2,-1,1));
      guiding=true;
    }
  }
  // One short, reversible gesture for each project's own mechanic.
  // These models belong to the illustration only: no shadow/pick meshes and no render loop at rest.
  const accents=new Group();
  scene.add(accents);
  const props=[];
  const part=(geometry,material,parent=accents)=>{
    const m=new Mesh(geometry,material);parent.add(m);return m;
  };
  const lit=(color,power=.16)=>new MeshStandardMaterial({color,emissive:color,emissiveIntensity:power,roughness:.27,metalness:.19});
  const inks=[0xf24567,0x13b4dc,0xffaf27];
  const tokenGold=lit(0xfbaa27,.51);
  const tokenSun=lit(0xffdb6b,.49);
  const tokenSquare=lit(0xae5013);
  const disc=new LatheGeometry([[0,-.028],[.147,-.028],[.166,-.018],[.166,.018],[.147,.028],[0,.028]].map(([x,y])=>new Vector2(x,y)),28);
  const beads=[], tokens=[];
  for(let i=0;i<3;i++){
    const group=new Group();accents.add(group);
    group.add(new Mesh(disc,tokenGold));
    for(const sign of [-1,1]){
      const inner=part(disc,tokenSun,group);inner.scale.set(.79,.19,.79);inner.position.y=sign*.027;
      const hole=part(new BoxGeometry(.074,.008,.074),tokenSquare,group);
      hole.position.y=sign*.034;
    }
    group.visible=false;props.push(group);tokens.push(group);
    const bead=new Group();accents.add(bead);
    const skin=part(sphere,lit(inks[i],.29),bead);skin.scale.setScalar(.145);
    const spec=part(sphere,catchlight,bead);spec.scale.setScalar(.039);spec.position.set(.006,.119,.072);
    bead.visible=false;props.push(bead);beads.push(bead);
  }
  const ring1=band(.049,0x8ff8f0), ring2=band(.042,0xcbfff4);
  ring1.visible=ring2.visible=false;props.push(ring1,ring2);
  const blade=(a,b,c,width,color)=>{
    const g=new TubeGeometry(new QuadraticBezierCurve3(...[a,b,c].map(v=>new Vector3(...v))),32,width,6,false);
    const line=part(g,new MeshBasicMaterial({color,transparent:true,depthWrite:false}));
    line.visible=false;props.push(line);return line;
  };
  const ribbons=[
    blade([-.81,-.24,.41],[-.21,.03,.72],[.80,.81,.36],.022,0xadfcff),
    blade([-.79,.7,.34],[.12,.06,.65],[.82,-.18,.30],.015,0xf4fcff),
    blade([-.77,.04,.36],[-.19,-.6,.65],[.82,.28,.48],.021,0x7fe1ff),
    blade([-.73,.78,.42],[-.91,-.86,.71],[.85,-.36,.40],.029,0xfce2a8),
    blade([-.61,.66,.42],[-.69,-.62,.68],[.77,-.26,.43],.017,0xceabff)
  ];
  const fxOffset=new Vector3();
  const hasPhase=(u)=>u>0 && u<1;
  const easeSize=u=>Math.min(1,u*8,(1-u)*7);
  function inCamera(object,anchor,x,y,z){
    fxOffset.set(x,y,z).applyQuaternion(camera.quaternion);
    object.position.copy(anchor).add(fxOffset);
    object.quaternion.copy(camera.quaternion);
    object.visible=true;
  }
  function playMotif(time){
    for(const m of props)m.visible=false;
    if(reducedMotion.matches)return;
    const entry=entrance!==-Infinity;
    const id=entry?'coin-legion':selected;
    const elapsed=entry?time-entrance-936:time-cueStart;
    if(elapsed<0||elapsed>1300)return;
    const p=labelAnchors.get(id).rest;
    if(id==='coin-legion'){
      tokens.forEach((m,i)=>{
        const u=(elapsed-93*i)/702;
        if(!hasPhase(u))return;
        const z=Math.sin(u*Math.PI);
        const x=(i===1?-1:1)*(.13+.54*z+.19*u+i*.067);
        inCamera(m,p,x,.2+(1.15+i*.126)*z,.31);
        m.rotateX(Math.PI/2+.26*Math.sin(u*5+i));m.rotateZ(u*6.3+i);
        m.scale.setScalar(easeSize(u)*(.96-.086*i));
      });
    }else if(id==='crown-sprint'){
      // Start on the bridge, roll down the nine-step staircase and turn at the lower landing.
      beads.forEach((m,i)=>{
        const h=(elapsed-i*91)/1050;
        if(!hasPhase(h))return;
        const u=h*(.64+.36*h);
        let x=-1.50+(i-1)*.237,z=1.3,y=2.17;
        if(u<.19)z+=.7*u/.19;
        else if(u<.74){
          const v=(u-.19)/.55;
          z=2+1.9*v;
          y=2.04*(1-v)+.117+.049*Math.abs(Math.sin(v*Math.PI*9));
        }else{
          const v=(u-.74)/.26;
          x-=(1-Math.cos(v*Math.PI/2))*1.54;
          y=Math.abs(Math.sin(v*6.28))*.18*(1-v);
          z=3.9+(.58+(i-1)*.14)*Math.sin(v*Math.PI/2);
        }
        m.visible=true;m.scale.setScalar(easeSize(h));
        m.position.set(x,y+.143,z);
      });
    }else if(id==='warducks'){
      [ring1,ring2].forEach((m,i)=>{
        const u=(elapsed-170*i)/766;
        if(!hasPhase(u))return;
        m.visible=true;m.position.copy(p);m.position.y+=.06+i*.055;
        m.material.opacity=(1-u)*.89;m.scale.setScalar(.32+u*.59);
      });
      beads.forEach((m,i)=>{
        const u=(elapsed-110*i)/624;
        if(!hasPhase(u))return;
        const h=Math.sin(Math.PI*u);
        inCamera(m,p,(i===1?-1:1)*(.32+.34*u),.08+h*(.41+i*.14),.23);
        m.scale.setScalar(easeSize(u)*.42);
      });
    }else if(id==='crunch'){
      beads.slice(0,2).forEach((m,i)=>{
        const u=elapsed/708;
        if(!hasPhase(u))return;
        inCamera(m,p,(i===0?-1:1)*(.14+Math.abs(1-2*u)*.83),.27+Math.sin(u*Math.PI)*.19,.67);
        m.scale.setScalar(easeSize(u));
      });
      const u=(elapsed-267)/450;
      if(hasPhase(u)){
        ring2.visible=true;ring2.position.copy(p);ring2.position.y+=.18;
        ring2.material.opacity=.88*(1-u);ring2.scale.setScalar(.24+u*.64);
      }
    }else if(id==='warrior'||id==='vergil'){
      const slashes=id==='warrior'?ribbons.slice(3):ribbons.slice(0,3);
      slashes.forEach((line,i)=>{
        const u=(elapsed-i*(id==='warrior'?90:133))/(id==='warrior'?590:418);
        if(!hasPhase(u))return;
        const start=Math.floor(clamp((u-.32)/.68,0,1)*32),end=Math.floor(clamp(u*2.3,0,1)*32);
        line.geometry.setDrawRange(start*36,(end-start)*36);
        line.material.opacity=easeSize(u);
        inCamera(line,p,0,.73,.29);
      });
    }
  }

  // Test sight lines against the same boxes that build the board. This is
  // evaluated on demand, never in the animation loop or during pointer hover.
  const occluders=tiles.map(({x,y,z,width:w,height:h,depth:d})=>({
    min:new Vector3(x-w/2,y-h/2,z-d/2), max:new Vector3(x+w/2,y+h/2,z+d/2)
  }));
  const obstacles=[];
  for(const [id,a] of labelAnchors){
    const r=id==='resume'?.46:.39;
    obstacles.push({id,min:a.rest.clone().add(new Vector3(-r,0,-r)),max:a.rest.clone().add(new Vector3(r,a.height,r))});
  }
  const scout=camera.clone();
  const sight=new Raycaster().ray;
  const aimAt=new Vector3();
  const top=new Vector3();
  let orbit=null;
  // Keep the user's bearing. After a sideways turn, raise the viewpoint only
  // enough to see past the high terrace. A deliberate vertical drag stays free.
  const nameSwitch=stage.querySelector('#show-names');
  const showingMap=()=>nameSwitch.getAttribute('aria-pressed')==='true';
  const zoomIn=stage.querySelector('#zoom-in');
  function showOverview(){
    if(!active || !renderWidth || !renderHeight)return;
    const a=view.azimuth;
    const sx=Math.sin(a),cx=Math.cos(a);
    const preferred=preferredTilt;
    let best=preferred, bestCost=Infinity;
    const checks=[...labelAnchors].filter(([id])=>id!=='library');
    for(let k=0;k<=24;k++){
      const e=Math.min(Math.max(1.28,preferred),preferred+k*.048);
      const cos=Math.cos(e),sin=Math.sin(e);
      sight.direction.set(sx*cos,sin,cx*cos);
      let cost=(e-preferred)*.28;
      const projected=[];
      for(const [id,piece] of checks){
        // A single centre ray can clear a terrace while the outer rim of a
        // piece is still hidden. Test the plinth at both edges as well.
        const probe=side=>{
          sight.origin.copy(piece.rest);
          sight.origin.y+=piece.height*.058;
          sight.origin.x+=side*cx;
          sight.origin.z-=side*sx;
          return occluders.some(b=>sight.intersectsBox(b));
        };
        if(probe(0)||probe(-.23)||probe(.23))cost+=3;
        sight.origin.copy(piece.rest);
        sight.origin.y+=piece.height*.18;
        if(obstacles.some(b=>b.id!==id&&sight.intersectsBox(b)))cost+=1;
        const x=piece.rest.x*cx-piece.rest.z*sx;
        const y=(piece.rest.y+piece.height*.52-restFocus.y)*cos-(piece.rest.x*sx+piece.rest.z*cx)*sin;
        for(const b of projected){
          const dx=Math.abs(x-b.x),dy=Math.abs(y-b.y);
          if(dx<1.04&&dy<1.58)cost+=(1.04-dx)*(1.58-dy)*2;
        }
        projected.push({x,y});
      }
      if(cost<bestCost){best=e;bestCost=cost}
      if(cost<.001 || cost<=(e-preferred)*.28||e>=1.27)break;
    }
    if(Math.abs(best-view.elevation)<.02)return;
    const to={...view,elevation:best};
    if(reducedMotion.matches) {orbit=null;Object.assign(view,to)}
    else orbit={overview:true,from:{...view},to,start:performance.now(),length:350};
    queueDraw();
  }

  // Fit the default view at any bearing. The crown is higher than the
  // ground footprint; the near edge of the terrain can be lower than a foot.
  // Keep the requested magnification separate, so orbiting is reversible.
  let frameScale=1;
  function figureBounds(az,el){
    const ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
    let w=0,low=Infinity,high=-Infinity;
    for(const a of labelAnchors.values()){
      const {x,y,z}=a.rest;
      const bottom=(y-restFocus.y)*ce-(x*sa+z*ca)*se;
      w=Math.max(w,Math.abs(x*ca-z*sa)+.54);
      low=Math.min(low,bottom-.53);
      high=Math.max(high,bottom+a.height*ce+.58);
    }
    return {w,low,high,ca,sa,ce,se};
  }
  function fitStage(names){
    const {w,low,high,ca,sa,ce,se}=figureBounds(view.azimuth,view.elevation);
    const half=camera.top*.956;
    const side=camera.right*.977;
    const figureLimit=Math.min(side/w,half*2/(high-low));

    // Project each terrain block onto the camera's vertical axis using its
    // centre and half-extents. No raycasts or per-frame geometry allocation.
    let bottom=low,top=high;
    const sx=sa*se,sz=ca*se,ax=Math.abs(sx),azDepth=Math.abs(sz);
    for(const tile of tiles){
      const centre=(tile.y-restFocus.y)*ce-tile.x*sx-tile.z*sz;
      const extent=(tile.height*ce+tile.width*ax+tile.depth*azDepth)*.5;
      bottom=Math.min(bottom,centre-extent);
      top=Math.max(top,centre+extent);
    }
    frameScale=Math.min(1,figureLimit,half*2/(top-bottom));
    const desired=view.zoom*frameScale;
    shownZoom=names?Math.min(desired,figureLimit):desired;

    // Pan before shrinking. The name map alone limits explicit magnification.
    const room=half/Math.min(frameScale,shownZoom);
    let offset=clamp(0,top-room,bottom+room);
    if(names || view.zoom>1){
      const available=half/shownZoom;
      // At a free close-up keep the requested magnification. If there is
      // less height than the entire safety envelope, split the overflow
      // between the two edges instead of clipping the summit first.
      offset=available*2<high-low ? (high+low)*.5 : clamp(offset,high-available,low+available);
    }
    camera.top+=offset;
    camera.bottom+=offset;
    return names && (shownZoom>=figureLimit-.001 || view.zoom>=1.65);
  }

  function revealSelected(){
    orbit=null;
    const a=labelAnchors.get(selected);
    if(!a||!active||!renderWidth||!renderHeight)return;
    function tryView(azimuth,elevation){
      if(elevation<.34)return;
      const dir=sight.direction;
      dir.set(Math.sin(azimuth)*Math.cos(elevation),Math.sin(elevation),Math.cos(azimuth)*Math.cos(elevation));
      // On a rising ray the lowest test point is the first part a platform hides.
      sight.origin.copy(a.rest);sight.origin.y+=a.height*.18;
      if(occluders.some(box=>sight.intersectsBox(box)))return;
      for(const f of [.2,.52,.81]){
        sight.origin.y=a.rest.y+a.height*f;
        if(obstacles.some(box=>box.id!==selected&&sight.intersectsBox(box)))return;
      }
      scout.copy(camera,false);
      scout.top=(camera.top-camera.bottom)/2;
      scout.bottom=-scout.top;
      scout.zoom=1;
      scout.updateProjectionMatrix();
      scout.position.copy(restFocus).addScaledVector(dir,25);
      scout.lookAt(restFocus);
      scout.updateMatrixWorld();
      top.copy(a.rest);top.y+=a.height;
      top.project(scout);aimAt.copy(a.rest).project(scout);
      const paddingX=.56/scout.right, paddingY=.46/scout.top;
      // The free zoom can exceed the full-board envelope. Plan the step
      // against the same vertical centre the renderer uses in that case,
      // or a low piece can slide under the toolbar despite a clear ray.
      const {low,high}=figureBounds(azimuth,elevation);
      const centre=(low+high)*.5/scout.top;
      const extent=Math.max(Math.abs(top.y-centre),Math.abs(aimAt.y-centre));
      const limit=Math.min(.98/(Math.abs(aimAt.x)+paddingX), .95/(extent+paddingY));
      if(limit<.7)return;
      return {azimuth,elevation,zoom:Math.min(view.zoom,limit)};
    }
    let best=tryView(view.azimuth,view.elevation);
    if(best && Math.abs(best.zoom-view.zoom)<.005)return;
    let cost=best?Math.abs(best.zoom-view.zoom)*1.05:Infinity;
    // Prefer modest elevation changes and the smallest possible turn.
    const pitch=[view.elevation,.64,.83,1.02,1.19,.45];
    for(let step=0;step<=12;step++){
      const delta=step*Math.PI/12;
      if(delta>cost)break;
      for(const sign of step?[-1,1]:[1])for(const angle of pitch){
        const change=delta+Math.abs(angle-view.elevation)*1.18;
        if(change>=cost)continue;
        const next=tryView(view.azimuth+sign*delta,angle);
        if(!next)continue;
        const weight=change+(view.zoom-next.zoom)*1.05;
        if(weight<cost){best=next;cost=weight}
      }
    }
    if(!best)return;
    if(reducedMotion.matches) Object.assign(view,best);
    else orbit={start:performance.now(),from:{...view},to:best,length:380+Math.min(170,cost*130)};
    queueDraw();
  }

  function easeOrbit(time) {
    if(!orbit)return;
    const t=reducedMotion.matches?1:clamp((time-orbit.start)/orbit.length,0,1);
    const k=t*t*(3-2*t);
    for(const key of ['azimuth','elevation','zoom'])view[key]=orbit.from[key]+(orbit.to[key]-orbit.from[key])*k;
    if(t<1)queueDraw();
    else orbit=null;
  }

  // Dolly toward the actual selected cell. Leave the user's orbit + zoom intact
  // so closing a case returns to precisely the same view, even after a drag.
  const landing = restFocus.clone();
  const departure = restFocus.clone();
  let flightAt = -Infinity, flightLength = 0;
  let startingZoom = 1, targetZoom = 1, dollyZoom = 1;
  function framePiece(id, instant = false) {
    orbit=null;
    const anchor = labelAnchors.get(id);
    departure.copy(focus);
    startingZoom = dollyZoom;
    targetZoom = anchor ? Math.min(1.74, Math.max(1.18, 1.8 / shownZoom)) : 1;
    if (anchor) {
      landing.copy(anchor.rest);
      landing.y += anchor.height * .48;
      landing.lerp(restFocus, .18);
    } else {
      landing.copy(restFocus);
    }
    flightLength = instant || reducedMotion.matches ? 0 : anchor ? 520 : 430;
    flightAt = performance.now();
    queueDraw();
  }

  function fly(time) {
    const progress = reducedMotion.matches || !flightLength ? 1 : clamp((time-flightAt)/flightLength,0,1);
    const k = 1 - (1-progress)**3;
    dollyZoom = startingZoom + (targetZoom-startingZoom)*k;
    focus.copy(departure).lerp(landing,k);
    if (progress < 1) queueDraw();
  }

  function animateFaces(time) {
    const elapsed = lastFrameTime ? Math.min(60, time - lastFrameTime) : 60;
    const blend = reducedMotion.matches ? 1 : 1 - Math.exp(-elapsed / 61);
    lastFrameTime = time;
    let updating = false;
    // The three stars twinkle on frames already scheduled for blinking.
    crownStars.forEach(({ mesh, size }, index) => {
      const phase = clamp((time - blinkStarted - index * 162) / 405, 0, 1);
      const light = reducedMotion.matches ? 0 : Math.sin(phase * Math.PI) ** 2;
      mesh.scale.setScalar(size * (1 + light * 0.61));
      mesh.rotation.z = light * 0.39;
    });
    let blinkDelay = 0;
    for (const { facing, eyes } of animatedFaces) {
      facing.getWorldPosition(faceCenter);
      if (followingPointer || guiding) {
        faceProjection.copy(faceCenter).project(camera);
        // Project the screen point onto a plane just in front of each face.
        const goal=guiding ? comet : gazePointer;
        rayToPointer.set(goal.x, goal.y, faceProjection.z - 0.112)
          .unproject(camera).sub(faceCenter).normalize();
      } else {
        camera.getWorldDirection(rayToPointer).negate();
      }

      const yaw = Math.atan2(rayToPointer.x, rayToPointer.z) - view.azimuth;
      const relativeYaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
      const pitch = Math.asin(clamp(rayToPointer.y, -1, 1));
      faceAngles.set(
        -(view.elevation + (pitch - view.elevation) * 0.79),
        view.azimuth + relativeYaw * 0.79,
        clamp(-relativeYaw * 0.075, -0.085, 0.085)
      );
      desiredFacing.setFromEuler(faceAngles);
      if (facing.quaternion.angleTo(desiredFacing) > 0.002) {
        facing.quaternion.slerp(desiredFacing, blend);
        updating = !reducedMotion.matches;
      } else {
        facing.quaternion.copy(desiredFacing);
      }

      inverseFacing.copy(facing.quaternion).invert();
      eyeDirection.copy(rayToPointer).applyQuaternion(inverseFacing);
      const blinkTime = time - blinkStarted - blinkDelay;
      const opening = !reducedMotion.matches && blinkTime > 0 && blinkTime < 185
        ? 1 - 0.94 * Math.sin(Math.PI * blinkTime / 185) ** 2
        : 1;
      blinkDelay += 108;
      for (const { lids, gaze } of eyes) {
        lids.scale.y = opening;
        gaze.position.set(
          clamp(eyeDirection.x * 0.225, -0.04, 0.04),
          clamp(eyeDirection.y * 0.225, -0.042, 0.042),
          0.079 - Math.hypot(eyeDirection.x, eyeDirection.y) * 0.028
        );
      }
    }
    if (updating || (!reducedMotion.matches && time - blinkStarted < (animatedFaces.length - 1) * 108 + 185)) scheduleDraw();
  }

  function followPointer(event) {
    if (!active || document.querySelector('dialog[open]')) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    gazePointer.set(
      clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1),
      clamp(1 - (event.clientY - rect.top) / rect.height * 2, -1, 1)
    );
    followingPointer = true;
    scheduleDraw();
  }

  function blinkSoon() {
    setTimeout(() => {
      if (!active) return;
      if (!document.hidden && !reducedMotion.matches && !document.querySelector('dialog[open]')) {
        blinkStarted = performance.now();
        scheduleDraw();
      }
      blinkSoon();
    }, 4700);
  }

  function draw(time = performance.now()) {
    frame = 0;
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    if (!width || !height || !active) return;
    const aspect = width / height;
    const radius = Math.max(5.95, (width<570 ? 8.05 : 8.53) / aspect);
    if (width !== renderWidth || height !== renderHeight) {
      const resolution = Math.min(window.devicePixelRatio || 1, 1.7, Math.sqrt(2700000/(width*height)));
      if (Math.abs(renderer.getPixelRatio()-resolution) > .01) renderer.setPixelRatio(resolution);
      renderer.setSize(width, height, false);
      renderWidth = width;
      renderHeight = height;
    }
    camera.left = -radius * aspect;
    camera.right = radius * aspect;
    camera.top = radius;
    camera.bottom = -radius;
    // Consume the pending layout before advancing the camera. A request made
    // by easeOrbit or fly belongs to the NEXT frame, including its last step.
    const layoutNow=positionLabels;
    positionLabels=false;
    easeOrbit(time);
    const atMapLimit=fitStage(showingMap());
    if(zoomIn.getAttribute('aria-disabled')!==String(atMapLimit)) {
      zoomIn.setAttribute('aria-disabled',String(atMapLimit));
      zoomIn.title=atMapLimit?zoomIn.dataset.limitHint:zoomIn.getAttribute('aria-label');
    }
    fly(time);
    const opening = choreography(time);
    const angle = view.azimuth - opening*.119;
    const tilt = view.elevation - opening*.062;
    camera.zoom = shownZoom*dollyZoom*(1+opening*.036);
    const distance = 25;
    camera.position.set(
      distance * Math.sin(angle) * Math.cos(tilt),
      distance * Math.sin(tilt) + focus.y,
      distance * Math.cos(angle) * Math.cos(tilt)
    );
    camera.position.x += focus.x;
    camera.position.z += focus.z;
    camera.lookAt(focus);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    traceSignature(time);
    animateFaces(time);
    playMotif(time);
    renderer.render(scene, camera);
    if (!layoutNow && !positionLabels) return;

    // Only the focused work gets a label. A direct jump list remains available
    // to keyboard/touch users, and when WebGL is unavailable.
    const pin = labels.find(el => el.dataset.piece===selected);
    if(!pin)return;
    const unit = width * camera.zoom / (camera.right-camera.left);
    // The projected top centre alone misses the back of the head at high
    // elevation. Reserve a soft margin on both ends of the silhouette.
    const crownRoom=unit*Math.sin(tilt)*.21;
    const toeRoom=unit*Math.sin(tilt)*.27;
    const spots=[];
    for (const [id,anchor] of labelAnchors) {
      const p=anchor.position;
      const baseY=(1-projected.copy(p).project(camera).y)*height/2;
      projected.copy(p);projected.y+=anchor.height;projected.project(camera);
      spots.push({id,baseY:baseY+toeRoom,x:(1+projected.x)*width/2,y:(1-projected.y)*height/2-crownRoom});
    }
    const spot=spots.find(o=>o.id===selected);
    const w=pin.offsetWidth,h=pin.offsetHeight;
    if(!w||!h)return;
    const dx=unit*.46+w/2+10;
    const gutter=8+w/2;
    const reserved=labelZones();
    const blocked=(x,y,w,h)=>reserved.some(r=>r.x<x+w/2+3 && r.x+r.w>x-w/2-3 && r.y<y+3 && r.y+r.h>y-h-3);
    // At either end of a tight row, move a wide active caption toward the
    // outside. Leave the neighbouring plinth its own unambiguous space.
    let lowerX=spot.x;
    if(showingMap() && width<420){
      const row=spots.filter(p=>p!==spot && Math.abs(p.baseY-spot.baseY)<unit*1.36 && Math.abs(p.x-spot.x)<w*.9);
      const space=Math.max(0,(w-h)*.5-2);
      if(row.length&&row.every(p=>p.x<spot.x))lowerX+=space;
      if(row.length&&row.every(p=>p.x>spot.x))lowerX-=space;
    }
    const places=[
      [spot.x,spot.y-12],
      [lowerX,spot.baseY+h+10],
      [spot.x,spot.baseY+h+10],
      [spot.x+dx,spot.y+h*.7],
      [spot.x-dx,spot.y+h*.7],
      [spot.x+dx,spot.y-9],
      [spot.x-dx,spot.y-9]
    ];
    // When the direct vertical slot is obstructed, slide the label along
    // that row to a neighbour's edge before trying the opposite column.
    // The stem then ends on its own piece, not between two adjacent heads.
    if(width<540){
      const slack=(w-h)*.5;
      const reach=w/2+unit*.43+4;
      const options=[];
      for(const p of spots){
        if(p===spot)continue;
        const x=p.x+Math.sign(spot.x-p.x)*reach;
        if(Math.abs(x-spot.x)>slack)continue;
        options.push(x);
      }
      options.sort((a,b)=>Math.abs(a-spot.x)-Math.abs(b-spot.x));
      places.splice(3,0,...options.flatMap(x=>[[x,spot.y-10],[x,spot.baseY+h+9]]));
    }
    const others=spots.filter(p=>p!==spot).map(p=>({
      x:p.x-unit*.40-1,y:p.y-1,w:unit*.80+2,h:p.baseY-p.y+2
    }));
    function tether(x,y){
      const r=h/2,centerY=y-r;
      const centerX=clamp(spot.x,x-w/2+r,x+w/2-r);
      const side=spot.x<x-w/2 || spot.x>x+w/2;
      const u=spot.x+(side?Math.sign(x-spot.x)*unit*.32:0);
      const v=y<=spot.y?spot.y-1:y-h>=spot.baseY?spot.baseY+2:spot.y+(spot.baseY-spot.y)*.24;
      const angle=Math.atan2(v-centerY,u-centerX);
      return {x:centerX+Math.cos(angle)*r,y:centerY+Math.sin(angle)*r,u,v,angle};
    }
    const cut=line=>others.some(box=>crosses(line,box));
    let found;
    for(const [x0,y] of places){
      const x=clamp(x0,gutter,width-gutter);
      if(y-h<0 || y>height-3 || blocked(x,y,w,h))continue;
      if(spots.some(p=>Math.abs(p.x-x)<w/2+unit*.43+3 && p.y-2<y && p.baseY+5>y-h))continue;
      if(cut(tether(x,y)))continue;
      found={x,y};break;
    }
    if(!found) {
      // On narrow screens try the closest free gap instead of covering a
      // neighbour. The ends of the occupied intervals are the candidates.
      const margin=unit*.44+4;
      const xs=[spot.x, spot.x+dx, spot.x-dx, gutter, width-gutter];
      const ys=[spot.y-9,spot.baseY+h+9,h+3,height-3];
      for(const p of spots){
        ys.push(p.y-5,p.baseY+h+7);
        xs.push(p.x-margin-w/2,p.x+margin+w/2);
      }
      let score=Infinity;
      for(const cx of xs) for(const y of ys) {
        const x=clamp(cx,gutter,width-gutter);
        if(y<h+3 || y>height-3) continue;
        const hits=spots.filter(p=>Math.abs(p.x-x)<w/2+margin && p.y-3<y && p.baseY+5>y-h);
        const cost=hits.length*3000+(cut(tether(x,y))?600:0)+(blocked(x,y,w,h)?10000:0)+Math.hypot(x-spot.x,(y-h/2)-(spot.y+spot.baseY)/2);
        if(cost<score){score=cost;found={x,y};}
      }
    }
    found ??= {x:clamp(spot.x,gutter,width-gutter),y:clamp(spot.y-11,h+3,height-3)};
    const {x,y}=found;
    // Draw from the edge of the rounded label, even if the best free slot
    // is beside or below the piece. Keep the stroke off the character's face.
    const activeLine=tether(x,y);
    const {x:sx,y:sy,u,v,angle:direction}=activeLine;
    pin.style.setProperty('--label-x',x+'px');
    pin.style.setProperty('--label-y',y+'px');
    pin.style.setProperty('--guide-x',(sx-x+w/2-1)+'px');
    pin.style.setProperty('--guide-y',(sy-y+h-1)+'px');
    pin.style.setProperty('--angle',direction+'rad');
    pin.style.setProperty('--stem',Math.max(0,Math.hypot(u-sx,v-sy)-1)+'px');
    pin.style.setProperty('--pin-x',(u-x+w/2-1)+'px');
    pin.style.setProperty('--pin-y',(v-y+h-1)+'px');
    // Give the summit a quiet identifier, not a second project callout.
    // Try both sides on a low camera; never cover a piece or active label.
    const king=spots.find(p=>p.id==='resume');
    const tagW=crownTag.offsetWidth,tagH=crownTag.offsetHeight;
    const tagHalf=tagW/2;
    let visible=false;
    if (selected!=='resume' && king.baseY>0 && king.x>0 && king.x<width) {
      const offset=unit*.48+tagHalf+6;
      const rows=[[king.x,king.y-6]];
      // A shallow phone viewport can leave the crown just under the toolbar.
      // Try side slots at face and collar height before dropping its tag.
      for(const y of [king.y+tagH,king.y+tagH*1.5,king.baseY+tagH*.45,king.y+tagH*.42]){
        const line=clamp(y,tagH+4,height-4);
        rows.push([king.x+offset,line],[king.x-offset,line]);
      }
      rows.push([king.x,king.baseY+tagH+5],[king.x,king.y-tagH*.8]);
      for(const [cx,proposed] of rows){
        let cy=proposed;
        for(const r of reserved){
          if(r.y<=0 && r.x<cx+tagHalf+3 && r.x+r.w>cx-tagHalf-3)
            cy=Math.max(cy,r.y+r.h+tagH+4);
        }
        if(blocked(cx,cy,tagW,tagH))continue;
        if(cx<tagHalf+4 || cx+tagHalf>width-4 || cy<tagH+3 || cy>height-4)continue;
        if(Math.abs(cx-x)<tagHalf+w/2+3 && y-h-3<cy && cy-tagH-3<y)continue;
        if(spots.some(p=>Math.abs(p.x-cx)<tagHalf+unit*.43+2 && p.y-2<cy && p.baseY+3>cy-tagH))continue;
        crownTag.style.left=cx+'px';
        crownTag.style.top=cy+'px';
        visible=true;
        break;
      }
    }
    crownTag.style.visibility=visible?'':'hidden';
    const obstacles=[...reserved,{x:x-w/2,y:y-h,w,h}];
    if(visible)obstacles.push({x:parseFloat(crownTag.style.left)-tagHalf,y:parseFloat(crownTag.style.top)-tagH,w:tagW,h:tagH});
    positionNames({spots,width,height,unit,obstacles,labelled:selected,activeLine});
    pin.style.visibility=(spot.baseY<0||spot.y>height||spot.x<0||spot.x>width)?'hidden':'';
  }

  function scheduleDraw() {
    if (!frame && active) frame = requestAnimationFrame(draw);
  }
  function queueDraw() {
    positionLabels = true;
    scheduleDraw();
  }
  function reset() {
    orbit=null;
    endOpening();
    Object.assign(view, home);
    preferredTilt=home.elevation;
    queueDraw();
  }
  function zoom(factor) {
    const base=showingMap()?shownZoom/frameScale:view.zoom;
    if(factor>1&&showingMap()&&zoomIn.getAttribute('aria-disabled')==='true'){
      onLimit();
      return;
    }
    endOpening();
    view.zoom = clamp(base * factor, 0.7, 1.65);
    if(orbit?.overview)orbit.from.zoom=orbit.to.zoom=view.zoom;
    else orbit=null;
    queueDraw();
  }
  function rotate(dx, dy) {
    orbit=null;
    endOpening();
    view.azimuth -= dx * 0.009;
    view.elevation = clamp(view.elevation + dy * 0.009, 0.16, 1.35);
    queueDraw();
  }
  function pick(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1,
      1 - (event.clientY - rect.top) / rect.height * 2);
    raycaster.setFromCamera(pointer, camera);
    const [hit] = raycaster.intersectObjects(pickMeshes, false);
    if (!hit) return null;
    // A piece behind a platform is accessible from its label.
    const [occluder] = raycaster.intersectObject(blocks, false);
    return occluder && occluder.distance < hit.distance ? null : hit.object.userData.piece;
  }

  // A fingertip can miss a narrow pawn even when it lands next to its face.
  // Only ease a near miss toward an unambiguous, currently visible piece.
  function nearTouch(event) {
    const rect=canvas.getBoundingClientRect();
    const candidates=[];
    for(const [id,piece] of labelAnchors) {
      if(id==='library')continue;
      projected.copy(piece.position);
      projected.y+=piece.height*.57;
      projected.project(camera);
      const x=rect.left+(projected.x+1)*rect.width/2;
      const y=rect.top+(1-projected.y)*rect.height/2;
      const gap=Math.hypot(x-event.clientX,y-event.clientY);
      if(gap<21&&x>=rect.left&&x<=rect.right&&y>=rect.top&&y<=rect.bottom)candidates.push({gap,x,y,id});
    }
    candidates.sort((a,b)=>a.gap-b.gap);
    const [best,other]=candidates;
    if(!best||other&&other.gap-best.gap<4)return null;
    return pick({clientX:best.x,clientY:best.y})===best.id?best.id:null;
  }

  const pointers = new Map();
  let moved = false, pinching = false;
  let pinch = 0;
  let selection = null;
  function pinchDistance() {
    const [a, b] = pointers.values();
    return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  }
  viewport.addEventListener('pointerdown', event => {
    if(!active || event.button!==0 && event.button!==1)return;
    const handle=event.target.closest('.board-name,.piece-label,.crown-id');
    if(event.target!==canvas && !handle)return;
    if(!handle){
      event.preventDefault();
      canvas.focus({ preventScroll: true });
      canvas.setPointerCapture(event.pointerId);
    }else{
      handle.setPointerCapture(event.pointerId);
    }
    selection = null;
    if (!pointers.size) moved = pinching = false;
    pointers.set(event.pointerId, { handle, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY });
    if (pointers.size > 1) moved = pinching = true;
    pinch = pinchDistance();
    if(!handle)canvas.classList.add('dragging');
  });
  canvas.addEventListener('pointerleave',()=>onGround(null));
  viewport.addEventListener('pointerleave',()=>pointAtPiece(null));
  viewport.addEventListener('pointermove', event => {
    if(!active)return;
    const previous = pointers.get(event.pointerId);
    if (!previous) {
      if(event.target===canvas && event.pointerType==='mouse'){
        const id=pick(event);
        canvas.classList.toggle('over-piece',Boolean(id));
        pointAtPiece(id);
        const tile=!id&&raycaster.intersectObject(blocks,false)[0];
        onGround(tile?.instanceId??null);
      }
      return;
    }
    if(previous.handle){
      if(pointers.size===1 && Math.hypot(event.clientX-previous.startX,event.clientY-previous.startY)<7)return;
      previous.handle=null;
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.add('dragging');
    }
    const dx = event.clientX - previous.x;
    const dy = event.clientY - previous.y;
    previous.x = event.clientX;
    previous.y = event.clientY;
    if (pointers.size > 1) {
      const distance = pinchDistance();
      if (pinch > 0 && distance > 0) zoom(distance / pinch);
      pinch = distance;
    } else {
      const threshold = Math.hypot(event.clientX - previous.startX, event.clientY - previous.startY);
      if (threshold > 4 || moved) {
        const justStarted = !moved;
        moved = true;
        rotate(justStarted ? event.clientX - previous.startX : dx, justStarted ? event.clientY - previous.startY : dy);
      }
    }
  });
  function finishPointer(event) {
    const tracked = pointers.get(event.pointerId);
    if (!tracked) return;
    pointers.delete(event.pointerId);
    pinch = pinchDistance();
    if (!pointers.size) canvas.classList.remove('dragging');
    if(moved&&!pinching&&!pointers.size&&event.type==='pointerup'){
      const dx=Math.abs(event.clientX-tracked.startX),dy=Math.abs(event.clientY-tracked.startY);
      if(dy>=dx*.7)preferredTilt=view.elevation;
      if(showingMap() || (dx>14&&dx>dy*1.45))showOverview();
    }
    if (!tracked.handle && event.type === 'pointerup' && event.button === 0 && !moved && !pointers.size) {
      const id = pick(event);
      const point = id ? null : raycaster.intersectObject(blocks,false)[0]?.point;
      const nearby=!id&&event.pointerType==='touch'?nearTouch(event):null;
      selection = { id:id||nearby, point };
    }
  }
  // Open on the browser's *click* only. A touch produces pointerup, touchend
  // and then a synthetic click. Opening on pointerup lets that last click
  // land on a video button in the newly mounted dialog.
  canvas.addEventListener('click', event => {
    const choice = selection;
    selection = null;
    if (!choice || event.button !== 0) return;
    if (choice.id) onPick(choice.id,canvas);
    else if (choice.point) ripple(choice.point.x,choice.point.z);
  });
  viewport.addEventListener('pointerup', finishPointer);
  viewport.addEventListener('pointercancel', finishPointer);
  canvas.addEventListener('lostpointercapture', finishPointer);
  canvas.addEventListener('auxclick', event => { if (event.button === 1) event.preventDefault(); });
  canvas.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1);
    zoom(Math.exp(clamp(-delta * 0.0018, -0.39, 0.39)));
  }, { passive: false });

  canvas.addEventListener('keydown', event => {
    const actions = {
      ArrowLeft: () => rotate(-20, 0), ArrowRight: () => rotate(20, 0),
      ArrowUp: () => rotate(0, 17), ArrowDown: () => rotate(0, -17),
      '+': () => zoom(1.13), '=': () => zoom(1.13), '-': () => zoom(1 / 1.13),
      Home: reset
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
    if(event.key==='ArrowUp'||event.key==='ArrowDown')preferredTilt=view.elevation;
    if(event.key==='ArrowLeft'||event.key==='ArrowRight')showOverview();
  });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    active = false;
    onFailure();
  });
  window.addEventListener('pointermove', followPointer, { passive: true });
  document.documentElement.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') followPointer(event);
  });
  canvas.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') followPointer(event);
  });
  new ResizeObserver(queueDraw).observe(viewport);
  draw();
  blinkSoon();
  return { zoom, reset, queueDraw, pointTo, showOverview, revealSelected, replayOpening, endOpening, relight, framePiece };
}



window.dispatchEvent(new CustomEvent('portfolio:board',{ detail: mountBoard }));
})();
