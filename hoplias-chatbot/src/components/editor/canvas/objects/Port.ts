import { fabric } from 'fabric';
import { FabricObject } from '../utils';
import { LinkObject } from './Link';

export interface PortObject extends FabricObject<fabric.Rect> {
    links?: LinkObject[];
    nodeId?: string;
    enabled?: boolean;
    type?: string;
    superType?: string;
}
// @ts-ignore
export class Port extends fabric.Rect implements PortObject {
    // @ts-ignore
    public type = 'port';
    public superType = 'port';
    public links: LinkObject[] = [];
    public nodeId?: string;
    public enabled?: boolean;

    constructor(options: Partial<PortObject> = {}) {
        super({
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
            originFill: 'rgba(0, 0, 0, 0.1)',
            hoverFill: 'green',
            errorFill: 'red',
            fill: 'rgba(0, 0, 0, 0.1)',
            hoverCursor: 'pointer',
            strokeWidth: 2,
            stroke: 'rgba(0, 0, 0, 1)',
            width: 10,
            height: 10,
        });

        if (options.links) this.links = options.links;
        if (options.nodeId) this.nodeId = options.nodeId;
        this.enabled = options.enabled !== false;
    }

    toObject(): any {
        return {
            ...super.toObject(),
            // @ts-ignore
            id: this.id,
            superType: this.superType,
            enabled: this.enabled,
            nodeId: this.nodeId,
            links: this.links,
        };
    }

    _render(ctx: CanvasRenderingContext2D) {
        super._render(ctx);
    }

    static fromObject(options: PortObject, callback: (obj: Port) => void) {
        return callback(new Port(options));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        Port: typeof Port;
    }
}

export const registerPort = () => {
    fabric.classRegistry.setClass(Port, 'Port');
};

export default Port;
