import React, { Component } from 'react';
import { fabric } from 'fabric';
import { Badge, Button, Popconfirm, Menu } from 'antd';
import debounce from 'lodash/debounce';
import i18n from 'i18next';
import PropTypes, { bool } from 'prop-types';
import { connect } from 'react-redux';
import { useIntl } from 'react-intl';

import ImageMapFooterToolbar from './ImageMapFooterToolbar';
import ImageMapItems from './ImageMapItems';
import ImageMapTitle from './ImageMapTitle';
import ImageMapHeader from './header/Index';
import ImageMapPreview from './ImageMapPreview';
import ImageMapConfigurations from './ImageMapConfigurations';
import SandBox from '../sandbox/SandBox';
import Container from '../common/Container';
import CommonButton from '../common/CommonButton';
import Canvas from '../canvas/Canvas';
import { editorPalette } from '../../../helpers/Utils';

function openEditorUpload() {
    const input = document.querySelector('.rde-editor-configurations input[type="file"]');
    if (input) input.click();
}

function EditorEmptyCanvas() {
    const intl = useIntl();
    return (
        <div className="editor-canvas-empty">
            <div className="editor-canvas-empty-icon" aria-hidden="true">
                <i className="fas fa-folder" />
            </div>
            <p>{intl.formatMessage({ id: 'kariotype.upload-label' })}</p>
            <span>{intl.formatMessage({ id: 'kariotype.upload-file-label' })}</span>
            <button type="button" className="editor-choose-file" onClick={openEditorUpload}>
                <i className="fas fa-folder-open" />
                {intl.formatMessage({ id: 'home.choose-file' })}
            </button>
        </div>
    );
}


const propertiesToInclude = [
    'id',
    'name',
    'locked',
    'file',
    'src',
    'link',
    'tooltip',
    'animation',
    'layout',
    'workareaWidth',
    'workareaHeight',
    'shadow',
    'muted',
    'loop',
    'code',
    'icon',
    'userProperty',
    'trigger',
    'configuration',
    'superType',
    'points',
    'loadType',
    'file_rgb_s3',
    'file_gray_s3',
    'file_rgb_gcs',
    'file_gray_gcs',
    'file_rgb_local',
    'file_gray_local',
    'id_chromosome',
];

const defaultOption = {
    fill: 'rgba(0, 0, 0, 1)',
    stroke: 'rgba(255, 255, 255, 0)',
    strokeUniform: true,
    resource: {},
    link: {
        enabled: false,
        type: 'resource',
        state: 'new',
        dashboard: {},
    },
    tooltip: {
        enabled: true,
        type: 'resource',
        template: '<div>{{message.name}}</div>',
    },
    animation: {
        type: 'none',
        loop: true,
        autoplay: true,
        delay: 100,
        duration: 1000,
    },
    userProperty: {},
    trigger: {
        enabled: false,
        type: 'alarm',
        script: 'return message.value > 0;',
        effect: 'style',
    },
};

class ImageMapEditor extends Component {
    static propTypes = {
        onChangeLoading: PropTypes.func,
        onLoading: bool,
        onChangeMessage: PropTypes.func,
        onLoadMessage: bool,
        onChangeStepCentromere: PropTypes.func,
        stepCentromere: bool,
        onChangeMenu:PropTypes.func,
        objectsEditCentromere: PropTypes.array,
        objectsEditCentromereData: PropTypes.object,
        ideogram: PropTypes.bool,
        centromereActive: PropTypes.bool,
        imageProcessReducer: PropTypes.object,
    }

    state = {
        selectedItem: null,
        zoomRatio: 4,
        preview: false,
        loading: true,
        progress: 0,
        animations: [],
        styles: [],
        dataSources: [],
        editing: false,
        descriptors: {},
        objectsEditCentromere: [],
        objectsEditCentromereData: [],
        ideogram: false,
        centromereActive: false,
    }

    onChangeObjectsEditCentromere = (value) => {
        if (value) {
            this.setState({ objectsEditCentromere: value});
        }
    }

    onChangeObjectsEditCentromereData = (value) => {
        if (value) {
            this.setState({ objectsEditCentromereData: value});
        }
    }

