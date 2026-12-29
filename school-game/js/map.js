// 타일맵: # 벽, . 바닥, D 책상, W 창문
const GameMap = {
  size: 16,
  tiles: [
    "####WWW##WWW####WWW#",
    "#..................#",
    "#..................#",
    "#..DD...DD...DD....#",
    "#..................#",
    "#..................#",
    "#..DD...DD...DD....#",
    "#..................#",
    "#..................#",
    "#..DD...DD...DD....#",
    "#..................#",
    "#..................#",
    "#..................#",
    "#..................#",
    "####################"
  ],
  // 픽셀 좌표가 벽/책상인지 확인
  isSolid(x, y) {
    const row = this.tiles[Math.floor(y / this.size)];
    return !row || row[Math.floor(x / this.size)] !== '.';
  },
  draw(ctx) {
    const s = this.size;
    this.tiles.forEach((row, ty) => [...row].forEach((t, tx) => {
      const x = tx * s, y = ty * s;
      ctx.fillStyle = (tx + ty) % 2 ? '#c9925f' : '#c28a58'; // 나무 바닥
      ctx.fillRect(x, y, s, s);
      if (t === '#') { ctx.fillStyle = '#6d5a7c'; ctx.fillRect(x, y, s, s); }
      if (t === 'W') { // 노을 창문
        ctx.fillStyle = '#6d5a7c'; ctx.fillRect(x, y, s, s);
        ctx.fillStyle = '#ffb877'; ctx.fillRect(x + 2, y + 2, s - 4, s - 4);
      }
      if (t === 'D') { // 책상
        ctx.fillStyle = '#7a4b33'; ctx.fillRect(x, y + 2, s, s - 4);
        ctx.fillStyle = '#e0b07a'; ctx.fillRect(x, y + 2, s, 7);
      }
    }));
  }
};
