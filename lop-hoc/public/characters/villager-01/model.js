// villager-01 — dân làng tiều tụy thời trung cổ (dark fantasy): áo choàng vải bố vá chằng vá đụp có mũ trùm
// buông sau cổ, áo chẽn sờn buộc dây, thắt lưng da với túi và tép tỏi, tay trái cầm chĩa ba bốn răng,
// tay phải xách đèn bão sắt có ngọn lửa ấm. Ảnh nguồn là tranh sơn dầu có nền phức tạp nên gói này chỉ có 3D (không có rối giấy).
// Hợp đồng với bộ xương (rig.js): xem characters/_mau/model.js. Nhìn về +z, chân chạm y = 0.
export function createCharacter(kit) {
  const { THREE, Face, toon, part, strand, angerSprite, lathe } = kit;
  const DS = THREE.DoubleSide;
  const mats = {
    skin: toon(0xe3c3a0, {}, -0.2),
    hair: toon(0x4a3a2c, { side: DS }, 0.55, 1.45),
    burlap: toon(0x8a6a3c, { side: DS }, 0.45, 0.5),      // áo choàng vải bố
    patch: toon(0x6e5a44, { side: DS }, 0.55, 1.3),       // miếng vá
    tunic: toon(0xb0a07a, { side: DS }, 0.25, 0.9),       // áo chẽn bên trong
    pants: toon(0x3b2e25, {}, 0.5, 1.45),
    leather: toon(0x5a3a22, {}, 0.6, 0.4),                // da: thắt lưng, túi, găng, ủng
    iron: toon(0x8e949a, {}, 0.5, 0.3),
    rust: toon(0x7a4a2a, {}, 0.6, 0.3),
    wood: toon(0x7a5230, {}, 0.45, 1.5),
    garlic: toon(0xf2ead6, {}, 0.12, 0.9),
    rope: toon(0xb9955a, {}, 0.3),
    glass: new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.72, side: DS }),
    flame: new THREE.MeshBasicMaterial({ color: 0xffe08a }),
  };
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);

  // ---------- Chân: quần sẫm, ủng da ----------
  const makeLeg = (x) => {
    const leg = new THREE.Group();
    leg.position.set(x, 0.9, 0);
    const pant = part(new THREE.CapsuleGeometry(0.072, 0.6, 4, 12), mats.pants, 0.011);
    pant.position.y = -0.46;
    const boot = part(new THREE.CapsuleGeometry(0.08, 0.14, 4, 12), mats.leather, 0.011);
    boot.position.y = -0.8;
    const foot = part(new THREE.SphereGeometry(0.085, 16, 12), mats.leather, 0.011);
    foot.scale.set(1, 0.7, 1.7);
    foot.position.set(0, -0.86, 0.05);
    const patchLeg = part(new THREE.BoxGeometry(0.1, 0.1, 0.01), mats.patch, 0.006);
    patchLeg.position.set(x > 0 ? -0.01 : 0.01, -0.4, 0.072);
    leg.add(pant, boot, foot, patchLeg);
    body.add(leg);
    return leg;
  };
  const legL = makeLeg(0.1), legR = makeLeg(-0.1);

  // ---------- Hông + vạt áo choàng dài đến gối ----------
  const hips = new THREE.Group();
  hips.position.y = 0.9;
  body.add(hips);
  const skirt = new THREE.Group();
  skirt.position.y = 0.12;
  hips.add(skirt);
  skirt.add(part(lathe([[0.19, 0.0], [0.215, -0.2], [0.245, -0.42], [0.26, -0.56]]), mats.burlap, 0.012));
  const under = part(lathe([[0.19, -0.05], [0.2, -0.35], [0.22, -0.62]]), mats.tunic, 0.01); // áo chẽn lòi dưới gấu
  skirt.add(under);
  for (let i = 0; i < 30; i++) { // gấu sờn xơ
    const a = (i / 30) * Math.PI * 2;
    const f = part(new THREE.ConeGeometry(0.018, 0.07 + (i % 3) * 0.03, 4), mats.burlap, 0.005);
    f.rotation.x = Math.PI;
    f.position.set(Math.sin(a) * 0.255, -0.59 - (i % 3) * 0.012, Math.cos(a) * 0.255);
    skirt.add(f);
  }
  for (const [x, y, z, w, h] of [[0.1, -0.25, 0.235, 0.13, 0.15], [-0.14, -0.43, 0.225, 0.11, 0.12]]) { // miếng vá trên vạt áo
    const p = part(new THREE.BoxGeometry(w, h, 0.012), mats.patch, 0.006);
    p.position.set(x, y, z);
    p.rotation.y = x * 0.9;
    skirt.add(p);
  }

  // ---------- Thân ----------
  const torso = new THREE.Group();
  torso.position.y = 0.06;
  hips.add(torso);
  const chest = part(new THREE.CapsuleGeometry(0.16, 0.26, 6, 16), mats.burlap);
  chest.scale.z = 0.75;
  chest.position.y = 0.26;
  torso.add(chest);
  const vee = part(new THREE.BoxGeometry(0.1, 0.2, 0.012), mats.tunic, 0.008); // áo chẽn lộ ở ngực
  vee.position.set(0, 0.39, 0.118);
  torso.add(vee);
  for (let i = 0; i < 4; i++) { // dây buộc cổ áo
    const lace = part(new THREE.BoxGeometry(0.07, 0.007, 0.006), mats.rope, 0.004);
    lace.position.set(0, 0.34 + i * 0.03, 0.126);
    lace.rotation.z = i % 2 ? 0.5 : -0.5;
    torso.add(lace);
  }
  for (const [x, y, w, h] of [[0.07, 0.3, 0.1, 0.1], [-0.1, 0.12, 0.09, 0.08]]) { // vá ngực, vá ngang bụng
    const p = part(new THREE.BoxGeometry(w, h, 0.01), mats.patch, 0.006);
    p.position.set(x, y, 0.121);
    torso.add(p);
  }
  // mũ trùm buông sau cổ + cổ áo cuộn
  const hood = part(new THREE.SphereGeometry(0.2, 18, 10, Math.PI, Math.PI, 0, Math.PI * 0.7), mats.burlap, 0.012);
  hood.scale.set(1, 0.8, 1);
  hood.rotation.x = -0.35;
  hood.position.set(0, 0.5, -0.03);
  const rollCollar = part(new THREE.TorusGeometry(0.15, 0.045, 8, 22), mats.burlap, 0.01);
  rollCollar.rotation.x = Math.PI / 2;
  rollCollar.scale.set(1, 0.85, 1);
  rollCollar.position.set(0, 0.5, 0);
  torso.add(hood, rollCollar);

  // thắt lưng da, khoá sắt, túi hai bên, tép tỏi treo
  const belt = part(new THREE.CylinderGeometry(0.19, 0.19, 0.065, 22, 1, true), mats.leather, 0.01);
  belt.scale.z = 0.82;
  belt.position.y = 0.02;
  const buckle = part(new THREE.BoxGeometry(0.06, 0.05, 0.015), mats.iron, 0.006);
  buckle.position.set(0, 0.02, 0.165);
  torso.add(belt, buckle);
  for (const s of [-1, 1]) {
    const pouch = part(new THREE.BoxGeometry(0.1, 0.13, 0.07), mats.leather, 0.009);
    pouch.position.set(s * 0.2, -0.04, 0.03);
    pouch.rotation.z = -s * 0.1;
    const flap = part(new THREE.BoxGeometry(0.1, 0.05, 0.075), mats.leather, 0.007);
    flap.position.set(s * 0.2, 0.02, 0.03);
    torso.add(pouch, flap);
  }
  const garlic = new THREE.Group();
  garlic.position.set(-0.07, 0.0, 0.17);
  garlic.add(strand([[0, 0, 0], [0.003, -0.05, 0.004], [0, -0.1, 0.004]], 0.005, mats.rope, 0.003));
  for (const [x, y] of [[0, -0.14], [0.03, -0.11]]) {
    const bulb = part(new THREE.SphereGeometry(0.036, 12, 10), mats.garlic, 0.006);
    bulb.scale.set(1, 0.9, 1);
    bulb.position.set(x, y, 0.01);
    const tip = part(new THREE.ConeGeometry(0.012, 0.04, 6), mats.garlic, 0.004);
    tip.position.set(x, y + 0.045, 0.01);
    garlic.add(bulb, tip);
  }
  torso.add(garlic);

  // ---------- Tay: ống tay vải bố, găng da ----------
  const makeArm = (s) => {
    const arm = new THREE.Group();
    arm.position.set(s * 0.215, 0.5, 0);
    const shoulder = part(new THREE.SphereGeometry(0.075, 12, 10), mats.burlap, 0.01);
    const upper = part(new THREE.CapsuleGeometry(0.06, 0.2, 4, 10), mats.burlap, 0.01);
    upper.position.y = -0.17;
    const elbow = new THREE.Group();
    elbow.position.y = -0.32;
    const fore = part(new THREE.CapsuleGeometry(0.055, 0.2, 4, 10), mats.burlap, 0.01);
    fore.position.y = -0.14;
    const cuff = part(new THREE.CylinderGeometry(0.062, 0.058, 0.05, 12), mats.leather, 0.007);
    cuff.position.y = -0.285;
    const hand = part(new THREE.SphereGeometry(0.058, 12, 10), mats.leather, 0.01);
    hand.scale.set(1, 1.15, 0.95);
    hand.position.y = -0.34;
    elbow.add(fore, cuff, hand);
    arm.add(shoulder, upper, elbow);
    torso.add(arm);
    return { arm, elbow };
  };
  const L = makeArm(1), R = makeArm(-1);

  // Chĩa ba bốn răng cũ kỹ ở tay trái (+x): cán gỗ dựng đứng, đầu sắt ngay trên bàn tay
  const fork = new THREE.Group();
  fork.position.set(0.0, -0.34, 0.0);
  const shaft = part(new THREE.CylinderGeometry(0.02, 0.022, 1.45, 10), mats.wood, 0.007);
  shaft.position.y = 0.05;
  const socket = part(new THREE.CylinderGeometry(0.03, 0.022, 0.1, 10), mats.iron, 0.006);
  socket.position.y = 0.8;
  const bar = part(new THREE.BoxGeometry(0.2, 0.025, 0.02), mats.iron, 0.005);
  bar.position.y = 0.89;
  fork.add(shaft, socket, bar);
  for (let i = 0; i < 4; i++) {
    const tine = part(new THREE.ConeGeometry(0.011, 0.36, 6), mats.iron, 0.004);
    tine.position.set(-0.085 + i * 0.057, 1.06, 0);
    fork.add(tine);
  }
  L.elbow.add(fork);

  // Đèn bão sắt ở tay phải (-x): quai xách, đế gỉ, kính cam, ngọn lửa
  const lantern = new THREE.Group();
  lantern.position.set(0, -0.36, 0.0);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.007, 6, 18, Math.PI), mats.iron);
  handle.position.y = 0.0;
  const lBase = part(new THREE.CylinderGeometry(0.075, 0.085, 0.05, 14), mats.rust, 0.006);
  lBase.position.y = -0.29;
  const lGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.07, 0.17, 14, 1, true), mats.glass);
  lGlass.position.y = -0.2;
  const lTop = part(new THREE.CylinderGeometry(0.035, 0.07, 0.05, 14), mats.rust, 0.006);
  lTop.position.y = -0.095;
  const lCap = part(new THREE.SphereGeometry(0.025, 10, 8), mats.rust, 0.005);
  lCap.position.y = -0.055;
  const lFlame = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), mats.flame);
  lFlame.scale.set(0.8, 1.5, 0.8);
  lFlame.position.y = -0.21;
  lantern.add(handle, lBase, lGlass, lTop, lCap, lFlame);
  for (const a of [0.8, 2.4]) { // khung sắt chéo
    const rod = part(new THREE.BoxGeometry(0.008, 0.2, 0.008), mats.iron, 0.003);
    rod.position.set(Math.cos(a) * 0.064, -0.19, Math.sin(a) * 0.064);
    lantern.add(rod);
  }
  R.elbow.add(lantern);

  // ---------- Cổ + đầu: mặt khắc khổ, tóc nâu rối, râu lởm chởm ----------
  const neck = part(new THREE.CylinderGeometry(0.055, 0.065, 0.14, 12), mats.skin, 0.009);
  neck.position.y = 0.58;
  torso.add(neck);
  const head = new THREE.Group();
  head.position.y = 0.64;
  torso.add(head);
  const HC = 0.16, HR = 0.14;
  const skull = part(new THREE.SphereGeometry(HR, 28, 22), mats.skin);
  skull.scale.set(0.9, 1.1, 0.98);
  skull.position.y = HC;
  head.add(skull);
  const jaw = part(new THREE.SphereGeometry(0.1, 16, 12), mats.skin, 0.01);
  jaw.scale.set(0.95, 0.8, 0.9);
  jaw.position.set(0, HC - 0.1, 0.02);
  head.add(jaw);
  for (const s of [-1, 1]) {
    const ear = part(new THREE.SphereGeometry(0.03, 10, 8), mats.skin, 0.006);
    ear.scale.set(0.5, 1, 0.8);
    ear.position.set(s * 0.125, HC, -0.005);
    head.add(ear);
  }
  const face = new Face(), A = 0.9;
  const faceMesh = new THREE.Mesh(
    new THREE.SphereGeometry(HR + 0.003, 32, 24, Math.PI / 2 - A, 2 * A, Math.PI / 2 - A, 2 * A),
    new THREE.MeshBasicMaterial({ map: face.texture, transparent: true, depthWrite: false }));
  faceMesh.scale.set(0.9, 1.1, 0.98);
  faceMesh.position.y = HC;
  head.add(faceMesh);
  const cap = part(new THREE.SphereGeometry(HR + 0.02, 26, 14, 0, Math.PI * 2, 0, Math.PI * 0.36), mats.hair, 0.01);
  cap.scale.set(0.9, 1.1, 0.98);
  cap.position.y = HC;
  head.add(cap);
  const back = part(new THREE.SphereGeometry(HR + 0.02, 24, 16, Math.PI * 0.95, Math.PI * 1.1, 0, Math.PI * 0.62), mats.hair, 0.01);
  back.scale.set(0.9, 1.1, 0.98);
  back.position.y = HC;
  head.add(back);
  for (let i = -3; i <= 3; i++) { // mái rũ xơ xác trên trán
    head.add(strand([[i * 0.035, HC + 0.15, 0.06], [i * 0.04 + 0.01, HC + 0.12, 0.12], [i * 0.042 + 0.02 * (i % 2 ? 1 : -1), HC + 0.07 - Math.abs(i) * 0.004, 0.13]], 0.011, mats.hair, 0.005));
  }

  const anger = angerSprite();
  anger.position.set(0.22, HC + 0.3, 0.1);
  anger.scale.setScalar(0.001);
  head.add(anger);

  return { root, body, hips, skirt, torso, head, anger, face, mats, legL, legR, armL: L.arm, elbowL: L.elbow, armR: R.arm, elbowR: R.elbow };
}
