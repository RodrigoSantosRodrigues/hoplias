import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Collapse, notification, Input, message } from 'antd';
import { v4 as uuid } from 'uuid';
import classnames from 'classnames';
import i18n from 'i18next';

import { FlexBox } from '../flex';
import Icon from '../icon/Icon';
import Scrollbar from '../common/Scrollbar';
// import CommonButton from '../common/CommonButton';
// import { SVGModal } from '../common';
import { isDarkTheme } from '../../../helpers/Utils';

function toolLabel(name) {
    const id = `editor.tool.${String(name || '').toLowerCase()}`;
    const translated = i18n.t(id);
    return translated === id ? name : translated;
}

notification.config({
    top: 80,
    duration: 2,
});

class ImageMapItems extends Component {
    static propTypes = {
        onLoading: PropTypes.bool,
        onChangeLoading: PropTypes.func,
        canvasRef: PropTypes.any,
        descriptors: PropTypes.object,
        ideogram: PropTypes.bool,
        imageProcessReducer: PropTypes.func,
        activeThirdStep: PropTypes.bool,
    }

    state = {
        activeKey: [],
        collapse: false,
        textSearch: '',
        descriptors: {},
        filteredDescriptors: [],
        svgModalVisible: false,
        listItems: false
    }

    componentDidMount() {
        const { canvasRef } = this.props;
        this.waitForCanvasRender(canvasRef);

        if (
            this.props.activeThirdStep
        ) {
            this.setState({ listItems: true });
        }
    }

    componentDidUpdate() {
        if (
          this.props.activeThirdStep
        ) {
            this.setState({
                descriptors: this.props.descriptors,
                listItems: true 
            });
        }
    }

    UNSAFE_componentWillReceiveProps(nextProps) {
        /*
        if (nextProps.onLoading === true){
            this.setState({
                textSearch: "."
            });
        }
        if (nextProps.onLoading === false){
            this.setState({
                textSearch: ""
            });
        }
        */
        if (JSON.stringify(this.props.descriptors) !== JSON.stringify(nextProps.descriptors)) {
            const descriptors = Object.keys(nextProps.descriptors).reduce((prev, key) => {
                return prev.concat(nextProps.descriptors[key]);
            }, []);
            this.setState({
                descriptors,
            });
        }
    }

