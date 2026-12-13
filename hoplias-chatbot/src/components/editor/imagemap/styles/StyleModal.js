import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Modal, Form, Input } from 'antd';
import i18n from 'i18next';

import Canvas from '../../canvas/Canvas';
import StyleProperty from '../properties/StyleProperty';

class StyleModal extends Component {
    static propTypes = {
        form: PropTypes.object,
        visible: PropTypes.bool,
        style: PropTypes.object,
        onOk: PropTypes.func,
        onCancel: PropTypes.func,
        validateTitle: PropTypes.object,
        onChange: PropTypes.func,
    }

    state = {
        width: 150,
        height: 150,
        defaultStyle: {
            fill: 'rgba(0, 0, 0, 1)',
            opacity: 1,
            stroke: 'rgba(255, 255, 255, 0)',
            strokeWidth: 1,
        }
    }

    componentDidMount() {
        this.waitForContainerRender(this.containerRef);
    }

    componentDidUpdate(prevProps) {
        if (!prevProps.visible && this.props.visible) {
            this.props.form?.resetFields();
        }

        const currentStyle = this.getProcessedStyle(this.props.style);
        const prevStyle = this.getProcessedStyle(prevProps.style);

        if (JSON.stringify(currentStyle) !== JSON.stringify(prevStyle)) {
            this.waitForCanvasRender(this.canvasRef, currentStyle);
        }
    }

    getProcessedStyle = (style) => {
        if (!style || !Object.keys(style).length) {
            return this.state.defaultStyle;
        }
        const processedStyle = { ...style };
        delete processedStyle.strokeDashArray;
        return processedStyle;
    }

    waitForCanvasRender = (canvas, style) => {
        setTimeout(() => {
            if (canvas) {
                Object.keys(style).forEach((key) => {
                    canvas.handlers?.setById?.('styles', key, style[key]);
                });
                return;
            }
            this.waitForCanvasRender(this.canvasRef, style);
        }, 5);
    }

    waitForContainerRender = (container) => {
        setTimeout(() => {
            if (container) {
                this.setState({
                    width: container.clientWidth,
                    height: container.clientHeight,
                }, () => {
                    const option = {
                        type: 'i-text',
                        text: '\uf3c5',
                        fontFamily: 'Font Awesome 5 Free',
                        fontWeight: 900,
                        fontSize: 60,
                        width: 30,
                        height: 30,
                        editable: false,
                        name: 'New marker',
                        tooltip: {
                            enabled: false,
                        },
                        left: 200,
                        top: 50,
                        id: 'styles',
                    };
                    this.canvasRef?.handler?.add(option);
                });
                return;
            }
            this.waitForContainerRender(this.containerRef);
        }, 5);
    };

    handleValuesChange = (changedValues, allValues) => {
        const { onChange } = this.props;
        if (onChange) {
            onChange(this.props, changedValues, allValues);
        }
    }

    handleTitleChange = (e) => {
        const { onChange, style } = this.props;
        const newTitle = e.target.value;
        if (onChange) {
            onChange(null, { title: newTitle }, { ...style, title: newTitle });
        }
    }

    render() {
        const { visible, style, onOk, onCancel, validateTitle } = this.props;
        const { width, height } = this.state;
        const processedStyle = this.getProcessedStyle(style);

        return (
            <Modal
                onOk={onOk}
                onCancel={onCancel}
                open={visible}
                destroyOnClose
            >
                <Form onValuesChange={this.handleValuesChange}>
                    <Form.Item 
                        label={i18n.t('common.title')} 
                        required 
                        colon={false} 
                        help={validateTitle?.help} 
                        validateStatus={validateTitle?.validateStatus}
                    >
                        <Input 
                            value={style?.title} 
                            onChange={this.handleTitleChange} 
                        />
                    </Form.Item>
                    {StyleProperty.render(this.canvasRef, this.props.form, processedStyle)}
                    <div ref={(c) => { this.containerRef = c; }}>
                        <Canvas
                            ref={(c) => { this.canvasRef = c; }}
                            editable={false}
                            canvasOption={{ width, height, backgroundColor: '#f3f3f3' }}
                            workareaOption={{ backgroundColor: 'transparent' }}
                        />
                    </div>
                </Form>
            </Modal>
        );
    }
}

export default StyleModal;
