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
        
        ctx.save();
        const xDiff = this.x2! - this.x1!;
        const yDiff = this.y2! - this.y1!;
        const angle = Math.atan2(yDiff, xDiff);
        
        // Calculate midpoint
        const midX = (this.x1! + this.x2!) / 2;
        const midY = (this.y1! + this.y2!) / 2;
        
        ctx.translate(midX, midY);
        ctx.rotate(angle);
        
        // Draw arrowhead
        ctx.beginPath();
        ctx.moveTo(5, 0);
        ctx.lineTo(-5, 5);
        ctx.lineTo(-5, -5);
        ctx.closePath();
        // @ts-ignore
        ctx.fillStyle = this.stroke || 'black';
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
