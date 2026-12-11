import Handler from './Handler';
import { NodeObject } from '../objects/Node';
import { PortObject } from '../objects/Port';

class PortHandler {
    handler?: Handler;

    constructor(handler: Handler) {
        this.handler = handler;
    }

    /**
     * Create port
     * @param {NodeObject} target
     */
    create = (target: NodeObject) => {
        if (!target.createToPort) {
            return;
        }
        // @ts-ignore
        const toPort = target.createToPort(target.left + (target.width / 2), target.top);
        if (toPort) {
            // @ts-ignore
            toPort.on('mouseover', () => {
                if (this.handler.interactionMode === 'link' && this.handler.activeLine && this.handler.activeLine.class === 'line') {
                    if (toPort.links.some(link => link.fromNode ===  this.handler.activeLine.fromNode)) {
                        // @ts-ignore
                        toPort.set({
                            // @ts-ignore
                            fill: toPort.errorFill,
                        });
                        this.handler.canvas.renderAll();
                        return;
                    }
                    // @ts-ignore
                    toPort.set({
                        // @ts-ignore
                        fill: toPort.hoverFill,
                    });
                    this.handler.canvas.renderAll();
                }
            });
            // @ts-ignore
            toPort.on('mouseout', () => {
                // @ts-ignore
                toPort.set({
                    // @ts-ignore
                    fill: toPort.originFill,
                });
                this.handler.canvas.renderAll();
            });
            // @ts-ignore
            this.handler.canvas.add(toPort);
            // @ts-ignore
            toPort.setCoords();
            // @ts-ignore
            this.handler.canvas.bringToFront(toPort);
        }
        // @ts-ignore
        const fromPort = target.createFromPort(target.left + (target.width / 2), target.top + target.height);
        if (fromPort && fromPort.length) {
            fromPort.forEach(port => {
                if (port) {
                    // @ts-ignore
                    port.on('mouseover', () => {
                        if (port.enabled) {
                            if (this.handler.activeLine) {
                                // @ts-ignore
                                port.set({
                                    // @ts-ignore
                                    fill: port.errorFill,
                                });
                                this.handler.canvas.renderAll();
                                return;
                            }
                            // @ts-ignore
                            port.set({
                                // @ts-ignore
                                fill: port.hoverFill,
                            });
                            this.handler.canvas.renderAll();
                            return;
                        }
                        // @ts-ignore
                        port.set({
                            // @ts-ignore
                            fill: port.errorFill,
                        });
                        this.handler.canvas.renderAll();
                    });
                    // @ts-ignore
                    port.on('mouseout', () => {
                        // @ts-ignore
                        port.set({
                            // @ts-ignore
                            fill: port.originFill,
                        });
                        this.handler.canvas.renderAll();
                    });
                    // @ts-ignore
                    this.handler.canvas.add(port);
                    // @ts-ignore
                    port.setCoords();
                    // @ts-ignore
                    this.handler.canvas.bringToFront(port);
                }
            });
        }
    }

    /**
     * Set coords port
     * @param {NodeObject} target
     */
    setCoords = (target: NodeObject) => {
        if (target.toPort) {
            const toCoords = {
                // @ts-ignore
                left: target.left + (target.width / 2),
                // @ts-ignore
                top: target.top,
            };
            // @ts-ignore
            target.toPort.set({
                ...toCoords,
            });
            // @ts-ignore
            target.toPort.setCoords();
            if (target.toPort.links.length) {
                target.toPort.links.forEach(link => {
                    // @ts-ignore
                    const fromPort = link.fromNode.fromPort.filter(port => port.id === link.fromPort.id)[0];
                    // @ts-ignore
                    this.handler.linkHandler.setCoords(fromPort.left, fromPort.top, toCoords.left, toCoords.top, link);
                });
            }
        }
        if (target.fromPort) {
            const fromCoords = {
                // @ts-ignore
                left: target.left + (target.width / 2),
                // @ts-ignore
                top: target.top + target.height,
            };
            target.fromPort.forEach(port => {
                // @ts-ignore
                const left = port.leftDiff ? fromCoords.left + port.leftDiff : fromCoords.left;
                // @ts-ignore
                const top = port.topDiff ? fromCoords.top + port.topDiff : fromCoords.top;
                // @ts-ignore
                port.set({
                    left,
                    top,
                });
                // @ts-ignore
                port.setCoords();
                if (port.links.length) {
                    port.links.forEach((link: any) => {
                        this.handler.linkHandler.setCoords(left, top, link.toNode.toPort.left, link.toNode.toPort.top, link);
                    });
                }
            });
        }
    }

    /**
     * Recreate port
     * @param {NodeObject} target
     */
    recreate = (target: NodeObject) => {
        const { fromPort, toPort } = target;
        // @ts-ignore
        const ports = target.ports as PortObject[];
        if (ports) {
            ports.forEach(port => {
                // @ts-ignore
                target.removeWithUpdate(port);
                // @ts-ignore
                this.handler.canvas.remove(port.fromPort);
            });
        }
        // @ts-ignore
        this.handler.canvas.remove(target.toPort);
        if (target.toPort) {
            target.toPort.links.forEach(link => {
                this.handler.linkHandler.remove(link, 'from');
            });
        }
        if (target.fromPort) {
            target.fromPort.forEach((port: any) => {
                if (port.links.length) {
                    port.links.forEach((link: any) => {
                        this.handler.linkHandler.remove(link, 'to');
                    });
                }
            });
        }
        this.create(target);
        toPort.links.forEach((link: any) => {
            link.fromNode = link.fromNode.id;
            link.fromPort = link.fromPort.id;
            link.toNode = target.toPort.nodeId;
            // @ts-ignore
            link.toPort = target.toPort.id;
            this.handler.linkHandler.create(link);
        });
        // @ts-ignore
        fromPort.filter(op => target.fromPort.some(np => np.id === op.id)).forEach(port => {
            port.links.forEach((link: any) => {
                // @ts-ignore
                if (link.fromPort.id === port.id) {
                    link.fromNode = port.nodeId;
                    // @ts-ignore
                    link.fromPort = port.id;
                    link.toNode = link.toNode.id;
                    link.toPort = link.toPort.id;
                    this.handler.linkHandler.create(link);
                    this.setCoords(target);
                }
            });
        });
    }
}

export default PortHandler;
