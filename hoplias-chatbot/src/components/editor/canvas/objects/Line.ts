import { fabric } from 'fabric';

// @ts-ignore
export interface LineObject extends fabric.ILineOptions {
    type: 'line';
    superType: 'drawing';
    x1?: number;
    x2?: number;
    y1?: number;
    y2?: number;
}

// @ts-ignore
export class Line extends fabric.Line implements LineObject {
    // @ts-ignore
    public type = 'line' as const;
    public superType = 'drawing' as const;
    // @ts-ignore
    public x1?: number;
    // @ts-ignore
    public x2?: number;
    // @ts-ignore
    public y1?: number;
    // @ts-ignore
    public y2?: number;

    constructor(points: number[] | undefined, options: Partial<LineObject> = {}) {
        // @ts-ignore
        super(points || [0, 0, 0, 0], {
            strokeWidth: 2,
            stroke: 'black',
            selectable: true,
            hasBorders: true,
            hasControls: true,
            lockScalingX: false,
            lockScalingY: false,
            lockRotation: false,
            ...options
        });
        if (!points && options) {
            const { x1 = 0, y1 = 0, x2 = 0, y2 = 0 } = options;
            points = [x1, y1, x2, y2];
            // @ts-ignore
            this.x1 = x1;
            // @ts-ignore
            this.y1 = y1;
            // @ts-ignore
            this.x2 = x2;
            // @ts-ignore
            this.y2 = y2;
        }
    }

    toObject(): any {
        return {
            ...super.toObject(),
            type: this.type,
            superType: this.superType,
            x1: this.x1,
            y1: this.y1,
            x2: this.x2,
            y2: this.y2,
        };
    }

    _render(ctx: CanvasRenderingContext2D) {
        super._render(ctx);
    }

    static fromObject(options: LineObject, callback: (obj: Line) => void) {
        const { x1 = 0, y1 = 0, x2 = 0, y2 = 0 } = options;
        return callback(new Line([x1, y1, x2, y2], options));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        Line: typeof Line;
    }
}

export const registerLine = () => {
    fabric.classRegistry.setClass(Line, 'Line');
};

export default Line;
