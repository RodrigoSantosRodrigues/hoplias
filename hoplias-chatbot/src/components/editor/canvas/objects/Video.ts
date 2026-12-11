import { fabric } from 'fabric';
import 'mediaelement';
import 'mediaelement/build/mediaelementplayer.min.css';
import { toObject, FabricElement } from '../utils';

declare class MediaElementPlayer {
    constructor(id: string, options: {
        pauseOtherPlayers: boolean,
        videoWidth: string,
        videoHeight: string,
        success: (mediaeElement: any, originalNode: any, instance: any) => void,
    });
    setSrc(src: string): void;
    pause(): void;
    setPlayerSize(width: number, height: number): void;
}

// @ts-ignore
export interface VideoObject extends FabricElement {
    setSource: (source: string | File) => void;
    setFile: (file: File) => void;
    setSrc: (src: string) => void;
    file?: File;
    src?: string;
    videoElement?: HTMLVideoElement;
    player?: MediaElementPlayer;
    container: string;
    editable: boolean;
    autoplay?: boolean;
    muted?: boolean;
    loop?: boolean;
}

export class Video extends fabric.Rect {
    // @ts-ignore
    public type = 'video';
    public superType = 'element';
    public hasRotatingPoint = false;
    
    public file?: File;
    public src?: string;
    public container: string;
    public editable: boolean;
    public autoplay: boolean;
    public muted: boolean;
    public loop: boolean;
    
    public videoElement?: HTMLVideoElement;
    public element?: HTMLDivElement;
    public player?: MediaElementPlayer;

    constructor(source: string | File, options: any) {
        super({
            ...options,
            fill: 'rgba(255, 255, 255, 0)',
            stroke: 'rgba(255, 255, 255, 0)',
        });
        
        if (source instanceof File) {
            this.file = source;
        } else {
            this.src = source;
        }
        
        this.container = options.container || '';
        this.editable = options.editable || false;
        this.autoplay = options.autoplay || false;
        this.muted = options.muted || false;
        this.loop = options.loop || false;
    }

    setSource(source: string | File) {
        if (source instanceof File) {
            this.setFile(source);
        } else {
            this.setSrc(source);
        }
    }

    setFile(file: File) {
        this.file = file;
        this.src = undefined;
        
        if (this.player) {
            const reader = new FileReader();
            reader.onload = () => {
                this.player?.setSrc(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    }

    setSrc(src: string) {
        this.src = src;
        this.file = undefined;
        
        if (this.player) {
            this.player.setSrc(src);
        }
    }
    // @ts-ignore
    toObject(propertiesToInclude: string[]) {
        return toObject(this, propertiesToInclude, {
            src: this.src,
            file: this.file,
            container: this.container,
            editable: this.editable,
            autoplay: this.autoplay,
            muted: this.muted,
            loop: this.loop,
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
            this.videoElement = fabric.util.makeElement('video', {
                id,
                autoplay: this.editable ? false : this.autoplay,
                muted: this.editable ? false : this.muted,
                loop: this.editable ? false : this.loop,
                preload: 'none',
                controls: false,
            }) as HTMLVideoElement;

           // @ts-ignore
            this.element = fabric.util.wrapElement(this.videoElement, 'div', {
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

            if (this.container) {
                const containerEl = document.getElementById(this.container);
                if (containerEl) {
                    containerEl.appendChild(this.element);
                    
                    this.player = new MediaElementPlayer(id, {
                        pauseOtherPlayers: false,
                        videoWidth: '100%',
                        videoHeight: '100%',
                        success: (_mediaeElement, _originalNode, instance) => {
                            if (this.editable) {
                                instance.pause();
                            }
                        },
                    });
                    
                    this.player.setPlayerSize(width, height);
                    
                    if (this.src) {
                        this.setSrc(this.src);
                    } else if (this.file) {
                        this.setFile(this.file);
                    }
                }
            }
        }
    }

    static fromObject(options: VideoObject, callback: (obj: Video) => void) {
        return callback(new Video(options.src || options.file!, options));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        Video: typeof Video;
    }
}

export const registerVideo = () => {
    fabric.classRegistry.setClass(Video, 'Video');
    fabric.classRegistry.setSVGClass(Video, 'Video');
};

export default Video;
