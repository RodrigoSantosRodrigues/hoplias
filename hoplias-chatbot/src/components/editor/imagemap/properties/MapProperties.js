import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Form, Collapse } from 'antd';
import createFieldForm from '../../common/createFieldForm';

import PropertyDefinition from './PropertyDefinition';
import Scrollbar from '../../common/Scrollbar';
import { isDarkTheme } from '../../../../helpers/Utils';

const { Panel } = Collapse;

class MapProperties extends Component {
    static propTypes = {
        form: PropTypes.object.isRequired, // Required
        canvasRef: PropTypes.any,
        showLoading: PropTypes.func,
        onChangeMessage: PropTypes.func,
        form: PropTypes.object.isRequired, // Mark as required
        onChange: PropTypes.func
    }

    static defaultProps = {
        canvasRef: null,
        showLoading: () => {},
        onChangeMessage: () => {},
        onChange: () => {}
    }

    handleValuesChange = (changedValues, allValues) => {
        const { onChange, canvasRef } = this.props;
        if (onChange && canvasRef?.handler?.workarea) {
            onChange(canvasRef.handler.workarea, changedValues, { workarea: allValues });
        }
    }

    render() {
        const { canvasRef, showLoading, onChangeMessage } = this.props;
        if (!this.fieldForm) {
            this.fieldForm = createFieldForm(this.handleValuesChange);
        }
        const form = this.fieldForm;
        const showArrow = true;
        
        // Early return if required props are missing
        if (!canvasRef || !form) return null;

        return (
            <Scrollbar>
                <Form 
                    layout="horizontal" 
                    style={{ height: '100%' }}
                    onValuesChange={this.handleValuesChange}
                >
                    <Collapse 
                        active={true} 
                        bordered={false} 
                        defaultActiveKey={'image'} 
                        style={{ 
                            background: isDarkTheme() ? '#313131' : '#FFFFFF', 
                            height: '100%' 
                        }}
                    >
                        {PropertyDefinition?.map && Object.keys(PropertyDefinition.map).map((key) => (
                            <Panel key={key} header={PropertyDefinition.map[key].title} showArrow={showArrow}>
                                {PropertyDefinition.map[key].component.render(
                                    canvasRef, 
                                    form, 
                                    canvasRef?.handler?.workarea || {},
                                    onChangeMessage, 
                                    showLoading
                                )}
                            </Panel>
                        ))}
                    </Collapse>
                </Form>
            </Scrollbar>
        );
    }
}

export default MapProperties;
