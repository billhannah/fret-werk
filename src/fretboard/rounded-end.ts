export interface Point {
  x: number;
  y: number;
}

interface CornerGeometry {
  maxRadius: number;
  pointOnFirst: Point;
  pointOnSecond: Point;
}

export interface RoundedEnd {
  radius: number;
  topSidePoint: Point;
  topCapPoint: Point;
  bottomCapPoint: Point;
  bottomSidePoint: Point;
  path: string;
}

const cornerGeometry = (
  vertex: Point,
  firstNeighbor: Point,
  secondNeighbor: Point,
  radius: number,
): CornerGeometry => {
  const firstVector = { x: firstNeighbor.x - vertex.x, y: firstNeighbor.y - vertex.y };
  const secondVector = { x: secondNeighbor.x - vertex.x, y: secondNeighbor.y - vertex.y };
  const firstLength = Math.hypot(firstVector.x, firstVector.y);
  const secondLength = Math.hypot(secondVector.x, secondVector.y);
  if (firstLength === 0 || secondLength === 0) {
    return {
      maxRadius: 0,
      pointOnFirst: vertex,
      pointOnSecond: vertex,
    };
  }

  const cosine = Math.max(
    -1,
    Math.min(
      1,
      (firstVector.x * secondVector.x + firstVector.y * secondVector.y) /
        (firstLength * secondLength),
    ),
  );
  const tangent = Math.tan(Math.acos(cosine) / 2);
  const tangentDistance = tangent === 0 ? 0 : radius / tangent;
  const maxRadius = Math.min(firstLength, secondLength / 2) * tangent;

  return {
    maxRadius,
    pointOnFirst: {
      x: vertex.x + (firstVector.x / firstLength) * tangentDistance,
      y: vertex.y + (firstVector.y / firstLength) * tangentDistance,
    },
    pointOnSecond: {
      x: vertex.x + (secondVector.x / secondLength) * tangentDistance,
      y: vertex.y + (secondVector.y / secondLength) * tangentDistance,
    },
  };
};

const pointString = (point: Point) => `${point.x} ${point.y}`;

export const calculateRoundedEnd = (
  topEnd: Point,
  bottomEnd: Point,
  topStart: Point,
  bottomStart: Point,
  requestedRadius: number,
): RoundedEnd => {
  const topCornerLimit = cornerGeometry(topEnd, topStart, bottomEnd, 0);
  const bottomCornerLimit = cornerGeometry(bottomEnd, bottomStart, topEnd, 0);
  const radius = Math.min(
    Math.max(0, requestedRadius),
    topCornerLimit.maxRadius,
    bottomCornerLimit.maxRadius,
  );
  const topCorner = cornerGeometry(topEnd, topStart, bottomEnd, radius);
  const bottomCorner = cornerGeometry(bottomEnd, bottomStart, topEnd, radius);
  const path =
    radius === 0
      ? `M ${pointString(topEnd)} L ${pointString(bottomEnd)}`
      : [
          `M ${pointString(topCorner.pointOnFirst)}`,
          `A ${radius} ${radius} 0 0 1 ${pointString(topCorner.pointOnSecond)}`,
          `L ${pointString(bottomCorner.pointOnSecond)}`,
          `A ${radius} ${radius} 0 0 1 ${pointString(bottomCorner.pointOnFirst)}`,
        ].join(' ');

  return {
    radius,
    topSidePoint: topCorner.pointOnFirst,
    topCapPoint: topCorner.pointOnSecond,
    bottomCapPoint: bottomCorner.pointOnSecond,
    bottomSidePoint: bottomCorner.pointOnFirst,
    path,
  };
};
