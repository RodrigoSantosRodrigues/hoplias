import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Tooltip } from 'antd';
import i18n from 'i18next';
import { useIntl } from 'react-intl';
import Switch from 'rc-switch';
import CommonButton from '../common/CommonButton';

function ReadyMark() {
    const intl = useIntl();
    return (
        <span className="editor-ready">
            <i className="fas fa-check-circle" />
            {intl.formatMessage({ id: 'editor.ready' })}
        </span>
    );
}

class ImageMapFooterToolbar extends Component {
    static propTypes = {
        canvasRef: PropTypes.any,
        preview: PropTypes.bool,
        onChangePreview: PropTypes.func,
        zoomRatio: PropTypes.number,
        mapPreviewActive: PropTypes.bool,
    }

    state = {
        interactionMode: 'selection',
    }

    componentDidMount() {
        const { canvasRef } = this.props;
        this.waitForCanvasRender(canvasRef);
    }

    componentWillUnmount() {
        this.unmounted = true;
        const { canvasRef } = this.props;
        this.detachEventListener(canvasRef);
    }

    waitForCanvasRender = (canvas) => {
        setTimeout(() => {
            if (this.unmounted) {
                return;
            }
            if (canvas?.canvas?.wrapperEl) {
                this.attachEventListener(canvas);
                return;
            }
            const { canvasRef } = this.props;
            this.waitForCanvasRender(canvasRef);
        }, 5);
    };

    attachEventListener = (canvasRef) => {
        if (!canvasRef?.canvas?.wrapperEl) {
            return;
        }
        canvasRef.canvas.wrapperEl.addEventListener(
            'keydown',
            (e) => {
                e.stopPropagation();
                this.events.keydown(e);
            },
            false
        );
    };

    detachEventListener = (canvasRef) => {
        if (!canvasRef?.canvas?.wrapperEl) {
            return;
        }
        canvasRef.canvas.wrapperEl.removeEventListener('keydown', this.events.keydown);
    }

    /* eslint-disable react/sort-comp, react/prop-types */
    handlers = {
        selection: () => {
            if (this.props.canvasRef.handler.interactionHandler.isDrawingMode()) {
                return;
            }
            const { canvasRef } = this.props;
            this.setState({ interactionMode: 'selection' }, () => {
                if (canvasRef && canvasRef.handler) {
                    canvasRef.handler.interactionHandler.selection();
                }
            });
        },
        grab: () => {
            if (this.props.canvasRef.handler.interactionHandler.isDrawingMode()) {
                return;
            }
            const { canvasRef } = this.props;
            this.setState({ interactionMode: 'grab' }, () => {
                if (canvasRef && canvasRef.handler) {
                    canvasRef.handler.interactionHandler.grab();
                }
            });
        },
    };

    events = {
        keydown: (e) => {
            if (this.props.canvasRef.canvas.wrapperEl !== document.activeElement) {
                return false;
            }
            if (e.keyCode === 81) {
                this.handlers.selection();
            } else if (e.keyCode === 87) {
                this.handlers.grab();
            }
        },
    }

    render() {
        const { canvasRef, preview, zoomRatio, onChangePreview } = this.props;
        const { interactionMode } = this.state;
        if (!canvasRef) {
            return null;
        }
        const zoomValue = parseInt((zoomRatio * 100).toFixed(2), 10);
        return (
            <div className="editor-footer-bar">
                <ReadyMark />
                <div className="editor-footer-tools">
                <div className="rde-editor-footer-toolbar-interaction" style={{ marginBottom: '5px' }}>
                    <Button.Group>
                        <CommonButton
                            type={interactionMode === 'selection' ? 'primary' : 'default'}
                            style={{ 
                                borderBottomLeftRadius: '8px', 
                                borderTopLeftRadius: '8px', 
                                background: interactionMode === 'selection' ? 'hsl(var(--primary))' : 'var(--editor-surface)',
                                borderColor: 'var(--editor-border)',
                                color: interactionMode === 'selection' ? 'hsl(var(--primary-foreground))' : 'var(--editor-text)',
                            }}
                            onClick={(e) => {
                                this.handlers.selection();
                            }}
                            icon="mouse-pointer"
                            tooltipTitle={i18n.t('action.selection')}
                        />
                        <CommonButton
                            type={interactionMode === 'grab' ? 'primary' : 'default'}
                            style={{ 
                                borderBottomRightRadius: '8px', 
                                borderTopRightRadius: '8px', 
                                background: interactionMode === 'grab' ? 'hsl(var(--primary))' : 'var(--editor-surface)',
                                borderColor: 'var(--editor-border)',
                                color: interactionMode === 'grab' ? 'hsl(var(--primary-foreground))' : 'var(--editor-text)',
                            }}
                            onClick={(e) => {
                                this.handlers.grab();
                            }}
                            tooltipTitle={i18n.t('action.grab')}
                            icon="hand-rock"
                        />
                    </Button.Group>
                </div>
                <div className="rde-editor-footer-toolbar-zoom" style={{ marginBottom: '5px' }}>
                    <Button.Group>
                        <CommonButton
                            style={{ 
                                borderBottomLeftRadius: '8px', 
                                borderTopLeftRadius: '8px',
                                background: 'var(--editor-surface)',
                                borderColor: 'var(--editor-border)',
                                color: 'var(--editor-text)',
                            }}
                            onClick={() => { canvasRef.handler.zoomHandler.zoomOut(); }}
                            icon="search-minus"
                            tooltipTitle={i18n.t('action.zoom-out')}
                        />
                        <CommonButton
                            style={{ 
                                background: 'var(--editor-surface)',
                                borderColor: 'var(--editor-border)',
                                color: 'var(--editor-text)',
                            }}
                            onClick={() => { canvasRef.handler.zoomHandler.zoomOneToOne(); }}
                            tooltipTitle={i18n.t('action.one-to-one')}
                        >
                            {`${zoomValue}%`}
                        </CommonButton>
                        <CommonButton
                            style={{ 
                                background: 'var(--editor-surface)',
                                borderColor: 'var(--editor-border)',
                                color: 'var(--editor-text)',
                            }}
                            onClick={() => { canvasRef.handler.zoomHandler.zoomToFit(); }}
                            tooltipTitle={i18n.t('action.fit')}
                            icon="expand"
                        />
                        <CommonButton
                            style={{ 
                                borderBottomRightRadius: '8px', 
                                borderTopRightRadius: '8px',
                                background: 'var(--editor-surface)',
                                borderColor: 'var(--editor-border)',
                                color: 'var(--editor-text)',
                            }}
                            onClick={() => { canvasRef.handler.zoomHandler.zoomIn(); }}
                            icon="search-plus"
                            tooltipTitle={i18n.t('action.zoom-in')}
                        />
                    </Button.Group>
                </div>
                { !this.props.mapPreviewActive && (
                    <div className="rde-editor-footer-toolbar-preview">
                        <Tooltip title={i18n.t('action.preview')}>
                            <Switch className="custom-switch custom-switch-primary" checked={preview} onChange={onChangePreview} />
                        </Tooltip>
                    </div>
                )}
                </div>
            </div>
        );
    }
}

export default ImageMapFooterToolbar;
