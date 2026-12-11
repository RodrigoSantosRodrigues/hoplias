// @ts-ignore
import React, { Component } from 'react';
import { fabric } from 'fabric';
import { v4 as uuid } from 'uuid';
import ResizeObserver from 'resize-observer-polyfill';
import union from 'lodash/union';

import { Handler } from './handlers';
import { HandlerOptions } from './handlers/Handler';
import { FabricCanvas } from './utils';
import { isDarkTheme } from '../../../helpers/Utils';


const defaultCanvasOption = {
	preserveObjectStacking: true,
	width: 300,
	height: 300,
	selection: true,
	defaultCursor: 'default',
	backgroundColor: isDarkTheme() === true ? '#31302f' : '#f3f3f3',
};

const defaultKeyboardEvent = {
};

const defaultPropertiesToInclude = ['id', 'name', 'locke', 'editable'];

export type CanvasProps = HandlerOptions & {
	responsive?: boolean;
	style?: React.CSSProperties;
	// TODO...
	// Ref
	ref?: React.RefAttributes<Handler>;
};

class Canvas extends Component<CanvasProps> {
	public handler: Handler;
	public canvas: FabricCanvas;
	public container = React.createRef<HTMLDivElement>();
    private resizeObserver: ResizeObserver;

    constructor(props) {
        super(props);
      }
    
	static defaultProps: CanvasProps = {
		id: uuid(),
		editable: true,
		canvasOption: {
			selection: true,
		},
		defaultOption: {},
		activeSelection: {
			hasControls: true,
		},
		tooltip: null,
		zoomEnabled: true,
		minZoom: 30,
		maxZoom: 300,
		propertiesToInclude: defaultPropertiesToInclude,
		workareaOption: { backgroundColor: isDarkTheme() === true ? '#31302f' : '#fff' },
		gridOption: {
			enabled: false,
			grid: 10,
			snapToGrid: false,
		},
		guidelineOption: {
			enabled: false,
		},
		keyEvent: {},
		responsive: true,
        onChangeObjectsEditCentromereData: () => {},
        centromereActive: false,
	};

	state = {
        //id: uuid(),
        id: this.props.imageNow.id,
    };
    
