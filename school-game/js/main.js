// 게임 루프: 입력 처리 → 업데이트 → 그리기
const ctx = $('screen').getContext('2d');
let last = 0;

// 말을 걸 수 있는 거리의 친구 찾기
const nearbyNpc = () => npcs.find(n => Math.hypot(n.x - player.x, n.y - player.y) < 26);

function update(dt) {
  if (Input.wasPressed('Escape')) UI.toggleMenu();
  if (UI.menuOpen) return; // 메뉴 중에는 정지
  if (Input.wasPressed('KeyE')) {
    if (UI.talking) UI.nextLine();
    else if (nearbyNpc()) UI.startDialog(nearbyNpc());
  }
  if (!UI.talking) player.update(dt);
}

function draw() {
  GameMap.draw(ctx);
  // 아래쪽에 있는 캐릭터가 앞에 보이도록 y순 정렬
  [player, ...npcs].sort((a, b) => a.y - b.y).forEach(c =>
    c === player ? player.draw(ctx) : drawChibi(ctx, c.x, c.y, c.hair, c.shirt));
  const npc = nearbyNpc();
  if (npc && !UI.talking) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(npc.x - 6, npc.y - 34, 12, 11);
    ctx.fillStyle = '#2b2a4a';
    ctx.font = 'bold 9px monospace';
    ctx.fillText('E', npc.x - 3, npc.y - 25);
  }
}

function loop(time) {
  const dt = Math.min((time - last) / 1000, 0.05); // 큰 프레임 지연 방지
  last = time;
  update(dt);
  draw();
  Input.endFrame();
  requestAnimationFrame(loop);
}

// 버튼은 클릭 후 포커스를 해제해 키 입력과 겹치지 않게 한다
$('resume').onclick = e => { UI.toggleMenu(); e.target.blur(); };
$('restart').onclick = e => { player.reset(); UI.closeDialog(); UI.toggleMenu(); e.target.blur(); };

requestAnimationFrame(loop);