    componentDidMount() {
        this.showLoading(true);
        import('./Descriptors.json').then((descriptors) => {
            this.setState({
                descriptors,
            }, () => {
                this.showLoading(false);
            });
        });
        this.setState({
            selectedItem: null,
        });
        this.shortcutHandlers.esc();
    }

    filterImages = (selectedItem) => {
        if (selectedItem && Array.isArray(selectedItem.__images)) {
            return selectedItem.__images;
        }
        if (selectedItem && selectedItem.type === 'image' && selectedItem.id !== 'workarea') {
            return [selectedItem];
        }
        const active = this.canvasRef.canvas && this.canvasRef.canvas.getActiveObject();
        if (!active) {
            return [];
        }
        if (active.type === 'image' && active.id !== 'workarea') {
            return [active];
        }
        if (active.type === 'activeSelection' && typeof active.getObjects === 'function') {
            return active.getObjects().filter((item) => item.type === 'image' && item.id !== 'workarea');
        }
        return [];
    }

    filterPayload = (filterKey, filterValue) => {
        if (!filterValue || typeof filterValue !== 'object') {
            return {};
        }
        if (filterKey === 'gamma') {
            return { gamma: [filterValue.r ?? 1, filterValue.g ?? 1, filterValue.b ?? 1] };
        }
        if (filterKey === 'brightness') return { brightness: filterValue.brightness ?? 0 };
        if (filterKey === 'contrast') return { contrast: filterValue.contrast ?? 0 };
        if (filterKey === 'saturation') return { saturation: filterValue.saturation ?? 0 };
        if (filterKey === 'hue') return { rotation: filterValue.rotation ?? 0 };
        if (filterKey === 'noise') return { noise: filterValue.noise ?? 100 };
        if (filterKey === 'pixelate') return { blocksize: filterValue.blocksize ?? 4 };
        if (filterKey === 'blur') return { blur: filterValue.value ?? filterValue.blur ?? 0.5 };
        return {};
    }

    applyProperty = (target, changedKey, changedValue) => {
        const object = target && typeof target.set === 'function'
            ? target
            : (this.canvasRef.canvas && this.canvasRef.canvas.getActiveObject());
        if (!object || typeof object.set !== 'function') {
            return;
        }
        if (object.group) {
            object.set(changedKey, changedValue);
            object.dirty = true;
            object.group.dirty = true;
            this.canvasRef.canvas.requestRenderAll();
            return;
        }
        this.canvasRef.handler.setByObject(object, changedKey, changedValue);
    }

    onSelectAllImages = () => {
        const canvas = this.canvasRef.canvas;
        if (!canvas) {
            return;
        }
        const images = canvas.getObjects().filter((item) => item.type === 'image' && item.id !== 'workarea');
        if (!images.length) {
            return;
        }
        const selection = new fabric.ActiveSelection(images, { canvas });
        this.selectingAllImages = true;
        canvas.setActiveObject(selection);
        canvas.requestRenderAll();
        this.setState({
            selectedItem: {
                id: 'image-filters',
                type: 'image-filters',
                filters: images[0].filters || [],
                __images: images,
            },
        }, () => {
            this.selectingAllImages = false;
        });
    }

