// 키보드 입력 관리. e.code를 써서 한글 입력 상태에서도 동작한다.
const Input = {
  down: {},     // 누르고 있는 키
  pressed: {},  // 이번 프레임에 새로 누른 키
  isDown(code) { return !!this.down[code]; },
  wasPressed(code) { return !!this.pressed[code]; },
  endFrame() { this.pressed = {}; }
};
addEventListener('keydown', e => {
  if (!e.repeat) Input.pressed[e.code] = true;
  Input.down[e.code] = true;
});
addEventListener('keyup', e => { Input.down[e.code] = false; });
addEventListener('blur', () => { Input.down = {}; }); // 창을 벗어나면 키 해제
