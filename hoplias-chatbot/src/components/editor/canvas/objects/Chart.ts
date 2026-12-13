import { fabric } from 'fabric';
import * as echarts from 'echarts';
import { toObject, FabricElement } from '../utils';

// @ts-ignore
export interface ChartObject extends FabricElement {
    // @ts-ignore
    setSource: (source: echarts.EChartOption | string) => void;
    // @ts-ignore
    setChartOption: (chartOption: echarts.EChartOption) => void;
    setChartOptionStr: (chartOptionStr: string) => void;
    // @ts-ignore
    chartOption: echarts.EChartOption;
    instance: echarts.ECharts;
    element: HTMLDivElement;
    container: string;
    editable: boolean;
}

export class Chart extends fabric.Rect {
    // @ts-ignore
    public type = 'chart';
    public superType = 'element';
    public hasRotatingPoint = false;
    public instance?: echarts.ECharts;
    public element?: HTMLDivElement;
    // @ts-ignore
    public chartOption: echarts.EChartOption;
    public container: string;
    public editable: boolean;
    // @ts-ignore
    constructor(chartOption: echarts.EChartOption, options: any) {
        super({
            ...options,
            fill: 'rgba(255, 255, 255, 0)',
            stroke: 'rgba(255, 255, 255, 0)',
        });
        this.chartOption = chartOption;
        this.container = options.container || '';
        this.editable = options.editable || false;
    }
    // @ts-ignore
    setSource(source: echarts.EChartOption | string) {
        if (typeof source === 'string') {
            this.setChartOptionStr(source);
        } else {
            this.setChartOption(source);
        }
    }

    setChartOptionStr(chartOptionStr: string) {
        try {
            const chartOption = JSON.parse(chartOptionStr);
            this.setChartOption(chartOption);
        } catch (error) {
            console.error('Error parsing chart options:', error);
        }
    }
    // @ts-ignore
    setChartOption(chartOption: echarts.EChartOption) {
        this.set({ chartOption });
        this.distroyChart();
        this.createChart(chartOption);
    }
    // @ts-ignore
    createChart(chartOption: echarts.EChartOption) {
        if (!this.element) return;
        
        this.instance = echarts.init(this.element);
        const options = chartOption || {
            xAxis: {},
            yAxis: {},
            series: [{
                type: 'line',
                data: [
                    [0, 1],
                    [1, 2],
                    [2, 3],
                    [3, 4],
                ],
            }],
        };
        this.instance.setOption(options);
    }

    distroyChart() {
        if (this.instance) {
            this.instance.dispose();
            this.instance = undefined;
        }
    }
    // @ts-ignore
    toObject(propertiesToInclude: string[]) {
        return toObject(this, propertiesToInclude, {
            chartOption: this.chartOption,
            container: this.container,
            editable: this.editable,
        });
    }

    _render(ctx: CanvasRenderingContext2D) {
        super._render(ctx);
        
        if (!this.instance && this.canvas) {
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

            this.createChart(this.chartOption);
            
            if (this.container) {
                const containerEl = document.getElementById(this.container);
                containerEl?.appendChild(this.element);
            }
        }
    }

    static fromObject(options: ChartObject, callback: (obj: Chart) => void) {
        return callback(new Chart(options.chartOption, options));
    }
}

declare module 'fabric' {
    interface IAllFabricObjects {
        Chart: typeof Chart;
    }
}

export const registerChart = () => {
    fabric.classRegistry.setClass(Chart, 'Chart');
    fabric.classRegistry.setSVGClass(Chart, 'Chart');
};