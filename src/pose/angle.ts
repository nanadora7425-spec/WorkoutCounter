export function calculateAngle(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
) {
  const abx = ax - bx;
  const aby = ay - by;

  const cbx = cx - bx;
  const cby = cy - by;

  const dot =
    abx * cbx +
    aby * cby;

  const magAB =
    Math.sqrt(abx * abx + aby * aby);

  const magCB =
    Math.sqrt(cbx * cbx + cby * cby);

  const angle =
    Math.acos(
      dot / (magAB * magCB)
    );

  return (
    angle * 180
  ) / Math.PI;
}