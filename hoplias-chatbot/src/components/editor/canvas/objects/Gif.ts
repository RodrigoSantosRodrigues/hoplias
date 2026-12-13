import { fabric } from 'fabric';
import 'gifler';
// @ts-ignore
export class Gif extends fabric.Object {
    // @ts-ignore
    public type = 'gif';
    public superType = 'image';
    public gifCanvas: HTMLCanvasElement;
    public isStarted = false;

    // @ts-ignore
    constructor(options: fabric.IObjectOptions) {
        super(options);
        this.gifCanvas = document.createElement('canvas');
    }

    drawFrame(ctx: CanvasRenderingContext2D, frame: any) {
        this.gifCanvas.width = frame.width;
        this.gifCanvas.height = frame.height;
        ctx.drawImage(
            frame.buffer, 
            -frame.width / 2, 
            -frame.height / 2, 
            frame.width, 
            frame.height
        );
    }

    _render(ctx: CanvasRenderingContext2D) {
        super._render(ctx);
        if (!this.isStarted) {
            this.isStarted = true;
            (window as any).gifler('./images/sample/earth.gif')
                .frames(this.gifCanvas, (_c: CanvasRenderingContext2D, frame: any) => {
                    this.drawFrame(ctx, frame);
                });
        }
    }

    static fromObject(options: any, callback: (obj: Gif) => void) {
        return callback(new Gif(options));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        Gif: typeof Gif;
    }
}

export const registerCanvasItems = () => {
    fabric.classRegistry.setClass(Gif, 'Gif');
    fabric.classRegistry.setSVGClass(Gif, 'Gif');
};
