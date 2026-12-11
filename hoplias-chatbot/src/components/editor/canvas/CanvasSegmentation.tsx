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
	selection: false,
	defaultCursor: 'grab',
	backgroundColor: isDarkTheme() === true ? '#2d2c2b' : '#f3f3f3',
	hoverCursor: 'grab', // Cursor quando passa sobre objetos
    moveCursor: 'grabbing', // Cursor durante o movimento
	interactionMode: 'grab'
};

const defaultKeyboardEvent = {
	interactionMode: 'grab'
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
		editable: false,
		canvasOption: {
			selection: false,
		},
		defaultOption: {},
		activeSelection: {
			hasControls: true,
		},
		tooltip: null,
		zoomEnabled: true,
		minZoom: 20,
		maxZoom: 300,
		propertiesToInclude: defaultPropertiesToInclude,
		workareaOption: { backgroundColor: isDarkTheme() === true ? '#313131' : '#fff' },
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
	};

	state = {
        //id: uuid(),
        id: this.props.id,
		interactionMode: 'selection'
    };
    
	componentDidMount() {
		const {
            imageNow,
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

        this.canvas = new fabric.Canvas(`canvas_${this.props.id}`, mergedCanvasOption);
				// @ts-ignore
		this.canvas.setBackgroundColor(mergedCanvasOption.backgroundColor, this.canvas.renderAll.bind(this.canvas));

		this.canvas.hoverCursor = 'grab';
        this.canvas.moveCursor = 'grabbing';
        this.canvas.defaultCursor = 'grab';

        this.canvas.setZoom(2);
	
		this.canvas.renderAll();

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
	
		this.handler.workarea.set({
			selectable: true,
			evented: true,
			hasControls: false,
			hasBorders: false,
			lockMovementX: false,
			lockMovementY: false,
			hoverCursor: 'grab',
			moveCursor: 'grabbing',
			originX: 'left',
			originY: 'top',
			lockScalingX: true,
			lockScalingY: true,
			lockRotation: true,
			lockSkewingX: true,
			lockSkewingY: true
		});

		this.handler.importJSON(JSON.stringify(imageNow));

		this.handler.gridHandler.init();

		if (editable) {
			this.handler.transactionHandler.init();
			this.handler.interactionHandler.selection();
			// @ts-ignore
			if (guidelineOption.enabled) {
				this.handler.guidelineHandler.init();
			}
		} else {
			this.handler.interactionHandler.grab();
		}
		this.handler.eventHandler.attachEventListener();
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
