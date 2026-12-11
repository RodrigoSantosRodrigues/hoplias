import { fabric } from 'fabric';
import Link, { LinkObject } from './Link';
import { NodeObject } from './Node';
import { PortObject } from './Port';

// @ts-ignore
export interface OrthogonalLinkObject extends LinkObject {
    type: 'OrthogonalLink';
    superType: 'link';
}

export class OrthogonalLink extends Link implements OrthogonalLinkObject {
    // @ts-ignore
    public type = 'OrthogonalLink' as const;
    public superType = 'link' as const;

    constructor(
        fromNode: Partial<NodeObject>,
        fromPort: Partial<PortObject>,
        toNode: Partial<NodeObject>,
        toPort: Partial<PortObject>,
        options: Partial<LinkObject> = {}
    ) {
        super(fromNode, fromPort, toNode, toPort, {
            ...options,
            hasBorders: false,
            hasControls: false,
            // @ts-ignore
            hasRotatingPoint: false,
            lockMovementX: true,
            lockMovementY: true,
            selectable: false,
            originX: 'center',
            originY: 'center',
            lockScalingX: true,
            lockScalingY: true,
            strokeWidth: 4,
            perPixelTargetFind: true,
        });
    }

    toObject(): any {
        return {
            ...super.toObject(),
            type: this.type,
            superType: this.superType,
        };
    }

    _render(ctx: CanvasRenderingContext2D) {
        const { x1, y1, x2, y2 } = this;
        // @ts-ignore
        ctx.strokeStyle = this.stroke || 'black';
        const fp = { x: (x1 - x2) / 2, y: (y1 - y2) / 2 };
        const sp = { x: (x2 - x1) / 2, y: (y2 - y1) / 2 };
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(fp.x, fp.y);
        ctx.lineTo(fp.x, sp.y / 2);
        ctx.lineTo(sp.x, sp.y / 2);
        ctx.lineTo(sp.x, sp.y);
        ctx.stroke();
        
        ctx.save();
        const xDiff = this.x2 - this.x1;
        const yDiff = this.y2 - this.y1;
        const angle = Math.atan2(yDiff, xDiff);
        ctx.translate((this.x2 - this.x1) / 2, (this.y2 - this.y1) / 2);
        ctx.rotate(angle >= 0 ? 1.57 : -1.57);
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

    static fromObject(options: LinkObject, callback: (obj: OrthogonalLink) => void) {
        const { fromNode, fromPort, toNode, toPort } = options;
        return callback(new OrthogonalLink(
            fromNode ?? {}, 
            // @ts-ignore
            fromPort ?? { left: 0, top: 0 }, 
            toNode ?? {}, 
            toPort ?? { left: 0, top: 0 }, 
            options
        ));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        OrthogonalLink: typeof OrthogonalLink;
    }
}

export const registerOrthogonalLink = () => {
    fabric.classRegistry.setClass(OrthogonalLink, 'OrthogonalLink');
};

export default OrthogonalLink;