	componentDidMount() {
		const {
            imageNow,
            objectsEditCentromere,
            onChangeObjectsEditCentromereData,
			editable,
			canvasOption,
			width,
			height,
			keyEvent,
			guidelineOption,
			defaultOption,
			responsive,
			propertiesToInclude,
			...other
		} = this.props;
		const { id } = this.state;
		if (responsive) {
			this.createObserver();
		}
		const mergedPropertiesToInclude = union(propertiesToInclude, defaultPropertiesToInclude);
		const mergedCanvasOption = Object.assign({}, defaultCanvasOption, canvasOption, {
			width,
			height,
			selection: editable,
        });

        this.canvas = new fabric.Canvas(`canvas_${imageNow.id}`, mergedCanvasOption);
		// @ts-ignore
		this.canvas.setBackgroundColor(mergedCanvasOption.backgroundColor, this.canvas.renderAll.bind(this.canvas));
		
		const lastValidAngles = {};

		const chromosomeLeft = ((defaultCanvasOption.width - 150) - imageNow.dimension.x) / 2;
		const chromosomeTop = ((defaultCanvasOption.height - 150) - imageNow.dimension.y) / 2;

		if (imageNow.dimension && imageNow.dimension) {
			var imgURL = imageNow.base64_gray;
			//var imgURL = imageNow.base64_rgb;
			fabric.Image.fromURL(imgURL, function (myImg) {
				myImg.set({
					originX: 'center',
            		originY: 'center',
					left: chromosomeLeft + imageNow.dimension.x / 2,
            		top: chromosomeTop + imageNow.dimension.y / 2,
					padding: 0,
					cornersize: 2,
					lockRotation: false,
					lockMovementX: true,
					lockMovementY: true,
					lockScalingX: true,
					lockScalingY: true,
					width: imageNow.dimension.x,
					height: imageNow.dimension.y,
					selectable: true,
					hasControls: true,
					angle: imageNow?.rotation?.angle  ? imageNow.rotation.angle : 0,
				});
				
				lastValidAngles[imageNow.id] = imageNow?.rotation?.angle ?? 0;
				this.canvas.add(myImg);
				this.canvas.sendToBack(myImg);

				this.canvas.setBackgroundImage(myImg, this.canvas.renderAll.bind(this.canvas));
			}.bind(this));
		
			const crossSize = 4;
			const posX = chromosomeLeft + imageNow.centromere.x - crossSize / 2;
			const posY = chromosomeTop + imageNow.centromere.y - crossSize / 2;

			const cross = new fabric.Group([
				new fabric.Line([-crossSize, 0, crossSize, 0], { stroke: 'green', strokeWidth: 1, selectable: false }),
				new fabric.Line([0, -crossSize, 0, crossSize], { stroke: 'green', strokeWidth: 1, selectable: false }),
			], {
				left: posX,
				top: posY,
				selectable: true,
				hasControls: false,
			});
			// @ts-ignore
			cross.name = `Centromere${imageNow.id}`;
			this.canvas.add(cross);
		}
			// @ts-ignore
			this.canvas.on('object:moved', (options) => {
				// @ts-ignore
			const movingObject = options.target;
		
			// @ts-ignore
            if (movingObject.type !== 'image') {
                var objects = objectsEditCentromere;
                for (var i = 0; i < objects.length; i++) {
                    if (objects[i].id === imageNow.id) {
						   // @ts-ignore
                        objects[i].centromere.x = Math.round(Math.abs(Math.abs(movingObject.left) - chromosomeLeft));
						   // @ts-ignore
                        objects[i].centromere.y = Math.round(Math.abs(Math.abs(movingObject.top) - chromosomeTop));
                    }
                }
                this.props.onChangeObjectsEditCentromereData(objects);
            }
        });
        
        this.canvas.on('object:moving', (options) => {
			const movingObject = options.target;
		
			// @ts-ignore
			if (movingObject.type !== 'image') {
				const imgLeft = chromosomeLeft;
				const imgTop = chromosomeTop;
				const imgWidth = imageNow.dimension.x;
				const imgHeight = imageNow.dimension.y;
		
				// @ts-ignore
				const objWidth = movingObject.width * movingObject.scaleX;
				// @ts-ignore
				const objHeight = movingObject.height * movingObject.scaleY;
		
				// @ts-ignore
				if (movingObject.left < imgLeft) {
					// @ts-ignore
					movingObject.left = imgLeft;
				}
				// @ts-ignore
				if (movingObject.top < imgTop) {
					// @ts-ignore
					movingObject.top = imgTop;
				}
				// @ts-ignore
				if (movingObject.left + objWidth > imgLeft + imgWidth) {
					// @ts-ignore
					movingObject.left = imgLeft + imgWidth - objWidth;
				}
				// @ts-ignore
				if (movingObject.top + objHeight > imgTop + imgHeight) {
					// @ts-ignore
					movingObject.top = imgTop + imgHeight - objHeight;
				}
	
				var objects = objectsEditCentromere;
				for (var i = 0; i < objects.length; i++) {
					if (objects[i].id === imageNow.id) {
						// @ts-ignore
						objects[i].centromere.x = Math.round(movingObject.left - imgLeft);
						// @ts-ignore
						objects[i].centromere.y = Math.round(movingObject.top - imgTop);
					}
				}

				this.props.onChangeObjectsEditCentromereData(objects);
			}
		});

		this.canvas.on('object:rotating', (options) => {
			let obj = options.target;

			// @ts-ignore
			if (obj.type !== 'image') return;

			// @ts-ignore
			if (obj.type === 'image') {
				let angle = obj?.angle;
				var objects = objectsEditCentromere;

				for (var i = 0; i < objects.length; i++) {
					if (objects[i].id !== imageNow.id) continue;

					const objectId = objects[i].id;
					
					if (lastValidAngles[objectId] === undefined) {
						lastValidAngles[objectId] = angle;
					}

					let lastAngle = lastValidAngles[objectId];
					// @ts-ignore
					let delta = angle - lastAngle;
			
					if (delta > 180) delta -= 360;
					if (delta < -180) delta += 360;

					let nextAngle = lastAngle + delta;
					if (nextAngle > 180 || nextAngle < -180) {
						// @ts-ignore
						obj.set('angle', lastAngle);
					} else {
						lastValidAngles[objectId] = nextAngle;
						objects[i].rotation = { angle: nextAngle };
					}
					
				}

				this.props.onChangeObjectsEditCentromereData(objects);
			}
		});

        this.canvas.setZoom(2);
	
		this.canvas.renderAll();
		
		this.canvas.on('mouse:wheel', (opt) => {
			opt.e.preventDefault();
			opt.e.stopPropagation();
			// @ts-ignore
			const delta = opt.e.deltaY;
			let zoom = this.canvas.getZoom();
		
			const zoomFactor = 1.8;

			if (delta > 0) {
				zoom /= zoomFactor;
			} else {
				zoom *= zoomFactor;
			}
	
			zoom = Math.max(0.5, Math.min(zoom, 10));
	
			const center = new fabric.Point(
				this.canvas.getWidth() / 2,
				this.canvas.getHeight() / 2
			);
		
			this.canvas.zoomToPoint(center, zoom);
		});
		
		this.handler = new Handler({
			id,
			canvas: this.canvas,
			// @ts-ignore
			container: this.container.current,
			keyEvent: Object.assign({}, defaultKeyboardEvent, keyEvent),
			canvasOption: mergedCanvasOption,
			guidelineOption,
			editable,
			defaultOption,
			propertiesToInclude: mergedPropertiesToInclude,
			...other,
		});

		this.handler.gridHandler.init();
		if (editable) {
			this.handler.transactionHandler.init();
			this.handler.interactionHandler.selection();
			// @ts-ignore
			if (guidelineOption.enabled) {
				this.handler.guidelineHandler.init();
			}
		}
		
		if (this.handler?.eventHandler) {
			this.handler.eventHandler.attachEventListener();
    }
		if (this.container.current && this.handler?.eventHandler?.resize) {
			const { width: nextWidth = 0, height: nextHeight = 0 } = this.container.current.getBoundingClientRect();
			if (nextWidth && nextHeight) {
				this.handler.eventHandler.resize(Math.floor(nextWidth), Math.floor(nextHeight));
			}
		}
	}
	
