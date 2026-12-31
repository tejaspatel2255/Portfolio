export const scrollProgressRef: { current: number } = { current: 0 };
export const layersProgressRef: { current: number } = { current: 0 };
export const flowProgressRef: { current: number } = { current: 0 };
export const contactProgressRef: { current: number } = { current: 0 };
export const pointerRef: { current: { x: number; y: number } } = {
  current: { x: 0, y: 0 },
};

export interface ProjectedSlab {
  leftX: number;
  leftY: number;
  rightX: number;
  rightY: number;
  centerY: number;
}

export const layerProjectionRef: {
  width: number;
  height: number;
  slabs: ProjectedSlab[];
} = {
  width: 0,
  height: 0,
  slabs: [
    { leftX: 0, leftY: 0, rightX: 0, rightY: 0, centerY: 0 },
    { leftX: 0, leftY: 0, rightX: 0, rightY: 0, centerY: 0 },
    { leftX: 0, leftY: 0, rightX: 0, rightY: 0, centerY: 0 },
    { leftX: 0, leftY: 0, rightX: 0, rightY: 0, centerY: 0 },
  ],
};

let activeLayer = -1;
const layerListeners = new Set<() => void>();

export function setActiveLayer(idx: number) {
  if (activeLayer === idx) return;
  activeLayer = idx;
  layerListeners.forEach((cb) => cb());
}

export function getActiveLayer(): number {
  return activeLayer;
}

export function subscribeActiveLayer(cb: () => void) {
  layerListeners.add(cb);
  return () => {
    layerListeners.delete(cb);
  };
}
