import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Tooltip } from 'antd';
import i18n from 'i18next';
import Switch from 'rc-switch';
import CommonButton from '../common/CommonButton';
import { isDarkTheme } from '../../../helpers/Utils';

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
        const { canvasRef } = this.props;
        this.detachEventListener(canvasRef);
    }

    waitForCanvasRender = (canvas) => {
        setTimeout(() => {
            if (canvas) {
                this.attachEventListener(canvas);
                return;
            }
            const { canvasRef } = this.props;
            this.waitForCanvasRender(canvasRef);
        }, 5);
    };

    attachEventListener = (canvasRef) => {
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
            <React.Fragment>
                <div className="rde-editor-footer-toolbar-interaction" style={{ marginBottom: '5px' }}>
                    <Button.Group>
                        <CommonButton
                            type={interactionMode === 'selection' ? 'primary' : 'default'}
                            style={{ 
                                borderBottomLeftRadius: '8px', 
                                borderTopLeftRadius: '8px', 
                                background: isDarkTheme() ? '#424242' : '#23a8a8',
                                borderColor: isDarkTheme() ? '#313131' : '#23a8a8',
                                color: isDarkTheme() ? 'black' : '##fff',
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
                                background: isDarkTheme() ? '#424242' : '#fff' ,
                                borderColor: isDarkTheme() ? '#313131' : '#fff',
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
                                background: isDarkTheme() ? '#424242' : '#fff' ,
                                borderColor: isDarkTheme() ? '#313131' : '#fff',
                            }}
                            onClick={() => { canvasRef.handler.zoomHandler.zoomOut(); }}
                            icon="search-minus"
                            tooltipTitle={i18n.t('action.zoom-out')}
                        />
                        <CommonButton
                            style={{ 
                                background: isDarkTheme() ? '#424242' : '#fff' ,
                                borderColor: isDarkTheme() ? '#313131' : '#fff',
                            }}
                            onClick={() => { canvasRef.handler.zoomHandler.zoomOneToOne(); }}
                            tooltipTitle={i18n.t('action.one-to-one')}
                        >
                            {`${zoomValue}%`}
                        </CommonButton>
                        <CommonButton
                            style={{ 
                                background: isDarkTheme() ? '#424242' : '#fff' ,
                                borderColor: isDarkTheme() ? '#313131' : '#fff',
                            }}
                            onClick={() => { canvasRef.handler.zoomHandler.zoomToFit(); }}
                            tooltipTitle={i18n.t('action.fit')}
                            icon="expand"
                        />
                        <CommonButton
                            style={{ 
                                borderBottomRightRadius: '8px', 
                                borderTopRightRadius: '8px',
                                background: isDarkTheme() ? '#424242' : '#fff' ,
                                borderColor: isDarkTheme() ? '#313131' : '#fff',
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
            </React.Fragment>
        );
    }
}

export default ImageMapFooterToolbar;
