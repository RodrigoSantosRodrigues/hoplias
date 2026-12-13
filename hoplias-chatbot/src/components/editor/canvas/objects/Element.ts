import { fabric } from 'fabric';
import { toObject, FabricElement } from '../utils';

export interface Code {
    html: string;
    css: string;
    js: string;
}
// @ts-ignore
export interface ElementObject extends FabricElement {
    setSource: (source: Code) => void;
    setCode: (code: Code) => void;
    code: Code;
    element?: HTMLDivElement;
    styleEl?: HTMLStyleElement;
    scriptEl?: HTMLScriptElement;
    container: string;
    editable: boolean;
}

const initialCode: Code = {
    html: '',
    css: '',
    js: '',
};

export class Element extends fabric.Rect {
    // @ts-ignore
    public type = 'element';
    public superType = 'element';
    public hasRotatingPoint = false;
    
    public code: Code;
    public container: string;
    public editable: boolean;
    public element?: HTMLDivElement;
    public styleEl?: HTMLStyleElement;
    public scriptEl?: HTMLScriptElement;

    constructor(code: Code = initialCode, options: any) {
        super({
            ...options,
            fill: 'rgba(255, 255, 255, 0)',
            stroke: 'rgba(255, 255, 255, 0)',
        });
        this.code = code;
        this.container = options.container || '';
        this.editable = options.editable || false;
    }

    setSource(source: Code) {
        this.setCode(source);
    }

    setCode(code: Code = initialCode) {
        this.code = code;
        if (this.styleEl) this.styleEl.innerHTML = code.css;
        if (this.scriptEl) this.scriptEl.innerHTML = code.js;
        if (this.element) this.element.innerHTML = code.html;
    }
    // @ts-ignore
    toObject(propertiesToInclude: string[]) {
        return toObject(this, propertiesToInclude, {
            code: this.code,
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
            this.element = fabric.util.makeElement('div', {
                id: `${id}_container`,
                style: `transform: rotate(${angle}deg) scale(${scaleX * zoom}, ${scaleY * zoom});
                        width: ${width}px;
                        height: ${height}px;
                        left: ${left + padLeft}px;
                        top: ${top + padTop}px;
                        position: absolute;
                        user-select: ${this.editable ? 'none' : 'auto'};
                        pointer-events: ${this.editable ? 'none' : 'auto'};`,
            }) as HTMLDivElement;

            this.styleEl = document.createElement('style');
            this.styleEl.id = `${id}_style`;
            this.styleEl.type = 'text/css';
            this.styleEl.innerHTML = this.code.css;
            document.head.appendChild(this.styleEl);

            this.scriptEl = document.createElement('script');
            this.scriptEl.id = `${id}_script`;
            this.scriptEl.type = 'text/javascript';
            this.scriptEl.innerHTML = this.code.js;
            document.head.appendChild(this.scriptEl);

            if (this.container) {
                const containerEl = document.getElementById(this.container);
                if (containerEl) {
                    containerEl.appendChild(this.element);
                    this.element.innerHTML = this.code.html;
                }
            }
        }
    }

    static fromObject(options: ElementObject, callback: (obj: Element) => void) {
        return callback(new Element(options.code, options));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        Element: typeof Element;
    }
}

export const registerElement = () => {
    fabric.classRegistry.setClass(Element, 'Element');
    fabric.classRegistry.setSVGClass(Element, 'Element');
};
