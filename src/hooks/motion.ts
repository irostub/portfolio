// 움직임 효과를 써도 되는지. main.tsx가 reduced-motion이 아닐 때만 `anim` 클래스를 붙인다.
export function motionOk(): boolean {
  return document.documentElement.classList.contains("anim");
}

export function canTilt(): boolean {
  return motionOk() && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}
