export const lerp = (start: number, end: number, amt: number) => start + (end - start) * amt;

export const lerpAngle = (start: number, end: number, amt: number) => {
    let delta = end - start;
    
    // Normalize the delta to take the shortest path across the boundary
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    
    return start + delta * amt;
};

export function randomEntry<Type>(array: Array<Type>): Type {
    const noOfElements = array.length;
    return array[Math.floor(Math.random() * noOfElements)]
}

export type ColorComponents = {
    r: number;
    g: number;
    b: number;
}

export const getColorComponents = (color: string): ColorComponents => {
    const r = (parseInt(color.slice(1, 3), 16)) & 255;
    const g = (parseInt(color.slice(3, 5), 16)) & 255;
    const b = (parseInt(color.slice(5, 7), 16)) & 255;
    return { r, g, b };
}