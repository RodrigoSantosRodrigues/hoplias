import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Modal, Form, Input } from 'antd';
import i18n from 'i18next';

import Canvas from '../../canvas/Canvas';
import AnimationProperty from '../properties/AnimationProperty';

class AnimationModal extends Component {
    static propTypes = {
        form: PropTypes.object,
        visible: PropTypes.bool,
        animation: PropTypes.object,
        onOk: PropTypes.func,
        onCancel: PropTypes.func,
        validateTitle: PropTypes.object,
        onChange: PropTypes.func,
    }

    state = {
        width: 150,
        height: 150,
    }

    componentDidMount() {
        this.waitForContainerRender(this.containerRef);
    }

    componentDidUpdate(prevProps) {
        if (!this.props.visible && prevProps.visible) {
            if (this.canvasRef) {
                this.canvasRef.handler.animationHandler.stop('animations');
            }
            return;
        }
        
        if (this.props.visible && JSON.stringify(this.props.animation) !== JSON.stringify(prevProps.animation)) {
            this.waitForCanvasRender(this.canvasRef, this.props.animation);
        }
        
        if (this.props.visible && !prevProps.visible) {
            this.props.form?.resetFields();
        }
    }

    waitForCanvasRender = (canvas, animation) => {
        setTimeout(() => {
            if (canvas) {
                canvas.handlers.setById('animations', 'animation', animation);
                return;
            }
            this.waitForCanvasRender(this.canvasRef, animation);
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
                        id: 'animations',
                        fill: 'rgba(0, 0, 0, 1)',
                        stroke: 'rgba(255, 255, 255, 0)',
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
        const { onChange, animation } = this.props;
        const newTitle = e.target.value;
        if (onChange) {
            onChange(null, { animation: { title: newTitle } }, { 
                animation: { ...animation, title: newTitle } 
            });
        }
    }

    render() {
        const { visible, animation, onOk, onCancel, validateTitle } = this.props;
        const { width, height } = this.state;
        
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
                            value={animation?.title} 
                            onChange={this.handleTitleChange} 
                        />
                    </Form.Item>
                    {AnimationProperty.render(this.canvasRef, this.props.form, { 
                        animation, 
                        id: 'animations' 
                    })}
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

export default AnimationModal;