	componentDidUpdate(prevProps: CanvasProps) {
		if (JSON.stringify(this.props.canvasOption) !== JSON.stringify(prevProps.canvasOption)) {
			this.handler.canvasOption = this.props.canvasOption;
			// @ts-ignore
			this.handler.canvas.setBackgroundColor(
				// @ts-ignore
				this.props.canvasOption.backgroundColor,
				this.canvas.renderAll.bind(this.handler.canvas),
			);
			const {
				// @ts-ignore
				canvasOption: { width: currentWidth, height: currentHeight },
			} = this.props;
			const {
				// @ts-ignore
				canvasOption: { width: prevWidth, height: prevHeight },
			} = prevProps;
			if (!this.props.responsive && (currentWidth !== prevWidth || currentHeight !== prevHeight)) {
				this.handler.eventHandler.resize(currentWidth, currentHeight);
			}
			// @ts-ignore
			if (typeof this.props.canvasOption.selection === 'undefined') {
				this.canvas.selection = true;
			} else {
				// @ts-ignore
				this.canvas.selection = this.props.canvasOption.selection;
			}
		}
		if (
			!this.props.responsive &&
			(this.props.width !== prevProps.width || this.props.height !== prevProps.height)
		) {
			// @ts-ignore
			this.handler.eventHandler.resize(this.props.width, this.props.height);
		}
		if (JSON.stringify(this.props.keyEvent) !== JSON.stringify(prevProps.keyEvent)) {
			this.handler.keyEvent = Object.assign({}, defaultKeyboardEvent, this.props.keyEvent);
		}
		if (JSON.stringify(this.props.fabricObjects) !== JSON.stringify(prevProps.fabricObjects)) {
			this.handler.fabricObjects = Object.assign({}, this.handler.fabricObjects, this.props.fabricObjects);
		}
		if (JSON.stringify(this.props.workareaOption) !== JSON.stringify(prevProps.workareaOption)) {
			this.handler.workarea.set({
				...this.props.workareaOption,
			});
		}
		if (JSON.stringify(this.props.guidelineOption) !== JSON.stringify(prevProps.guidelineOption)) {
			// @ts-ignore
			if (this.props.guidelineOption.enabled) {
				this.canvas.on({
					// @ts-ignore
					'before:render': this.handler.eventHandler.beforeRender,
					// @ts-ignore
					'after:render': this.handler.eventHandler.afterRender,
				});
			} else {
				// @ts-ignore
				this.canvas.off({
					'before:render': this.handler.eventHandler.beforeRender,
					'after:render': this.handler.eventHandler.afterRender,
				});
			}
		}
	}

	componentWillUnmount() {
		this.handler.eventHandler.detachEventListener();
		this.cancelObserver();
		this.handler.clear(true);
		if (this.handler.tooltipHandler.tooltipEl) {
			document.body.removeChild(this.handler.tooltipHandler.tooltipEl);
		}
		if (this.handler.contextmenuHandler.contextmenuEl) {
			document.body.removeChild(this.handler.contextmenuHandler.contextmenuEl);
		}
	}

	createObserver = () => {
		this.resizeObserver = new ResizeObserver((entries: ResizeObserverEntry[]) => {
			const { width = 0, height = 0 } = (entries[0] && entries[0].contentRect) || {};
			if (this.handler?.eventHandler?.resize) {
				this.handler.eventHandler.resize(
						Math.floor(width), 
						Math.floor(height)
				);
			}
		});
		// @ts-ignore
		this.resizeObserver.observe(this.container.current);
	};

	cancelObserver = () => {
		if (this.resizeObserver) {
			this.resizeObserver.disconnect();
		}
	};

	render() {
		const { style } = this.props;
		const { id } = this.state;
		return (
			<div
				ref={this.container}
				id={id}
				//className="rde-canvas"
				//style={{ width: '100%', ...style }}
				style={{ width: '100%', height: '100%', ...style  }}
			>
				<canvas id={`canvas_${id}`} />
			</div>
		);
	}
}

export default Canvas;
