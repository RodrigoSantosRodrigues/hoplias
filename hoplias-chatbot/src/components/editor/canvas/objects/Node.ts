import { fabric } from 'fabric';
import { v4 as uuid } from 'uuid';
import i18next from 'i18next';
import { FabricObject } from '../utils';
import { LinkObject } from './Link';
import Port, { PortObject } from './Port';

export const NODE_COLORS = {
    TRIGGER: {
        fill: '#48C9B0',
        border: '#1ABC9C',
    },
    LOGIC: {
        fill: '#AF7AC5',
        border: '#9B59B6',
    },
    DATA: {
        fill: '#5DADE2',
        border: '#3498DB',
    },
    ACTION: {
        fill: '#F5B041',
        border: 'rgb(243, 156, 18)',
    },
};

interface SerializedNodeProps extends fabric.SerializedGroupProps {
    id: string;
    name?: string;
    icon?: string;
    description?: string;
    superType: string;
    configuration?: Record<string, any>;
    nodeClazz?: string;
    descriptor?: Record<string, any>;
    borderColor?: string;
    borderScaleFactor?: number;
    dblclick?: boolean;
    deletable?: boolean;
    cloneable?: boolean;
    fromPort?: fabric.SerializedObjectProps[];
    toPort?: fabric.SerializedObjectProps;
}


export const OUT_PORT_TYPE = {
    SINGLE: 'SINGLE',
    STATIC: 'STATIC',
    DYNAMIC: 'DYNAMIC',
    BROADCAST: 'BROADCAST',
    NONE: 'NONE',
};

export const DESCRIPTIONS = {
    script: i18next.t('common.name'),
    template: i18next.t('common.name'),
    json: i18next.t('common.name'),
    cron: i18next.t('common.name'),
};

export const getEllipsis = (text: string, length: number) => {
    if (!length) {
        return /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(text)
            ? text.length > 8
                ? text.substring(0, 8).concat('...')
                : text
            : text.length > 15
            ? text.substring(0, 15).concat('...')
            : text;
    }
    return /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(text)
        ? text.length > length / 2
            ? text.substring(0, length / 2).concat('...')
            : text
        : text.length > length
        ? text.substring(0, length).concat('...')
        : text;
};

export type NodeType = 'TRIGGER' | 'LOGIC' | 'DATA' | 'ACTION';

export interface NodeObject extends FabricObject<fabric.Group> {
    errorFlag?: fabric.IText;
    label?: fabric.Text;
    toPort?: PortObject;
    errors?: any;
    fromPort?: PortObject[];
    descriptor?: Record<string, any>;
    nodeClazz?: string;
    configuration?: Record<string, any>;
    defaultPortOption?: () => Partial<PortObject>;
    toPortOption?: () => Partial<PortObject>;
    fromPortOption?: () => Partial<PortObject>;
    createToPort?: (left: number, top: number) => PortObject;
    createFromPort?: (left: number, top: number) => PortObject[];
    singlePort?: (portOption: Partial<PortObject>) => PortObject[];
    staticPort?: (portOption: Partial<PortObject>) => PortObject[];
    dynamicPort?: (portOption: Partial<PortObject>) => PortObject[];
    broadcastPort?: (portOption: Partial<PortObject>) => PortObject[];
    setErrors?: (errors: any) => void;
    duplicate?: () => NodeObject;
}

export class Node extends fabric.Group implements NodeObject {
	// @ts-ignore
    public type = 'node';
    public superType = 'node';
    public errorFlag: fabric.IText;
    public label: fabric.Text;
    public toPort?: PortObject;
    public fromPort?: PortObject[];
    public descriptor?: Record<string, any>;
    public nodeClazz?: string;
    public configuration?: Record<string, any>;
    public errors?: any;

    constructor(options: any) {
        options = options || {};
        const icon = new fabric.IText(options.icon || '\uE174', {
            fontFamily: 'Font Awesome 5 Free',
            fontWeight: 900,
            fontSize: 20,
            fill: 'rgba(255, 255, 255, 0.8)',
        });

        let name = 'Default Node';
        if (options.name) {
            name = getEllipsis(options.name, 18);
        }

        const label = new fabric.Text(name || 'Default Node', {
            fontSize: 16,
            fontFamily: 'polestar',
            fontWeight: 500,
            fill: 'rgba(255, 255, 255, 0.8)',
        });

        const rect = new fabric.Rect({
            rx: 10,
            ry: 10,
            width: 200,
            height: 40,
            fill: options.fill || 'rgba(0, 0, 0, 0.3)',
            stroke: options.stroke || 'rgba(0, 0, 0, 0)',
            strokeWidth: 2,
        });

        const errorFlag = new fabric.IText('\uf071', {
            fontFamily: 'Font Awesome 5 Free',
            fontWeight: 900,
            fontSize: 14,
            fill: 'rgba(255, 0, 0, 0.8)',
            visible: options.errors,
        });

        const nodeObjects = [rect, icon, label, errorFlag];
        const nodeOptions = Object.assign({}, options, {
            id: options.id || uuid(),
            width: 200,
            height: 40,
            originX: 'left',
            originY: 'top',
            hasRotatingPoint: false,
            hasControls: false,
        });

        super(nodeObjects, nodeOptions);

        this.errorFlag = errorFlag;
        this.label = label;

        icon.set({
            top: icon.top + 10,
            left: icon.left + 10,
        });

        this.label.set({
            top: this.label.top + this.label.height / 2 + 4,
            left: this.label.left + 35,
        });

        this.errorFlag.set({
            left: rect.left,
            top: rect.top,
            visible: options.errors,
        });

        // Copy properties from options
        Object.assign(this, {
            descriptor: options.descriptor,
            nodeClazz: options.nodeClazz,
            configuration: options.configuration,
            errors: options.errors,
        });
    }

