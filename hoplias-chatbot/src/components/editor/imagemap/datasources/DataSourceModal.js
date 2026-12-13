import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Modal, Form, Input } from 'antd';

import Canvas from '../../canvas/Canvas';
import DataSourceProperty from '../properties/DataSourceProperty';

class DataSourceModal extends Component {
    static propTypes = {
        form: PropTypes.object,
        visible: PropTypes.bool,
        animation: PropTypes.shape({
            title: PropTypes.string,
        }),
        onOk: PropTypes.func,
        onCancel: PropTypes.func,
        validateTitle: PropTypes.shape({
            help: PropTypes.string,
            validateStatus: PropTypes.string,
        }),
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
        if (!prevProps.visible && this.props.visible) {
            this.props.form?.resetFields();
        }
    }

    waitForContainerRender = (container) => {
        setTimeout(() => {
            if (container) {
                this.setState({
                    width: container.clientWidth,
                    height: container.clientHeight,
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
                        label="Title" 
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
                    {DataSourceProperty.render(this.canvasRef, this.props.form, { animation })}
                    <div ref={(c) => { this.containerRef = c; }}>
                        <Canvas 
                            ref={(c) => { this.canvasRef = c; }} 
                            editable={false} 
                            width={width} 
                            height={height} 
                        />
                    </div>
                </Form>
            </Modal>
        );
    }
}

export default DataSourceModal;