    shouldComponentUpdate(nextProps, nextState) {
        if (JSON.stringify(this.state.descriptors) !== JSON.stringify(nextState.descriptors)) {
            return true;
        } else if (JSON.stringify(this.state.filteredDescriptors) !== JSON.stringify(nextState.filteredDescriptors)) {
            return true;
        } else if (this.state.textSearch !== nextState.textSearch) {
            return true;
        } else if (JSON.stringify(this.state.activeKey) !== JSON.stringify(nextState.activeKey)) {
            return true;
        } else if (this.state.collapse !== nextState.collapse) {
            return true;
        } else if (this.state.svgModalVisible !== nextState.svgModalVisible) {
            return true;
        }
        return false;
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

    attachEventListener = (canvas) => {
        const el = canvas?.canvas?.wrapperEl;
        if (!el) {
            return;
        }
        el.addEventListener('dragenter', this.events.onDragEnter, false);
        el.addEventListener('dragover', this.events.onDragOver, false);
        el.addEventListener('dragleave', this.events.onDragLeave, false);
        el.addEventListener('drop', this.events.onDrop, false);
    }

    detachEventListener = (canvas) => {
        const el = canvas?.canvas?.wrapperEl;
        if (!el) {
            return;
        }
        el.removeEventListener('dragenter', this.events.onDragEnter);
        el.removeEventListener('dragover', this.events.onDragOver);
        el.removeEventListener('dragleave', this.events.onDragLeave);
        el.removeEventListener('drop', this.events.onDrop);
    }

    /* eslint-disable react/sort-comp, react/prop-types */
    handlers = {
        onAddItem: (item, centered) => {
            const { canvasRef } = this.props;
            if (canvasRef.handler.workarea.layout === 'responsive') {
                if (!canvasRef.handler.workarea.isElement) {
                    notification.warn({
                        message: i18n.t('editor.need-background'),
                    });
                    return;
                }
            }
            if (canvasRef.handler.interactionMode === 'polygon') {
                message.info(i18n.t('editor.already-drawing'));
                return;
            }
            const id = uuid();
            const option = Object.assign({}, item.option, { id });
            if (item.option.type === 'svg' && item.type === 'default') {
                this.handlers.onSVGModalVisible(item.option);
                return;
            }
            canvasRef.handler.add(option, centered);
        },
        onAddSVG: (option, centered) => {
            const { canvasRef } = this.props;
            canvasRef.handler.add({ ...option, type: 'svg', id: uuid(), name: 'New SVG' }, centered);
            this.handlers.onSVGModalVisible();
        },
        onDrawingItem: (item) => {
            const { canvasRef } = this.props;
            if (canvasRef.handler.workarea.layout === 'responsive') {
                if (!canvasRef.handler.workarea.isElement) {
                    notification.warn({
                        message: i18n.t('editor.need-background'),
                    });
                    return;
                }
            }
            if (canvasRef.handler.interactionMode === 'polygon') {
                message.info(i18n.t('editor.already-drawing'));
                return;
            }
            if (item.option.type === 'line') {
                canvasRef.handler.drawingHandler.line.init();
            } else if (item.option.type === 'arrow') {
                canvasRef.handler.drawingHandler.arrow.init();
            } else {
                canvasRef.handler.drawingHandler.polygon.init();
            }
        },
        onChangeActiveKey: (activeKey) => {
            this.setState({
                activeKey,
            });
        },
        onCollapse: () => {
            this.setState({
                collapse: !this.state.collapse,
            });
        },
        onSearchNode: (e) => {
            const filteredDescriptors = this.handlers.transformList().filter(descriptor => descriptor.name.toLowerCase().includes(e.target.value.toLowerCase()));
            this.setState({
                textSearch: e.target.value,
                filteredDescriptors,
            });
        },
        onSearchForBanckground: (value) => {
            const filteredDescriptors = this.handlers.transformList().filter(descriptor => descriptor.name.toLowerCase().includes(value.toLowerCase()));
            this.setState({
                textSearch: value,
                filteredDescriptors,
            });
        },
        transformList: () => {
            return Object.values(this.props.descriptors).reduce((prev, curr) => prev.concat(curr), []);
        },
        onSVGModalVisible: () => {
            this.setState((prevState) => {
                return {
                    svgModalVisible: !prevState.svgModalVisible,
                };
            });
        },
    }

    events = {
        onDragStart: (e, item) => {
            this.item = item;
            const { target } = e;
            target.classList.add('dragging');
        },
        onDragOver: (e) => {
            if (e.preventDefault) {
                e.preventDefault();
            }
            e.dataTransfer.dropEffect = 'copy';
            return false;
        },
        onDragEnter: (e) => {
            const { target } = e;
            target.classList.add('over');
        },
        onDragLeave: (e) => {
            const { target } = e;
            target.classList.remove('over');
        },
        // onDrop: (e) => {
        //     e = e || window.event;
        //     if (e.preventDefault) {
        //         e.preventDefault();
        //     }
        //     if (e.stopPropagation) {
        //         e.stopPropagation();
        //     }
        //     const { layerX, layerY } = e;
        //     const dt = e.dataTransfer;
        //     if (dt.types.length && dt.types[0] === 'Files') {
        //         const { files } = dt;
        //         Array.from(files).forEach((file) => {
        //             file.uid = uuid();
        //             const { type } = file;
        //             if (type === 'image/png' || type === 'image/jpeg' || type === 'image/jpg' || type === 'image/tif') {
        //                 const item = {
        //                     option: {
        //                         type: 'image',
        //                         file,
        //                         left: layerX,
        //                         top: layerY,
        //                     },
        //                 };
        //                 this.handlers.onAddItem(item, false);
        //             } else {
        //                 notification.warn({
        //                     message: 'Not supported file type',
        //                 });
        //             }
        //         });
        //         return false;
        //     }
        //     const option = Object.assign({}, this.item.option, { left: layerX, top: layerY });
        //     const newItem = Object.assign({}, this.item, { option });
        //     this.handlers.onAddItem(newItem, false);
        //     return false;
        // },
        onDragEnd: (e) => {
            this.item = null;
            e.target.classList.remove('dragging');
        },
    }
    
    renderItems = (items) => {
        return (
            <FlexBox flexWrap="wrap" flexDirection="column" style={{ position: 'relative', width: '100%' }}>
                {items.length > 0
                    ? items
                        .filter(item => (!this.props.activeThirdStep && !this.state.listItems) ? item.name === 'Outline' : item.name)
                        .map(item => this.renderItem(item))
                    : null}
            </FlexBox>
        );
    }; 

    renderItem = (item, centered) => (
        item.type === 'drawing' ? (
            <div
                key={item.name}
                draggable
                onClick={e => this.handlers.onDrawingItem(item)}
                className="rde-editor-items-item"
                style={{ background: 'var(--editor-panel)', borderBottom: 0 }}
            >
                <span  className="rde-editor-items-item-icon">
                    <Icon name={item.icon.name} prefix={item.icon.prefix} style={item.icon.style} />
                </span>
                {
                    this.state.collapse ? null : (
                        <div className="rde-editor-items-item-text">
                            {toolLabel(item.name)}
                        </div>
                    )
                }
            </div>
        ) : (
            <div
                key={item.name}
                draggable
                onClick={e => this.handlers.onAddItem(item, centered)}
                onDragStart={e => this.events.onDragStart(e, item)}
                onDragEnd={e => this.events.onDragEnd(e, item)}
                className="rde-editor-items-item"
                style={{ background: 'var(--editor-panel)', borderBottom: 0}}
            >
                <span className="rde-editor-items-item-icon">
                    {item.icon?.name ? <Icon name={item.icon.name} prefix={item.icon.prefix} style={item.icon.style} /> : null}
                </span>
                {
                    this.state.collapse ? null : (
                        <div className="rde-editor-items-item-text">
                            {toolLabel(item.name)}
                        </div>
                    )
                }
            </div>
        )
    )

    render() {
        const { descriptors } = this.props;
        const {
            collapse,
            textSearch,
            filteredDescriptors,
            activeKey,
            svgModalVisible,
            svgOption,
        } = this.state;

        const className = classnames('rde-editor-items', {
            minimize: collapse,
            borderTopLeftRadius: '10px',
        });

        return (
            <div 
                className={className} 
                style={{ 
                    background: 'var(--editor-panel)',
                }} 
            >
                <FlexBox flex="1" flexDirection="column" style={{ height: '100%', background: 'var(--editor-panel)', borderTopLeftRadius: '10px',  }}>
                    {/* <FlexBox justifyContent="center" alignItems="center" style={{ height: 40, background: 'rgba(0,0,0,0)' }}>
                        <CommonButton
                            icon={collapse ? 'angle-double-right' : 'angle-double-left'}
                            shape="circle"
                            className="rde-action-btn"
                            style={{ margin: '0 4px' }}
                            onClick={this.handlers.onCollapse}
                        />
                        {
                            collapse ? null : (
                                <Input
                                    disabled={ this.props.onLoading ? 'disabled' : '' }
                                    style={{ margin: '8px', background: 'rgba(0,0,0,0)' }}
                                    placeholder={i18n.t('action.search-list')}
                                    onChange={this.handlers.onSearchNode}
                                    value={textSearch}
                                    allowClear
                                />
                            )
                        }
                    </FlexBox> */}
                    <Scrollbar>
                        <FlexBox style={{overflowY: 'hidden', borderTopLeftRadius: '10px', }}>
                            {
                                textSearch.length > 0 || this.renderItems(filteredDescriptors) && (
                                    collapse ? (
                                        <FlexBox flexWrap="wrap" flexDirection="column" style={{width: '70%' }}  justifyContent="center">
                                            {
                                                this.handlers.transformList().map(item => (
                                                    item.name !== 'default' &  this.renderItem(item) 
                                                ))
                                            }
                                        </FlexBox>
                                    ) : (
                                        <Collapse style={false ? {pointerEvents: "none", opacity: "0.4", width: '70%', background: 'var(--editor-panel)'} : {width: '70%', background: 'var(--editor-panel)' }} bordered={false} activeKey={activeKey.length ? activeKey : Object.keys(descriptors)} onChange={this.handlers.onChangeActiveKey}>
                                            {
                                                Object.keys(descriptors).map(key => (
                                                    this.renderItems(descriptors[key])
                                                ))
                                            }
                                        </Collapse>
                                    )
                                )
                            }
                        </FlexBox>
                    </Scrollbar>
                </FlexBox>
                {/* <SVGModal
                    visible={svgModalVisible}
                    onOk={this.handlers.onAddSVG}
                    onCancel={this.handlers.onSVGModalVisible}
                    option={svgOption}
                /> */}
            </div>
        );
    }
}

export default ImageMapItems;
