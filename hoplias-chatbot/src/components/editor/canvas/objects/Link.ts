import { fabric } from 'fabric';
import { v4 as uuid } from 'uuid';
// @ts-ignore
import { FabricObject } from '../utils';
import { OUT_PORT_TYPE, NodeObject } from './Node';
import { PortObject } from './Port';

interface SerializedLinkProps extends fabric.SerializedLineProps {
    id: string;
    name?: string;
    superType: string;
    configuration?: Record<string, any>;
    fromNode?: fabric.SerializedObjectProps;
    fromPort?: fabric.SerializedObjectProps;
    toNode?: fabric.SerializedObjectProps;
    toPort?: fabric.SerializedObjectProps;
    fromPortIndex?: number;
}


export interface LinkObject extends fabric.Object {
    type: 'link';
    superType: 'link';
    fromNode?: NodeObject;
    toNode?: NodeObject;
    fromPort?: PortObject;
    toPort?: PortObject;
    fromPortIndex?: number;
    setPort?: (fromNode: NodeObject, fromPort: PortObject, toNode: NodeObject, toPort: PortObject) => void;
    setPortEnabled?: (node: NodeObject, port: PortObject, enabled: boolean) => void;
    x1?: number;
    x2?: number;
    y1?: number;
    y2?: number;
}

export class Link extends fabric.Line implements LinkObject {
	// @ts-ignore
    public type = 'link' as const;
    public superType = 'link' as const;
    public fromNode?: NodeObject;
    public toNode?: NodeObject;
    public fromPort?: PortObject;
    public toPort?: PortObject;
    public fromPortIndex?: number;

    constructor(
        fromNode: Partial<NodeObject>,
        fromPort: Partial<PortObject>,
        toNode: Partial<NodeObject>,
        toPort: Partial<PortObject>,
        options: Partial<LinkObject> = {}
    ) {
        const coords = [
					// @ts-ignore
            fromPort.left || 0,
						// @ts-ignore
            fromPort.top || 0,
						// @ts-ignore
            toPort.left || 0,
						// @ts-ignore
            toPort.top || 0
        ];
				// @ts-ignore
        super(coords, {
            strokeWidth: 4,
						// @ts-ignore
            id: options.id || uuid(),
            originX: 'center',
            originY: 'center',
            lockScalingX: true,
            lockScalingY: true,
            lockRotation: true,
            hasRotatingPoint: false,
            hasControls: false,
            hasBorders: false,
            perPixelTargetFind: true,
            lockMovementX: true,
            lockMovementY: true,
            selectable: false,
            ...options
        });

        this.fromNode = fromNode as NodeObject;
        this.fromPort = fromPort as PortObject;
        this.toNode = toNode as NodeObject;
        this.toPort = toPort as PortObject;
    }

    setPort(fromNode: NodeObject, fromPort: PortObject, _toNode: NodeObject, toPort: PortObject) {
			// @ts-ignore
        if (fromNode.type === 'BroadcastNode') {
            fromPort = fromNode.fromPort?.[0] || fromPort;
        }

        if (fromPort.links) fromPort.links.push(this);
        if (toPort.links) toPort.links.push(this);
        this.setPortEnabled(fromNode, fromPort, false);
    }

    setPortEnabled(node: NodeObject, port: PortObject, enabled: boolean) {
        if (node.descriptor?.outPortType !== OUT_PORT_TYPE.BROADCAST) {
						// @ts-ignore
            port.set({ enabled });
        } else {
					// @ts-ignore
            if (node.toPort?.id === port.id) return;

            port.links?.forEach((link, index) => {
                if (link instanceof Link) {
                    link.set({
                        fromPort: port,
                        fromPortIndex: index
                    });
                }
            });
						// @ts-ignore
            node.set({
                configuration: {
                    outputCount: port.links?.length || 0
                }
            });
        }
    }
		
    // @ts-ignore
		toObject<T extends Omit<fabric.LineProps & fabric.TClassProperties<this>, keyof SerializedLinkProps>, 
						K extends keyof T = never>(propertiesToInclude?: K[]): Pick<T, K> & SerializedLinkProps {
				// @ts-ignore
				const lineObject = super.toObject(propertiesToInclude);
				// @ts-ignore
				return {
						...lineObject,
						// @ts-ignore
						id: this.id,
						// @ts-ignore
						name: this.name,
						superType: this.superType,
						// @ts-ignore
						configuration: this.configuration,
						// @ts-ignore
						fromNode: this.fromNode?.toObject(),
						// @ts-ignore
						fromPort: this.fromPort?.toObject(),
						// @ts-ignore
						toNode: this.toNode?.toObject(),
						// @ts-ignore
						toPort: this.toPort?.toObject(),
						fromPortIndex: this.fromPortIndex,
				};
		}
    _render(ctx: CanvasRenderingContext2D) {
        super._render(ctx);
        
        const x1 = this.x1 ?? 0;
        const y1 = this.y1 ?? 0;
        const x2 = this.x2 ?? 0;
        const y2 = this.y2 ?? 0;
        const stroke = this.stroke ?? 'black';

        ctx.save();
        const xDiff = x2 - x1;
        const yDiff = y2 - y1;
        const angle = Math.atan2(yDiff, xDiff);
        
        ctx.translate((x2 - x1) / 2, (y2 - y1) / 2);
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

    static fromObject(options: LinkObject, callback: (obj: Link) => void) {
        const { fromNode, fromPort, toNode, toPort } = options;
        return callback(new Link(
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
        Link: typeof Link;
    }
}

export const registerLink = () => {
    fabric.classRegistry.setClass(Link, 'Link');
};

export default Link;