		// @ts-ignore
		toObject<T extends Omit<fabric.GroupProps & fabric.TClassProperties<this>, keyof SerializedNodeProps>, 
        K extends keyof T = never>(propertiesToInclude?: K[]): Pick<T, K> & SerializedNodeProps {
			
			// @ts-ignore
			const groupObject = super.toObject(propertiesToInclude);
			
			// @ts-ignore
			return {
					...groupObject,
					// @ts-ignore
					id: this.id,
					// @ts-ignore
					name: this.name,
					// @ts-ignore
					icon: this.icon,
					// @ts-ignore
					description: this.description,
					superType: this.superType,
					configuration: this.configuration,
					nodeClazz: this.nodeClazz,
					descriptor: this.descriptor,
					borderColor: this.borderColor,
					borderScaleFactor: this.borderScaleFactor,
					// @ts-ignore
					dblclick: this.dblclick,
					// @ts-ignore
					deletable: this.deletable,
					// @ts-ignore
					cloneable: this.cloneable,
					// @ts-ignore
					fromPort: this.fromPort?.map(port => port.toObject()),
					// @ts-ignore
					toPort: this.toPort?.toObject(),
			};
		}

    defaultPortOption(): Partial<PortObject> {
        const { type }: { type: NodeType } = this.descriptor as any;
        return {
					// @ts-ignore
            nodeId: this.id,
						// @ts-ignore
            hasBorders: false,
            hasControls: false,
            hasRotatingPoint: false,
            selectable: false,
            originX: 'center',
            originY: 'center',
            lockScalingX: true,
            lockScalingY: true,
            superType: 'port',
            originFill: 'rgba(0, 0, 0, 0.1)',
            hoverFill: 'green',
            errorFill: 'red',
            fill: 'rgba(0, 0, 0, 0.1)',
            hoverCursor: 'pointer',
            strokeWidth: 2,
            stroke: this.descriptor ? NODE_COLORS[type].border : 'rgba(0, 0, 0, 1)',
            width: 10,
            height: 10,
            links: [] as LinkObject[],
            enabled: true,
        };
    }

    toPortOption(): Partial<PortObject> {
        return {
            ...this.defaultPortOption(),
        };
    }

    fromPortOption(): Partial<PortObject> {
        return {
            ...this.defaultPortOption(),
						// @ts-ignore
            angle: 45,
        };
    }

    createToPort(left: number, top: number): PortObject | undefined {
        if (this.descriptor?.inEnabled) {
            this.toPort = new Port({
                id: 'defaultInPort',
                type: 'toPort',
                ...this.toPortOption(),
								// @ts-ignore
                left,
                top,
            });
        }
        return this.toPort;
    }

    createFromPort(left: number, top: number): PortObject[] {
        if (!this.descriptor) return [];

        if (this.descriptor.outPortType === OUT_PORT_TYPE.BROADCAST) {
					// @ts-ignore
            this.fromPort = this.broadcastPort({ ...this.fromPortOption(), left, top });
        } else if (this.descriptor.outPortType === OUT_PORT_TYPE.STATIC) {
					// @ts-ignore
            this.fromPort = this.staticPort({ ...this.fromPortOption(), left, top });
        } else if (this.descriptor.outPortType === OUT_PORT_TYPE.DYNAMIC) {
					// @ts-ignore
            this.fromPort = this.dynamicPort({ ...this.fromPortOption(), left, top });
        } else if (this.descriptor.outPortType === OUT_PORT_TYPE.NONE) {
            this.fromPort = [];
        } else {
					// @ts-ignore
            this.fromPort = this.singlePort({ ...this.fromPortOption(), left, top });
        }
        return this.fromPort || [];
    }

    singlePort(portOption: Partial<PortObject>): PortObject[] {
        const fromPort = new Port({
					// @ts-ignore
            id: 'defaultFromPort',
            type: 'fromPort',
            ...portOption,
        });
        return [fromPort];
    }

    staticPort(portOption: Partial<PortObject>): PortObject[] {
        if (!this.descriptor?.outPorts) return [];
        
        return this.descriptor.outPorts.map((outPort: any, i: number) => {
            return new Port({
                id: outPort,
                type: 'fromPort',
                ...portOption,
								// @ts-ignore
                left: i === 0 ? portOption.left! - 20 : portOption.left! + 20,
								// @ts-ignore
                top: portOption.top,
                leftDiff: i === 0 ? -20 : 20,
                fill: i === 0 ? 'rgba(0, 255, 0, 0.3)' : 'rgba(255, 0, 0, 0.3)',
                originFill: i === 0 ? 'rgba(0, 255, 0, 0.3)' : 'rgba(255, 0, 0, 0.3)',
                hoverFill: i === 0 ? 'rgba(0, 255, 0, 1)' : 'rgba(255, 0, 0, 1)',
            });
        });
    }

    dynamicPort(_portOption: Partial<PortObject>): PortObject[] {
        return [];
    }

    broadcastPort(portOption: Partial<PortObject>): PortObject[] {
        return this.singlePort(portOption);
    }

    setErrors(errors: any) {
        this.errorFlag.set({
            visible: !!errors,
        });
        this.errors = errors;
    }

    duplicate(): NodeObject {
        const options = this.toObject();
        options.id = uuid();
        options.name = `${options.name}_clone`;
        return new Node(options);
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        Node: typeof Node;
        FromPort: typeof Port;
        ToPort: typeof Port;
    }
}

export const registerNode = () => {
    fabric.classRegistry.setClass(Node, 'Node');
    fabric.classRegistry.setClass(Port, 'FromPort');
    fabric.classRegistry.setClass(Port, 'ToPort');
};

export default Node;
