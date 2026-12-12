import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Form, Collapse, Empty, Button } from 'antd';
import i18n from 'i18next';
import createFieldForm from '../../common/createFieldForm';
import PropertyDefinition from './PropertyDefinition';
import Scrollbar from '../../common/Scrollbar';
import { FlexBox } from '../../flex';
import { editorPalette } from '../../../../helpers/Utils';

const { Panel } = Collapse;

class NodeProperties extends Component {
    static propTypes = {
        canvasRef: PropTypes.any,
        selectedItem: PropTypes.object,
        form: PropTypes.object,
        onChange: PropTypes.func,
        onSelectAllImages: PropTypes.func,
    }

    componentDidUpdate(prevProps) {
        if (this.props.selectedItem && prevProps.selectedItem) {
            if (this.props.selectedItem.id !== prevProps.selectedItem.id) {
                this.fieldForm?.resetFields();
            }
        }
    }

    render() {
        const { canvasRef, selectedItem, onSelectAllImages } = this.props;
        if (!this.fieldForm) {
            this.fieldForm = createFieldForm((changedValues, allValues) => {
                const { onChange, selectedItem } = this.props;
                if (onChange) {
                    onChange(selectedItem, changedValues, allValues);
                }
            });
        }
        const form = this.fieldForm;
        const showArrow = false;
        return (
            <Scrollbar>
                <Form
                    key={selectedItem ? selectedItem.id : 'empty'}
                    layout="horizontal"
                    colon={false}
                    onValuesChange={(changedValues, allValues) => {
                        const { onChange, selectedItem } = this.props;
                        onChange(selectedItem, changedValues, allValues);
                    }}
                >
                    <Collapse bordered={false} style={{ backgroundColor: editorPalette().surface, color: editorPalette().text }}>
                        {selectedItem && PropertyDefinition[selectedItem.type] ? (
                            Object.keys(PropertyDefinition[selectedItem.type]).map((key) => (
                                <Panel key={key} header={i18n.t(`editor.panel.${key}`)} showArrow={showArrow}>
                                    {PropertyDefinition[selectedItem.type][key].component.render(canvasRef, form, selectedItem)}
                                </Panel>
                            ))
                        ) : (
                            <FlexBox
                                flexDirection="column"
                                justifyContent="center"
                                alignItems="center"
                                style={{ width: '100%', minHeight: 220, color: 'var(--editor-text)', fontSize: 16, padding: 16, gap: 16 }}
                            >
                                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={i18n.t('editor.no-data')} />
                                <Button type="default" onClick={onSelectAllImages}>
                                    {i18n.t('editor.image-filters')}
                                </Button>
                            </FlexBox>
                        )}
                    </Collapse>
                </Form>
            </Scrollbar>
        );
    }
}

export default NodeProperties;