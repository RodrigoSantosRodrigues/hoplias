import { fabric } from 'fabric';
import Link, { LinkObject } from './Link';
import { NodeObject } from './Node';
import { PortObject } from './Port';

// @ts-ignore
export interface CurvedLinkObject extends LinkObject {
    type: 'curvedLink';
    superType: 'link';
}

// @ts-ignore
export class CurvedLink extends Link implements CurvedLinkObject, fabric.Object {
    // @ts-ignore
    public type = 'curvedLink' as const;
    public superType = 'link' as const;

    constructor(
        fromNode: Partial<NodeObject> | null,
        fromPort: { left: number; top: number; id?: string } | Partial<PortObject>,
        toNode: Partial<NodeObject> | null,
        toPort: { left: number; top: number; id?: string } | Partial<PortObject>,
        options: Partial<LinkObject> = {}
    ) {
        // @ts-ignore
        super(fromNode, fromPort, toNode, toPort, options);
        
        // @ts-ignore
        this.set({
            lockScalingX: true,
            lockScalingY: true,
            lockSkewingX: true,
            lockSkewingY: true,
            lockRotation: true,
            hasControls: false,
            hasBorders: false,
            selectable: true,
            evented: true,
            noScaleCache: true,
            strokeUniform: true
        });
    }

    _render(ctx: CanvasRenderingContext2D) {
        // @ts-ignore
        const x1 = this.x1 ?? 0;
        // @ts-ignore
        const y1 = this.y1 ?? 0;
        // @ts-ignore
        const x2 = this.x2 ?? 0;
        // @ts-ignore
        const y2 = this.y2 ?? 0;
        // @ts-ignore
        const stroke = this.stroke ?? 'black';
        // @ts-ignore
        const strokeWidth = this.strokeWidth ?? 1;

        // @ts-ignore
        ctx.strokeStyle = stroke;
        ctx.lineWidth = strokeWidth;

        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        const cp1x = midX + (y2 - y1) * 0.2;
        const cp1y = midY - (x2 - x1) * 0.2;
        const cp2x = midX - (y2 - y1) * 0.2;
        const cp2y = midY + (x2 - x1) * 0.2;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x2, y2);
        ctx.stroke();

        ctx.save();
        const xDiff = x2 - x1;
        const yDiff = y2 - y1;
        const angle = Math.atan2(yDiff, xDiff);
        
        ctx.translate(x2, y2);
        ctx.rotate(angle);
        
        ctx.beginPath();
        ctx.moveTo(5, 0);
        ctx.lineTo(-5, 5);
        ctx.lineTo(-5, -5);
        ctx.closePath();
        // @ts-ignore
        ctx.fillStyle = stroke;
        ctx.fill();
        ctx.restore();
    }

    static fromObject(options: LinkObject, callback: (obj: CurvedLink) => void) {
        const { fromNode, fromPort, toNode, toPort } = options;
        return callback(new CurvedLink(
            fromNode, 
            fromPort ?? { left: 0, top: 0 }, 
            toNode, 
            toPort ?? { left: 0, top: 0 }, 
            options
        ));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        CurvedLink: typeof CurvedLink;
    }
}

export const registerCurvedLink = () => {
    fabric.classRegistry.setClass(CurvedLink, 'CurvedLink');
};

export default CurvedLink;