    canvasHandlers = {
        onAdd: (target) => {
            const { editing } = this.state;
            this.forceUpdate();
            if (!editing) {
                this.changeEditing(true);
            }
            if (target.type === 'activeSelection') {
                this.canvasHandlers.onSelect(null);
                return;
            }
            this.canvasRef.handler.select(target);
        },
        onSelect: (target) => {
            if (this.selectingAllImages) {
                return;
            }
            const { selectedItem } = this.state;
            if (target
            && target.id
            && target.id !== 'workarea'
            && target.type !== 'activeSelection') {
                if (selectedItem && target.id === selectedItem.id) {
                    return;
                }
                this.canvasRef.handler.getObjects().forEach((obj) => {
                    if (obj) {
                        this.canvasRef.handler.animationHandler.initAnimation(obj, true);
                    }
                });
                this.setState({
                    selectedItem: target,
                });
                return;
            }
            this.canvasRef.handler.getObjects().forEach((obj) => {
                if (obj) {
                    this.canvasRef.handler.animationHandler.initAnimation(obj, true);
                }
            });
            this.setState({
                selectedItem: null,
            });
        },
        onRemove: () => {
            const { editing } = this.state;
            if (!editing) {
                this.changeEditing(true);
            }
            this.canvasHandlers.onSelect(null);
        },
        onModified: debounce(() => {
            const { editing } = this.state;
            this.forceUpdate();
            if (!editing) {
                this.changeEditing(true);
            }
        }, 300),
        onZoom: (zoom) => {
            this.setState({
                zoomRatio: zoom,
            });
        },
        onChange: (selectedItem, changedValues, allValues) => {
            const { editing } = this.state;
            if (!editing) {
                this.changeEditing(true);
            }
            const changedKey = Object.keys(changedValues)[0];
            const changedValue = changedValues[changedKey];
            if (allValues.workarea) {
                this.canvasHandlers.onChangeWorkArea(changedKey, changedValue, allValues.workarea);
                return;
            }
            if (changedKey === 'width' || changedKey === 'height') {
                this.canvasRef.handler.scaleToResize(allValues.width, allValues.height);
                return;
            }
            if (changedKey === 'locked') {
                this.canvasRef.handler.setObject({
                    lockMovementX: changedValue,
                    lockMovementY: changedValue,
                    hasControls: !changedValue,
                    hoverCursor: changedValue ? 'pointer' : 'move',
                    editable: !changedValue,
                    locked: changedValue,
                });
                return;
            }
            if (changedKey === 'file' || changedKey === 'src' || changedKey === 'code') {
                if (selectedItem.type === 'image') {
                    this.canvasRef.handler.setImageById(selectedItem.id, changedValue);
                } else if (selectedItem.superType === 'element') {
                    this.canvasRef.handler.elementHandler.setById(selectedItem.id, changedValue);
                }
                return;
            }
            if (changedKey === 'link') {
                const link = Object.assign({}, defaultOption.link, allValues.link);
                this.applyProperty(selectedItem, changedKey, link);
                return;
            }
            if (changedKey === 'tooltip') {
                const tooltip = Object.assign({}, defaultOption.tooltip, allValues.tooltip);
                this.applyProperty(selectedItem, changedKey, tooltip);
                return;
            }
            if (changedKey === 'animation') {
                const animation = Object.assign({}, defaultOption.animation, allValues.animation);
                this.applyProperty(selectedItem, changedKey, animation);
                return;
            }
            if (changedKey === 'icon') {
                const { unicode, styles } = changedValue[Object.keys(changedValue)[0]];
                const uni = parseInt(unicode, 16);
                if (styles[0] === 'brands') {
                    this.canvasRef.handler.set('fontFamily', 'Font Awesome 5 Brands');
                } else if (styles[0] === 'regular') {
                    this.canvasRef.handler.set('fontFamily', 'Font Awesome 5 Regular');
                } else {
                    this.canvasRef.handler.set('fontFamily', 'Font Awesome 5 Free');
                }
                this.canvasRef.handler.set('text', String.fromCodePoint(uni));
                this.canvasRef.handler.set('icon', changedValue);
                return;
            }
            if (changedKey === 'shadow') {
                const target = selectedItem && typeof selectedItem.setShadow === 'function'
                    ? selectedItem
                    : this.canvasRef.canvas.getActiveObject();
                if (target) {
                    const option = allValues.shadow && allValues.shadow.enabled
                        ? ('blur' in allValues.shadow ? allValues.shadow : {
                            enabled: true,
                            blur: 15,
                            offsetX: 10,
                            offsetY: 10,
                        })
                        : null;
                    target.setShadow(option);
                    if (target.group) {
                        target.group.dirty = true;
                    }
                    this.canvasRef.canvas.requestRenderAll();
                }
                return;
            }
            if (changedKey === 'fontWeight') {
                this.applyProperty(selectedItem, changedKey, changedValue ? 'bold' : 'normal');
                return;
            }
            if (changedKey === 'fontStyle') {
                this.applyProperty(selectedItem, changedKey, changedValue ? 'italic' : 'normal');
                return;
            }
            if (changedKey === 'textAlign') {
                this.applyProperty(selectedItem, changedKey, Object.keys(changedValue)[0]);
                return;
            }
            if (changedKey === 'trigger') {
                const trigger = Object.assign({}, defaultOption.trigger, allValues.trigger);
                this.applyProperty(selectedItem, changedKey, trigger);
                return;
            }
            if (changedKey === 'filters') {
                const filterKey = Object.keys(changedValue)[0];
                const filterValue = (allValues.filters && allValues.filters[filterKey]) || changedValue[filterKey];
                const slice = changedValue[filterKey];
                const enabled = typeof slice === 'boolean'
                    ? slice
                    : !!(filterValue && filterValue.enabled);
                const payload = this.filterPayload(filterKey, filterValue);
                this.filterImages(selectedItem).forEach((image) => {
                    this.canvasRef.handler.imageHandler.applyFilterByType(filterKey, enabled, payload, image);
                });
                return;
            }
            if (changedKey === 'chartOption') {
                try {
                    const sandbox = new SandBox();
                    const compiled = sandbox.compile(changedValue);
                    const { animations, styles } = this.state;
                    const chartOption = compiled(3, animations, styles, selectedItem.userProperty);
                    selectedItem.setChartOptionStr(changedValue);
                    this.canvasRef.handler.elementHandler.setById(selectedItem.id, chartOption);
                } catch (error) {
                    console.error(error);
                }
                return;
            }
            this.applyProperty(selectedItem, changedKey, changedValue);
        },
        onChangeWorkArea: (changedKey, changedValue, allValues) => {
            if (changedKey === 'layout') {
                this.canvasRef.handler.workareaHandler.setLayout(changedValue);
                return;
            }
            if (changedKey === 'file' || changedKey === 'src') {
                this.canvasRef.handler.workareaHandler.setImage(changedValue);
                return;
            }
            if (changedKey === 'width' || changedKey === 'height') {
                this.canvasRef.handler.originScaleToResize(this.canvasRef.handler.workarea, allValues.width, allValues.height);
                this.canvasRef.canvas.centerObject(this.canvasRef.handler.workarea);
                return;
            }
            this.canvasRef.handler.workarea.set(changedKey, changedValue);
            this.canvasRef.canvas.requestRenderAll();
        },
        onTooltip: (ref, target) => {
            const value = (Math.random() * 10) + 1;
            const { animations, styles } = this.state;
            // const { code } = target.trigger;
            // const compile = SandBox.compile(code);
            // const result = compile(value, animations, styles, target.userProperty);
            return (
                <div>
                    <div>
                        <div>
                            <Button>
                                {target.id}
                            </Button>
                        </div>
                        <Badge count={value} />
                    </div>
                </div>
            );
        },
        onClick: (canvas, target) => {
            const { link } = target;
            if (link.state === 'current') {
                document.location.href = link.url;
                return;
            }
            window.open(link.url);
        },
        onContext: (ref, event, target) => {
            if ((target && target.id === 'workarea') || !target) {
                const { layerX: left, layerY: top } = event;
                return (
                    <Menu>
                        <Menu.SubMenu key="add" style={{ width: 120 }} title={i18n.t('action.add')}>
                            {
                                this.transformList().map((item) => {
                                    const option = Object.assign({}, item.option, { left, top });
                                    const newItem = Object.assign({}, item, { option });
                                    return (
                                        <Menu.Item style={{ padding: 0 }} key={item.name}>
                                            {this.itemsRef.renderItem(newItem, false)}
                                        </Menu.Item>
                                    );
                                })
                            }
                        </Menu.SubMenu>
                    </Menu>
                );
            }
            if (target.type === 'activeSelection') {
                return (
                    <Menu>
                        <Menu.Item onClick={() => { this.canvasRef.handler.toGroup(); }}>
                            {i18n.t('action.object-group')}
                        </Menu.Item>
                        <Menu.Item onClick={() => { this.canvasRef.handler.duplicate(); }}>
                            {i18n.t('action.clone')}
                        </Menu.Item>
                        <Menu.Item onClick={() => { this.canvasRef.handler.remove(); }}>
                            {i18n.t('action.delete')}
                        </Menu.Item>
                    </Menu>
                );
            }
            if (target.type === 'group') {
                return (
                    <Menu>
                        <Menu.Item onClick={() => { this.canvasRef.handler.toActiveSelection(); }}>
                            {i18n.t('action.object-ungroup')}
                        </Menu.Item>
                        <Menu.Item onClick={() => { this.canvasRef.handler.duplicate(); }}>
                            {i18n.t('action.clone')}
                        </Menu.Item>
                        <Menu.Item onClick={() => { this.canvasRef.handler.remove(); }}>
                            {i18n.t('action.delete')}
                        </Menu.Item>
                    </Menu>
                );
            }
            return (
                <Menu>
                    <Menu.Item onClick={() => { this.canvasRef.handler.duplicateById(target.id); }}>
                        {i18n.t('action.clone')}
                    </Menu.Item>
                    <Menu.Item onClick={() => { this.canvasRef.handler.removeById(target.id); }}>
                        {i18n.t('action.delete')}
                    </Menu.Item>
                </Menu>
            );
        },
        onTransaction: (transaction) => {
            this.forceUpdate();
        },
    }

