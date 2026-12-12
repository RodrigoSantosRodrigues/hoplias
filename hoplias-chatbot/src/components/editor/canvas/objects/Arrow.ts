import { fabric } from 'fabric';
// @ts-ignore
export class Arrow extends fabric.Line {
    // @ts-ignore
    public type = 'arrow';
    public superType = 'drawing';
    // @ts-ignore
    constructor(points: [number, number, number, number] | null, options: fabric.ILineOptions) {
        if (!points && options) {
            const { x1, x2, y1, y2 } = options as any;
            points = [x1, y1, x2, y2];
        }
        super(points || [0, 0, 0, 0], options);
    }

    _render(ctx: CanvasRenderingContext2D) {
        super._render(ctx);
        const points = this.calcLinePoints();
        const xDiff = points.x2 - points.x1;
        const yDiff = points.y2 - points.y1;
        const angle = Math.atan2(yDiff, xDiff);
        ctx.save();
        ctx.translate(points.x2, points.y2);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-10, 4);
        ctx.lineTo(-10, -4);
        ctx.closePath();
        ctx.fillStyle = (this.stroke as string) || 'black';
        ctx.fill();
        ctx.restore();
    }

    static fromObject(options: any, callback: (obj: Arrow) => void) {
        const { x1, x2, y1, y2 } = options;
        return callback(new Arrow([x1, y1, x2, y2], options));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        Arrow: typeof Arrow;
    }
}

export const registerArrow = () => {
    fabric.classRegistry.setClass(Arrow, 'Arrow');
    fabric.classRegistry.setSVGClass(Arrow, 'Arrow');
};
