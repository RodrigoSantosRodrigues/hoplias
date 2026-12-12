import React, { Component, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Form, Collapse } from 'antd';
import i18n from 'i18next';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';
import createFieldForm from '../../common/createFieldForm';

import PropertyDefinition from './PropertyDefinition';
import { editorPalette } from '../../../../helpers/Utils';
import { getBySearch } from '../../../../services/kariotype-service';

const { Panel } = Collapse;

function RecentFiles() {
    const intl = useIntl();
    const navigate = useNavigate();
    const [items, setItems] = useState([]);

    useEffect(() => {
        getBySearch(3, { column: '-created_at' }, 1, '')
            .then((response) => setItems((response.data && response.data.items) || []))
            .catch(() => setItems([]));
    }, []);

    if (!items.length) return null;

    return (
        <div className="editor-recent">
            <div className="editor-recent-head">
                <span>{intl.formatMessage({ id: 'editor.recent' })}</span>
            </div>
            {items.map((item) => {
                const id = item.id || item._id;
                return (
                    <button
                        key={id}
                        type="button"
                        className="editor-recent-item"
                        onClick={() => navigate(`/analysis/editor?e=${id}`)}
                    >
                        {item.base64 ? <img src={item.base64} alt="" /> : <span className="editor-recent-fallback" />}
                        <span>
                            <strong>{item.name}</strong>
                            {item.modified_at && <small>{new Date(item.modified_at).toLocaleDateString()}</small>}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}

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
            <div className="editor-config-body">
                <div className="editor-config-scroll">
                <Form 
                    layout="horizontal" 
                    onValuesChange={this.handleValuesChange}
                >
                    <Collapse 
                        active={true} 
                        bordered={false} 
                        defaultActiveKey={'image'} 
                        style={{ 
                            background: editorPalette().surface,
                        }}
                    >
                        {PropertyDefinition?.map && Object.keys(PropertyDefinition.map).map((key) => (
                            <Panel key={key} header={key === 'image' ? i18n.t('editor.panel.upload') : i18n.t(`editor.panel.${key}`)} showArrow={showArrow}>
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
                </div>
                <RecentFiles />
            </div>
        );
    }
}

export default MapProperties;
