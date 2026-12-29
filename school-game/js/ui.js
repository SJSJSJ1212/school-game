// 대화창과 메뉴 (HTML 요소 제어)
const $ = id => document.getElementById(id);
const UI = {
  lines: null, index: 0,
  get talking() { return this.lines !== null; },
  get menuOpen() { return !$('menu').hidden; },
  startDialog(npc) {
    this.lines = DIALOGUES[npc.id];
    this.index = 0;
    $('speaker').textContent = npc.name;
    $('line').textContent = this.lines[0];
    $('dialog').hidden = false;
  },
  nextLine() {
    if (++this.index < this.lines.length) $('line').textContent = this.lines[this.index];
    else this.closeDialog();
  },
  closeDialog() { this.lines = null; $('dialog').hidden = true; },
  toggleMenu() { $('menu').hidden = !$('menu').hidden; }
};
