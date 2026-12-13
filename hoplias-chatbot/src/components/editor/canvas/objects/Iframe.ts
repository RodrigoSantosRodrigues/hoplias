import { fabric } from 'fabric';
import { toObject, FabricElement } from '../utils';

// @ts-ignore
export interface IframeObject extends FabricElement {
    setSource: (source: string) => void;
    setSrc: (src: string) => void;
    src: string;
    iframeElement?: HTMLIFrameElement;
    element?: HTMLDivElement;
    container: string;
    editable: boolean;
}

export class Iframe extends fabric.Rect {
    // @ts-ignore
    public type = 'iframe';
    public superType = 'element';
    public hasRotatingPoint = false;
    
    public src: string;
    public container: string;
    public editable: boolean;
    public iframeElement?: HTMLIFrameElement;
    public element?: HTMLDivElement;

    constructor(src: string = '', options: any) {
        super({
            ...options,
            fill: 'rgba(255, 255, 255, 0)',
            stroke: 'rgba(255, 255, 255, 0)',
        });
        this.src = src;
        this.container = options.container || '';
        this.editable = options.editable || false;
    }

    setSource(source: string) {
        this.setSrc(source);
    }

    setSrc(src: string) {
        this.src = src;
        if (this.iframeElement) {
            this.iframeElement.src = src;
        }
    }
    // @ts-ignore
    toObject(propertiesToInclude: string[]) {
        return toObject(this, propertiesToInclude, {
            src: this.src,
            container: this.container,
            editable: this.editable,
        });
    }

    _render(ctx: CanvasRenderingContext2D) {
        super._render(ctx);
        
        if (!this.element && this.canvas) {
            // @ts-ignore
            const { id, scaleX, scaleY, width, height, angle } = this;
            const zoom = this.canvas.getZoom();
            // @ts-ignore
            const left = this.calcCoords().tl.x;
            // @ts-ignore
            const top = this.calcCoords().tl.y;
            const padLeft = ((width * scaleX * zoom) - width) / 2;
            const padTop = ((height * scaleY * zoom) - height) / 2;

            // @ts-ignore
            this.iframeElement = fabric.util.makeElement('iframe', {
                id,
                src: this.src,
                width: '100%',
                height: '100%',
                frameborder: '0',
                allowfullscreen: 'true',
            }) as HTMLIFrameElement;

            // @ts-ignore
            this.element = fabric.util.wrapElement(this.iframeElement, 'div', {
                id: `${id}_container`,
                style: `transform: rotate(${angle}deg) scale(${scaleX * zoom}, ${scaleY * zoom});
                        width: ${width}px;
                        height: ${height}px;
                        left: ${left + padLeft}px;
                        top: ${top + padTop}px;
                        position: absolute;
                        user-select: ${this.editable ? 'none' : 'auto'};
                        pointer-events: ${this.editable ? 'none' : 'auto'};
                        overflow: hidden;`,
            }) as HTMLDivElement;

            // Add to container
            if (this.container) {
                const containerEl = document.getElementById(this.container);
                containerEl?.appendChild(this.element);
            }
        }
    }

    static fromObject(options: IframeObject, callback: (obj: Iframe) => void) {
        return callback(new Iframe(options.src, options));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        Iframe: typeof Iframe;
    }
}

export const registerIframe = () => {
    fabric.classRegistry.setClass(Iframe, 'Iframe');
    fabric.classRegistry.setSVGClass(Iframe, 'Iframe');
};
