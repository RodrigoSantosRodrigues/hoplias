/* eslint-disable */
import React, { Component } from 'react';
import { fabric } from 'fabric';
import { v4 as uuid } from 'uuid';
import ResizeObserver from 'resize-observer-polyfill';
import union from 'lodash/union';

import { Handler } from './handlers';
import { HandlerOptions } from './handlers/Handler';
import { FabricCanvas } from './utils';
import { editorPalette } from '../../../helpers/Utils';


const defaultCanvasOption = {
	preserveObjectStacking: true,
	width: 2048,
	height: 1536,
	selection: true,
	defaultCursor: 'default',
	backgroundColor: editorPalette().bg,
	dropOnTop: false,
};

const defaultKeyboardEvent = {
	move: true,
	all: true,
	copy: true,
	paste: true,
	esc: true,
	del: true,
	clipboard: false,
	transaction: true,
	zoom: true,
	cut: true,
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
		workareaOption: { backgroundColor: editorPalette().bg },
		gridOption: {
			enabled: false,
			grid: 10,
			snapToGrid: false,
		},
		guidelineOption: {
			enabled: true,
		},
		keyEvent: {},
		responsive: true,
		dropOnTop: false,
	};

	state = {
		id: uuid(),
	};

	componentDidMount() {
    const {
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
        backgroundColor: editorPalette().bg,
    });
    
    this.canvas = new fabric.Canvas(`canvas_${id}`, mergedCanvasOption);
    
    setTimeout(() => {
			// @ts-ignore
        if (this.canvas && typeof this.canvas.setBackgroundColor === 'function') {
					// @ts-ignore
            this.canvas.setBackgroundColor(
                mergedCanvasOption.backgroundColor, 
                this.canvas.renderAll.bind(this.canvas)
            );
        }
        
        this.canvas.renderAll();

        const palette = editorPalette();
        other.workareaOption = {
            ...(other.workareaOption || {}),
            backgroundColor: palette.bg,
        };

        this.handler = new Handler({
            id,
            canvas: this.canvas,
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
            if (guidelineOption.enabled) {
                this.handler.guidelineHandler.init();
            }
        }
        this.handler.eventHandler.attachEventListener();
        if (this.container.current && this.handler?.eventHandler?.resize) {
            const { width: nextWidth = 0, height: nextHeight = 0 } = this.container.current.getBoundingClientRect();
            if (nextWidth && nextHeight) {
                this.handler.eventHandler.resize(Math.floor(nextWidth), Math.floor(nextHeight));
            }
        }
    }, 0);
}

	componentWillUnmount() {
		this.handler?.eventHandler?.detachEventListener();
		this.cancelObserver();
		this.handler?.clear(true);
		if (this.handler?.tooltipHandler?.tooltipEl) {
			document.body.removeChild(this.handler.tooltipHandler.tooltipEl);
		}
		if (this.handler?.contextmenuHandler?.contextmenuEl) {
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
		this.resizeObserver.observe(this.container.current);
	};

	cancelObserver = () => {
		if (this.resizeObserver) {
			this.resizeObserver.disconnect();
		}
	};

	render() {
		const { style, centromereActive } = this.props;
		const { id } = this.state;
		return (
			<div
				ref={this.container}
				id={id}
				className="rde-canvas"
				style={{ width: centromereActive ? '28%' : '100%', height: '100%', zIndex: 1, ...style }}
			>
				<canvas id={`canvas_${id}`} />
			</div>
		);
	}
}

export default Canvas;