    handlers = {
        onChangePreview: (checked) => {
            this.setState({
                preview: typeof checked === 'object' ? false : checked,
            }, () => {
                if (this.state.preview) {
                    const data = this.canvasRef.handler.exportJSON().objects.map((obj) => {
                        if (obj.type === 'polygon') {
                            return {
                                ...obj,
                                angle: 0
                              };
                        }
                        if (obj.id && obj.type !== 'polyline') {
                            return obj;
                        }
                    });
                    // const data = this.canvasRef.handler.exportJSON().objects;
                    this.preview.canvasRef.handler.importJSON(data);
                    return;
                }
                this.preview.canvasRef.handler.clear();
            });
        },

        onProgress: (progress) => {
            this.setState({
                progress,
            });
        },
        onImport: (files) => {
            if (files) {
                this.showLoading(true);
                setTimeout(() => {
                    const reader = new FileReader();
                    reader.onprogress = (e) => {
                        if (e.lengthComputable) {                                            
                            const progress = parseInt(((e.loaded / e.total) * 100), 10);
                            this.handlers.onProgress(progress);
                        }
                    };
                    reader.onload = (e) => {
                        const { objects, animations, styles, dataSources } = JSON.parse(e.target.result);
                        this.setState({
                            animations,
                            styles,
                            dataSources,
                        });
                        if (objects) {
                            this.canvasRef.handler.clear(true);
                            const data = objects.filter((obj) => {
                                if (!obj.id) {
                                    return false;
                                }
                                return true;
                            });
                            this.canvasRef.handler.importJSON(JSON.stringify(data));
                        }
                    };
                    reader.onloadend = () => {
                        this.showLoading(false);
                    };
                    reader.onerror = () => {
                        this.showLoading(false);
                    };
                    reader.readAsText(files[0]);
                }, 500);
            }
        },
        onUpload: () => {
            const inputEl = document.createElement('input');
            inputEl.accept = '.json';
            inputEl.type = 'file';
            inputEl.hidden = true;
            inputEl.onchange = (e) => {
                this.handlers.onImport(e.target.files);
            };
            document.body.appendChild(inputEl); // required for firefox
            inputEl.click();
            inputEl.remove();
        },
        onDownload: () => {
            this.showLoading(true);
            const objects = this.canvasRef.handler.exportJSON().objects.filter((obj) => {
                if (!obj.id) {
                    return false;
                }
                return true;
            });
            const { animations, styles, dataSources } = this.state;
            const exportDatas = {
                objects,
                animations,
                styles,
                dataSources,
            };
            const anchorEl = document.createElement('a');
            anchorEl.href = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(exportDatas, null, '\t'))}`;
            anchorEl.download = `sample.json`;
            document.body.appendChild(anchorEl); // required for firefox
            setTimeout(() => {
                anchorEl.click();
                anchorEl.remove();
                this.showLoading(false);
            }, 2);
        },
        onChangeAnimations: (animations) => {
            if (!this.state.editing) {
                this.changeEditing(true);
            }
            this.setState({
                animations,
            });
        },
        onChangeStyles: (styles) => {
            if (!this.state.editing) {
                this.changeEditing(true);
            }
            this.setState({
                styles,
            });
        },
        onChangeDataSources: (dataSources) => {
            if (!this.state.editing) {
                this.changeEditing(true);
            }
            this.setState({
                dataSources,
            });
        },
        onSaveImage: () => {
            this.canvasRef.handler.saveCanvasImage();
        },
    }
  
    shortcutHandlers = {
        esc: () => {
            document.addEventListener('keydown', (e) => {
                if (e.keyCode === 27 && !this.props.imageProcessReducer.continueSecondStep) {
                    this.handlers.onChangePreview(false);
                }
            });
        },
    }

    transformList = () => {
        return Object.values(this.state.descriptors).reduce((prev, curr) => prev.concat(curr), []);
    }

    showLoading = (loading) => {
        this.setState({
            loading,
        });
    }

    changeEditing = (editing) => {
        this.setState({
            editing,
        });
    }
    
    componentDidUpdate(prevProps) {
        if ((this.props.stepCentromere && this.props.stepCentromere !== prevProps.stepCentromere) ) {
            this.triggerOnChange();
        }
    }

    triggerOnChange() {
        const event = new Event('change', { bubbles: true });
        const inputEl = document.createElement('input');
        inputEl.addEventListener('change', () => {
            this.handlers.onChangePreview(true);
        });
        inputEl.dispatchEvent(event);
    }

    onChangeCentromereContinue(data){
        if (data) {
            this.onChangeObjectsEditCentromere(data.objects);
            this.onChangeObjectsEditCentromereData(data);
            this.onChangeLoading(false);
        } else{
            this.onChangeLoading(false);
        }
    }

    onChangeCentromere(data){
        if (data) {
            this.onChangeObjectsEditCentromere(data.objects);
            this.onChangeObjectsEditCentromereData(data);
            this.setState({preview: true});
            this.onChangeLoading(false);
        } else{
            this.onChangeLoading(false);
        }
    }

    onChangeAreaProcess= (objects) => {
        if (objects) {
                this.showLoading(true);
                const data = objects.filter((obj) => {
                    if (!obj.id) {
                        return false;
                    }
                    return true;
                });
                const workArea = this.applyDarkTheme(data);
                this.canvasRef.handler.clear(true);
                this.canvasRef.handler.importJSON(JSON.stringify(workArea));
                this.showLoading(false);
        }else{
            this.showLoading(false);
            this.onChangeLoading(false)
        }
    }

    onChangeAreaProcessFinal= (objects) => {
        if (objects) {
                const data = objects.filter((obj) => {
                    if (!obj.id) {
                        return false;
                    }
                    return true;
                });
                const workArea = this.applyDarkTheme(data);
                this.canvasRef.handler.clear(true);
                this.canvasRef.handler.importJSON(JSON.stringify(workArea));
        }
    }

    onchangeIdeogram = (value) => {
        this.setState({ ideogram: value});
    }
    
    applyDarkTheme(objects) {
        const palette = editorPalette();
        return objects.map(obj => {
          if (obj.type === "image" && obj.id === "workarea") {
            return {
              ...obj,
              backgroundColor: palette.bg
            };
          }
      
          if (obj.type === "textbox") {
            const cleanedStyles = {};
        
            if (obj.styles && typeof obj.styles === 'object') {
              for (const line in obj.styles) {
                cleanedStyles[line] = {};
                for (const char in obj.styles[line]) {
                  cleanedStyles[line][char] = {
                    ...obj.styles[line][char],
                    fill: palette.text
                  };
                }
              }
            }
      
            return {
              ...obj,
              fill: palette.text,
              stroke: null,
              strokeWidth: 0,
              fontSize: Number(obj.fontSize) || 16,
              styles: cleanedStyles
            };
          }
      
          return obj;
        });
    }

    render() {
        const {
            preview,
            selectedItem,
            zoomRatio,
            loading,
            progress,
            animations,
            styles,
            dataSources,
            editing,
            descriptors,
        } = this.state;
        const {
            onAdd,
            onRemove,
            onSelect,
            onModified,
            onChange,
            onZoom,
            onTooltip,
            onClick,
            onContext,
            onTransaction,
        } = this.canvasHandlers;
        const {
            onChangePreview,
            onDownload,
            onUpload,
            onChangeAnimations,
            onChangeStyles,
            onChangeDataSources,
            onSaveImage,
        } = this.handlers;
        const action = (
            <React.Fragment>
                <CommonButton
                    className="rde-action-btn"
                    shape="circle"
                    icon="file-download"
                    disabled={!editing}
                    tooltipTitle={i18n.t('action.download')}
                    onClick={onDownload}
                    tooltipPlacement="bottomRight"
                />
                {
                    editing ? (
                        <Popconfirm
                            title=""
                            okText="OK"
                            cancelText={i18n.t('action.cancel')}
                            onConfirm={onUpload}
                            placement="bottomRight"
                            getPopupContainer={() => document.body}
                        >
                            <span style={{ display: 'inline-flex' }}>
                                <CommonButton
                                    className="rde-action-btn"
                                    shape="circle"
                                    icon="file-upload"
                                    tooltipTitle={i18n.t('action.upload')}
                                    tooltipPlacement="bottomRight"
                                />
                            </span>
                        </Popconfirm>
                    ) : (
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            icon="file-upload"
                            tooltipTitle={i18n.t('action.upload')}
                            tooltipPlacement="bottomRight"
                            onClick={onUpload}
                        />
                    )
                }
                <CommonButton
                    className="rde-action-btn"
                    shape="circle"
                    icon="image"
                    tooltipTitle={i18n.t('action.image-save')}
                    onClick={onSaveImage}
                    tooltipPlacement="bottomRight"
                />
            </React.Fragment>
        );
        const title = (
            <ImageMapTitle
                onLoadMessage={this.props.onLoadMessage || this.state.loading}
                onLoading={this.props.onLoading || this.state.loading}
                action={action}
                imageProcessReducer={this.props.imageProcessReducer}
            />
        );
        const content = (
            <div className="rde-editor">
                <div className="rde-editor-header-toolbar">
                    <ImageMapHeader 
                        ideogram={this.state.ideogram} 
                        onChangeMenu={this.props.onChangeMenu} 
                        onLoading={this.props.onLoading} 
                        onChangeLoading={this.props.onChangeLoading} 
                        canvasRef={this.canvasRef} 
                        selectedItem={selectedItem} 
                        showLoading={this.showLoading} 
                        onSelect={onSelect} 
                        onChangeMessage={this.props.onChangeMessage} 
                        onChangeCentromere={this.onChangeCentromere} 
                        onChangeCentromereContinue={this.onChangeCentromereContinue}
                        onChangeStepCentromere={this.props.onChangeStepCentromere} 
                        stepCentromere={this.props.stepCentromere} 
                        objectsEditCentromere={this.state.objectsEditCentromere} 
                        objectsEditCentromereData={this.state.objectsEditCentromereData} 
                        onChangeObjectsEditCentromere={this.onChangeObjectsEditCentromere} 
                        onChangeObjectsEditCentromereData={this.onChangeObjectsEditCentromereData}
                        onChangeAreaProcessFinal={this.onChangeAreaProcessFinal}
                    />
                    <div className="editor-status-pill">
                        {title}
                    </div>
                </div>
                <div className="rde-editor-workspace">
                {(
                    (
                        this.props.imageProcessReducer.workArea && 
                        this.props.imageProcessReducer.startedProcess &&
                        !this.props.imageProcessReducer.activeThirdStep
                    )
                ) && (
                    <ImageMapItems 
                        onLoading={this.props.onLoading} 
                        onChangeLoading={this.props.onChangeLoading}  
                        ref={(c) => { this.itemsRef = c; }}  
                        canvasRef={this.canvasRef} 
                        descriptors={descriptors}
                        ideogram={this.state.ideogram}
                        imageProcessReducer={this.props.imageProcessReducer}
                        activeThirdStep={false}
                    />
                )}
                {(
                    (
                        this.props.imageProcessReducer.workArea && 
                        this.props.imageProcessReducer.startedProcess &&
                        this.props.imageProcessReducer.activeThirdStep
                    )
                ) && (
                    <ImageMapItems 
                        onLoading={this.props.onLoading} 
                        onChangeLoading={this.props.onChangeLoading}  
                        ref={(c) => { this.itemsRef = c; }}  
                        canvasRef={this.canvasRef} 
                        descriptors={descriptors}
                        ideogram={this.state.ideogram}
                        imageProcessReducer={this.props.imageProcessReducer}
                        activeThirdStep={true}
                    />
                )}
                <div className="rde-editor-canvas-container">
                    <div
                        ref={(c) => { this.container = c; }}
                        className="rde-editor-canvas"
                    >
                        <Canvas
                            ref={(c) => { this.canvasRef = c; }}
                            minZoom={30}
                            defaultOption={defaultOption}
                            propertiesToInclude={propertiesToInclude}
                            onModified={onModified}
                            onAdd={onAdd}
                            onRemove={onRemove}
                            onSelect={onSelect}
                            onZoom={onZoom}
                            onTooltip={onTooltip}
                            onClick={onClick}
                            onContext={onContext}
                            onTransaction={onTransaction}
                            keyEvent={{
                                transaction: true,
                            }}
                        />
                        {!this.props.imageProcessReducer.workArea && !this.props.imageProcessReducer.startedProcess && (
                            <EditorEmptyCanvas />
                        )}
                    </div>
                    <div className="rde-editor-footer-toolbar">
                        <ImageMapFooterToolbar 
                            canvasRef={this.canvasRef} 
                            preview={preview} 
                            onChangePreview={onChangePreview} 
                            zoomRatio={zoomRatio} 
                        />
                    </div>
                </div>
                </div>
                <ImageMapConfigurations
                    canvasRef={this.canvasRef}
                    showLoading={this.showLoading} 
                    onChange={onChange}
                    selectedItem={selectedItem}
                    onSelectAllImages={this.onSelectAllImages}
                    onChangeAnimations={onChangeAnimations}
                    onChangeStyles={onChangeStyles}
                    onChangeDataSources={onChangeDataSources}
                    onChangeMessage={this.props.onChangeMessage} 
                    animations={animations}
                    styles={styles}
                    dataSources={dataSources}
                    imageProcessReducer={this.props.imageProcessReducer}
                />
                <ImageMapPreview 
                    ref={(c) => { this.preview = c; }} 
                    preview={preview} 
                    onChangePreview={onChangePreview}
                    onLoading={this.props.onLoading} 
                    onTooltip={onTooltip} 
                    onChangeLoading={this.props.onChangeLoading} 
                    onClick={onClick} 
                    centromereActive={this.props.stepCentromere} 
                    onChangeCentromere={this.onChangeCentromere} 
                    ideogram={this.state.ideogram} 
                    onchangeIdeogram={this.onchangeIdeogram} 
                    onChangeAreaProcess={this.onChangeAreaProcess} 
                    objectsEditCentromere={this.state.objectsEditCentromere} 
                    objectsEditCentromereData={this.state.objectsEditCentromereData} 
                    onChangeObjectsEditCentromere={this.onChangeObjectsEditCentromere} 
                    onChangeObjectsEditCentromereData={this.onChangeObjectsEditCentromereData} 
                    onChangeMessage={this.props.onChangeMessage} 
                    onChangeStepCentromere={this.props.onChangeStepCentromere}
                    imageProcessReducer={this.props.imageProcessReducer}
                    onChangeAreaProcessFinal={this.onChangeAreaProcessFinal}
                    zoomRatio={zoomRatio} 
                />
            </div>
        );
        return (
            <Container
                content={content}
                loading={loading}
                className=""
            />
        );
    }
}

const mapStateToProps = (state) => ({
    value: state.value,
    imageProcessReducer: state.imageProcessReducer,
});

export default connect(mapStateToProps)(ImageMapEditor);

