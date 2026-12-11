import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Form, Collapse, List } from 'antd';
import PropertyDefinition from './PropertyDefinition';
import Scrollbar from '../../common/Scrollbar';
import { FlexBox } from '../../flex';
import { isDarkTheme } from '../../../../helpers/Utils';

const { Panel } = Collapse;

class NodeProperties extends Component {
    static propTypes = {
        canvasRef: PropTypes.any,
        selectedItem: PropTypes.object,
        form: PropTypes.object,
        onChange: PropTypes.func
    }

    componentDidUpdate(prevProps) {
        if (this.props.selectedItem && prevProps.selectedItem) {
            if (this.props.selectedItem.id !== prevProps.selectedItem.id) {
                this.props.form.resetFields();
            }
        }
    }

    render() {
        const { canvasRef, selectedItem, form } = this.props;
        const showArrow = false;
        return (
            <Scrollbar>
                <Form
                    layout="horizontal"
                    colon={false}
                    onValuesChange={(changedValues, allValues) => {
                        const { onChange, selectedItem } = this.props;
                        onChange(selectedItem, changedValues, allValues);
                    }}
                >
                    <Collapse bordered={false} style={{ backgroundColor: isDarkTheme() ? '#333232' : '#fff' }}>
                        {selectedItem && PropertyDefinition[selectedItem.type] ? (
                            Object.keys(PropertyDefinition[selectedItem.type]).map((key) => (
                                <Panel key={key} header={PropertyDefinition[selectedItem.type][key].title} showArrow={showArrow}>
                                    {PropertyDefinition[selectedItem.type][key].component.render(canvasRef, form, selectedItem)}
                                </Panel>
                            ))
                        ) : (
                            <FlexBox
                                justifyContent="center"
                                alignItems="center"
                                style={{ width: '100%', height: '100%', color: 'rgba(0, 0, 0, 0.45)', fontSize: 16, padding: 16 }}
                            >
                                <List />
                            </FlexBox>
                        )}
                    </Collapse>
                </Form>
            </Scrollbar>
        );
    }
}

export default NodeProperties;