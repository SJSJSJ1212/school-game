// 2등신 도트 캐릭터 그리기. (x, y)는 발 위치의 중심
function drawChibi(ctx, x, y, hair, shirt) {
  x = Math.round(x); y = Math.round(y);
  const rect = (color, dx, dy, w, h) => { ctx.fillStyle = color; ctx.fillRect(x + dx, y + dy, w, h); };
  rect('#0003', -6, -2, 12, 3);      // 그림자
  rect(shirt, -4, -8, 8, 6);         // 몸
  rect('#34345a', -4, -2, 3, 3);     // 다리
  rect('#34345a', 1, -2, 3, 3);
  rect('#ffd9b3', -6, -18, 12, 10);  // 머리
  rect(hair, -7, -20, 14, 6);        // 머리카락
  rect('#2b2a4a', -3, -13, 2, 2);    // 눈
  rect('#2b2a4a', 2, -13, 2, 2);
}

const player = {
  x: 160, y: 200, speed: 70, // speed: 초당 픽셀
  reset() { this.x = 160; this.y = 200; },
  // 발 주변 네 모서리가 막혀 있지 않은지 확인
  canStand(x, y) {
    return [[-5, -4], [4, -4], [-5, 0], [4, 0]]
      .every(([dx, dy]) => !GameMap.isSolid(x + dx, y + dy));
  },
  update(dt) {
    let dx = Input.isDown('KeyD') - Input.isDown('KeyA');
    let dy = Input.isDown('KeyS') - Input.isDown('KeyW');
    if (dx && dy) { dx *= Math.SQRT1_2; dy *= Math.SQRT1_2; } // 대각선 속도 보정
    const nx = this.x + dx * this.speed * dt;
    const ny = this.y + dy * this.speed * dt;
    if (this.canStand(nx, this.y)) this.x = nx; // 축을 나눠 벽을 타고 미끄러짐
    if (this.canStand(this.x, ny)) this.y = ny;
  },
  draw(ctx) { drawChibi(ctx, this.x, this.y, '#3b2b2b', '#f4f4f8'); }
};

// 친구를 늘릴 때는 이 배열에 추가
const npcs = [{ id: 'jiwoo', name: '지우', x: 256, y: 88, hair: '#8a4f3d', shirt: '#8fb8e8' }];
