import React, { Component, useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import PropTypes from 'prop-types';
import i18n from 'i18next';
import { injectIntl } from 'react-intl';

import { FlexBox, FlexItem } from '../../flex';
import ImageMapList from '../ImageMapList';
import { CommonButton } from '../../common';
import Icon from '../../icon/Icon';
import Button from 'react-bootstrap/Button'
import { useDispatch, useSelector } from 'react-redux';
import { connect } from 'react-redux';

import ModalCentromere from "../ModalCentromere";
import ModalMessageImage from "./ModalMessageImage";
import ModalStart from '../ModalStart';
import ModalChoose from '../ModalChoose';
import { segmentation } from "../../../../services/segmentation-service";
import { update, getById } from "../../../../services/kariotype-service";
import { isDarkTheme } from '../../../../helpers/Utils';

function LoadModalStart(props) {
    const dispatch = useDispatch();
    const imageProcessReducer = useSelector((state) => state.imageProcessReducer);

    const [activeModal, setActiveModal] = useState(false);
    const [modalImage, setModalImage] = useState(false);

    useEffect(() => {
        if (!imageProcessReducer.workArea && !imageProcessReducer.startedProcess && imageProcessReducer.activeFirstStep) {
            setModalImage(true);
        } else if (imageProcessReducer.workArea && !imageProcessReducer.startedProcess && imageProcessReducer.activeFirstStep) {
            setActiveModal(true);
        }
    }, [imageProcessReducer.activeFirstStep]);

    const handleClose = () => {
        dispatch({ type: 'ACTIVE_FIRST_STEP', activeFirstStep: false });
        setActiveModal(false);
        setModalImage(false);
    }

    return (
        <>
            { activeModal && <ModalStart onSegmentation={props.onSegmentation} handleClose={handleClose} showModal={activeModal}/>}
            { modalImage && (<ModalMessageImage handleClose={handleClose} showModal={modalImage}  />)}
        </>
    );
}

class ImageMapHeaderToolbar extends Component {
    static propTypes = {
        onLoading: PropTypes.bool,
        onChangeLoading: PropTypes.func,
        canvasRef: PropTypes.any,
        showLoading: PropTypes.bool,
        selectedItem: PropTypes.object,
        onChangeMessage: PropTypes.func,
        onChangeStepCentromere: PropTypes.func,
        stepCentromere: PropTypes.bool,
        onChangeMenu: PropTypes.func,
    }
  
    state = {
        showModal: false,
        showModalConfig: false,
        nextStep: false,
        showModalChoose: false,
        segmenteds: [],
        segmentedSelected: 1,
        propertiesId: null,
        stopPolling: false,
        isPollingActive: false,
        callsError: 0,
        canvasListOpen: false,
    }
   
    fetchData = this.fetchData.bind(this);
    interval = null;

    handleClose = () => {
        this.setState({
            showModal: false
        })
    };

    componentDidMount(prevProps) {
        if (!this.props.workArea) {
            this.props.onChangeMessage(
                this.props.intl.formatMessage({ id: 'kariotype.message-import-image' })
            );
        }
        if (this.props.workArea) {
            this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.continue-mount-start' }));
            this.props.showLoading(false);
            this.props.onChangeLoading(false);
            setTimeout(() => {
                const handler = this.props.canvasRef?.handler;
                if (!handler || !this.props.workArea?.objects) {
                    this.props.showLoading(false);
                    this.props.onChangeLoading(false);
                    return;
                }
                handler.clear(true);
                handler.importJSON(JSON.stringify(this.props.workArea.objects));
                this.props.showLoading(false);
                this.props.onChangeLoading(false);
            }, 500);
        }
        if (this.props.imageProcessReducer.startedProcess) {
            this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.next-step' }));

            if (!this.props.imageProcessReducer.activeFirstStep) {
                this.props.showLoading(true);
                this.props.onChangeLoading(true);
                this.handleContinueSegmentation();
            }

            if (this.props.imageProcessReducer.continueSecondStep) {
                this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.verifying-stop' }));
            
                const work_area = { ...this.props.workArea }
                work_area.objects = this.props.workArea.objects.filter((item) => item.type !== 'image');
                this.props.showLoading(true);
                this.props.onChangeLoading(true);
                this.props.dispatch({ type: 'ACTIVE_PRE_THIRD_STEP', activePreThirdStep: true });
                setTimeout(() => {
                    this.onChangeNextStep();
                    this.props.showLoading(false);
                    this.props.onChangeLoading(false);
                    this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.adjustment-localization' }));
                    this.props.onChangeCentromereContinue(work_area);
                }, 1000);
            }

            if (this.props.imageProcessReducer.activeThirdStep && this.props.imageProcessReducer.continueThirdStep) {
                this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.finisching-kario' }));
                this.props.onChangeLoading(true);
                this.setState({ isPollingActive: true });
                this.startPolling();
            }

            if (this.props.imageProcessReducer.activeThirdStep && !this.props.imageProcessReducer.continueThirdStep) {
                this.props.onChangeMessage(
                    this.props.intl.formatMessage({ id: 'kariotype.kario-end' })
                );
            }

            this.setState({ nextStep: true });
        }
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevProps.intl.locale !== this.props.intl.locale
            && !this.props.workArea
            && !this.props.imageProcessReducer.startedProcess) {
            this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.message-import-image' }));
        }
        if (
          prevProps.imageProcessReducer.continueThirdStep !== this.props.imageProcessReducer.continueThirdStep &&
          this.props.imageProcessReducer.continueThirdStep
        ) {
            this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.finishing-mount' }));
            this.props.onChangeLoading(true);
            this.setState({ isPollingActive: true, stopPolling: false }, this.startPolling);
        }
     
        if (
            prevState.stopPolling !== this.state.stopPolling &&
            this.state.stopPolling
        ) {
          this.setState({ isPollingActive: false, stopPolling: true }, this.stopPolling);
        }

        if (
            prevProps.imageProcessReducer.updateCanvaTime !== this.props.imageProcessReducer.updateCanvaTime
        ) {
            this.onChangeCanvaUpdate();
        }
    }

    componentWillUnmount() {
        this.stopPolling();
    }

    handleContinueSegmentation = async () => {
        this.props.onChangeLoading(true);
        await this.onSegmentation(this.props.imageProcessReducer.imageMetafase.id);
    }

    startPolling() {
        if (!this.interval) {
          this.fetchData();
          this.interval = setInterval(this.fetchData, 17000);
        }
    }
    
    stopPolling() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    async fetchData() {
        try {
          const { stopPolling, isPollingActive } = this.state;
    
          if (!isPollingActive || stopPolling) return;
    
          this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.finishing-mount' }));
          this.props.onChangeLoading(true);
    
          const response = await getById(this.props.imageProcessReducer.imageMetafase.id);
          const kario = response.data.data;
    
          const hasUnprocessedItems = kario?.chromosomes
            ? kario.chromosomes.some(
                (item) =>
                  item.status_preclassification !== "PROCESSED" ||
                  item.status_centromere !== "PROCESSED"
              )
            : true;
    
          if (kario.canva.objects.length > 0) {
            this.props.onChangeAreaProcessFinal(kario.canva.objects);
            this.props.dispatch({ type: "WORK_AREA", workArea: kario.canva });
          }
    
          if (!hasUnprocessedItems) {
            this.setState({ stopPolling: true, isPollingActive: false });
            this.props.onChangeMessage(
                this.props.intl.formatMessage({ id: 'kariotype.kario-end' })
            );
            this.props.onChangeLoading(false);
            if (kario.ideogram) {
                this.props.dispatch({ type: 'IDEOGRAM_DATA', ideogram_data: kario.ideogram });
              }
          }
        } catch (error) {
            this.setState({ callsError: this.state.callsError +1 })
            if (this.state.calls >= 3) {
                this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.ocorred-error' }));
                this.props.onChangeLoading(false);
                this.setState({ stopPolling: true, isPollingActive: false });
            } 
        }
    }

    onChangeNextStep = () => {
        this.props.onChangeStepCentromere(true);
    }

    onChangeCentromereUpdate = (data) => {
        this.props.dispatch({ type: 'ACTIVE_PRE_THIRD_STEP', activePreThirdStep: true });
        this.props.onChangeCentromere(data);
    }

    onChangeAreaProcess= (objects) => {
        if (objects) {
            this.props.dispatch({ type: 'STARTED_PROCESS', startedProcess: true });
            this.props.showLoading(true);
            const selectedObjects = objects.map((obj) => ({
                ...obj,
                selected: true,
            }));
       
            const data = selectedObjects.filter((obj) => {
                if (!obj.id) {
                    return false;
                }
                return true;
            });
            this.props.dispatch({ type: 'WORK_AREA', workArea: data });
            this.props.canvasRef.handler.clear(true);
            this.props.canvasRef.handler.importJSON(JSON.stringify(data));
            this.props.showLoading(false);
            this.props.onChangeLoading(false)
            this.setState({ nextStep: true })
        
        }else{
            this.props.showLoading(false);
            this.props.onChangeLoading(false)
        }
    }

    handleMessageErrorImage = () => {
        this.setState({
            showModal: true
        })
    }

    handleErroSegmentation = () => {
        this.props.dispatch({ type: 'ACTIVE_FIRST_STEP', activeFirstStep: false });
        
    }

    handleUpdateMetafaseIdAfterSegmentation = (id) => {
        const currentUrl = window.location.href;
        const urlObj = new URL(currentUrl);
  
        urlObj.searchParams.set('e', id);
        History.prototype.pushState.call(window.history, {}, '', urlObj);

        this.handlePropertiesData(id)
        const data = this.props.imageProcessReducer.imageMetafase;
        this.props.dispatch({ type: 'IMAGE_METAFASE', imageMetafase: { ...data, id } });
    }

    onSegmentation = async (id=null) => {
        this.props.onChangeLoading(true);
        if (this.state.segmenteds.length === 0) {
            this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.we-localizing' }));
        }
        
        const objects = id ? this.props.workArea.objects : this.props.canvasRef.handler.exportJSON().objects.filter((obj) => {
            if (!obj.id) {
                return false;
            }
            return true;
        });

        const objectImage = objects.find((item) => item.type === 'image');

        const properties = {
            id: this.state.propertiesId ? this.state.propertiesId : id ? id : null,
            name: this.props.imageProcessReducer.name,
            description: this.props.imageProcessReducer.description,
            tags: this.props.imageProcessReducer.tags,
            field_of_view: this.props.imageProcessReducer.fieldOfView,
            image_resolution: this.props.imageProcessReducer.imageResolution,
            top: objectImage.top,
            left: objectImage.left,
            width: objectImage.width,
            height: objectImage.height,
            folder_id: this.props.imageProcessReducer.imageMetafase.folderId,
            specie_id: this.props.imageProcessReducer.imageMetafase.specieId,
            address_id: this.props.imageProcessReducer.imageMetafase.addressId,
            specie_type: this.props.imageProcessReducer.specieType,
            ordenation_type: this.props.imageProcessReducer.ordenationType,
        }

        if (this.state.segmenteds.length === 0 && !this.state.showModalChoose) {
            this.segmentedCount = 0;
        }
        const qtd = this.segmentedCount || 0;
        const block_value = qtd === 0 ? 47 : (qtd === 1 ? 23 : 75);
        
        if (this.state.segmenteds.length === 0 && !this.state.showModalChoose) {
            this.handleModalChoose(true);
        }

        const hardProcess=false;
        await segmentation(
            objects,
            block_value,
            hardProcess,
            properties,
            this.props.onChangeLoading,
            this.handleListSegmenteds,
            this.handleModalChoose,
            this.handleMessageErrorImage,
            this.handleErroSegmentation,
            this.handleUpdateMetafaseIdAfterSegmentation,
        );
    }

    handleListSegmenteds = (value, id) => {
        const data = value.filter((obj) => {
            if (!obj.id) {
                return false;
            }
            return true;
        });
        this.setState((prevState) => ({
            segmenteds: [...prevState.segmenteds, data]
        }));
        this.segmentedCount = (this.segmentedCount || 0) + 1;
        if (this.segmentedCount < 3) {
            this.onSegmentation(id);
        }
    };

    onSegmentationTries = async (block_value, hardProcess=false) => {
        const objects = this.props.canvasRef.handler.exportJSON().objects.filter((obj) => {
            if (!obj.id) {
                return false;
            }
            return true;
        });

        const objectImage = objects.find((item) => item.type === 'image');

        const properties = {
            id: this.state.propertiesId ? this.state.propertiesId : this.props.imageProcessReducer?.imageMetafase.id ? this.props.imageProcessReducer.imageMetafase.id : null,
            name: this.props.imageProcessReducer.name,
            description: this.props.imageProcessReducer.description,
            tags: this.props.imageProcessReducer.tags,
            field_of_view: this.props.imageProcessReducer.fieldOfView,
            image_resolution: this.props.imageProcessReducer.imageResolution,
            top: objectImage.top,
            left: objectImage.left,
            width: objectImage.width,
            height: objectImage.height,
            folder_id: this.props.imageProcessReducer.imageMetafase.folderId,
            specie_id: this.props.imageProcessReducer.imageMetafase.specieId,
            address_id: this.props.imageProcessReducer.imageMetafase.addressId,
            specie_type: this.props.imageProcessReducer.specieType,
            ordenation_type: this.props.imageProcessReducer.ordenationType,
        }

        this.props.onChangeLoading(true);
        await segmentation(
            objects,
            block_value,
            hardProcess,
            properties,
            this.props.onChangeLoading,
            this.handleListSegmentedsByTries,
            this.handleMessageErrorImage,
            this.handleErroSegmentation,
            this.handlePropertiesData,
        );
    }

    handleListSegmentedsByTries = (value, id) => {
        const data = value.filter((obj) => {
            if (!obj.id) {
                return false;
            }
            return true;
        });
 
        this.setState((prevState) => ({
            segmenteds: [...prevState.segmenteds, data]
        }));
        
    };

    handleSegmentedSelected = async (value, thresholdValue) => {
        this.setState({
            segmentedSelected: value
        })
        const data = this.props.imageProcessReducer.imageMetafase;
        this.props.dispatch({ type: 'IMAGE_METAFASE', imageMetafase: { ...data, block_threshold: thresholdValue } });
    };

    handleModalChoose = () => {
        this.setState({
            showModalChoose: !this.state.showModalChoose
        })
    };

    handleModalChooseNextStep = async () => {
        if (this.state.segmentedSelected) {
            this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.verify-and-continue' }));
            this.onChangeAreaProcess(
                this.state.segmenteds[this.state.segmentedSelected - 1]
            );
            this.props.onChangeLoading(false);
            this.setState({
                showModalChoose: false
            })
     
            const data = this.state.segmenteds[this.state.segmentedSelected - 1]
            await update(this.props.imageProcessReducer.imageMetafase.id, {
                segmented_automatic: data
            })
        }
    };

    handlePropertiesData = (value) => {
        this.setState({
            propertiesId: value
        })
    };

    onChangeCanvaUpdate = async () => {
        this.props.onChangeLoading(true);
        this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.update-mounted' }));  
        const objects = this.props.canvasRef.handler.exportJSON().objects.filter((obj) => {
            if (!obj.id) {
                return false;
            }
            if (obj.type === 'polyline') {
                return false;
            }
            return true;
        });
        
        try {
            await update(this.props.imageProcessReducer.imageMetafase.id, {
                canva: { objects }
            });
        } catch (e) {}
        
        this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.kario-end' }));
        this.props.onChangeLoading(false);
    }

    render() {
        const { canvasRef, selectedItem } = this.props;
        const isCropping = canvasRef?.handler?.interactionMode === 'crop';
        const cropHandler = canvasRef?.handler?.cropHandler;
        return (
            <FlexBox className="rde-editor-header-toolbar-container" flex="1">
                <FlexItem className={`rde-canvas-toolbar rde-canvas-toolbar-list${this.state.canvasListOpen ? ' open' : ''}`}>
                    <CommonButton
                        className="rde-action-btn"
                        shape="circle"
                        icon="layer-group"
                        tooltipTitle={i18n.t('action.canvas-list')}
                        onClick={() => this.setState((state) => ({ canvasListOpen: !state.canvasListOpen }))}
                    />
                    <div className="rde-canvas-list">
                        <ImageMapList canvasRef={canvasRef} selectedItem={selectedItem} />
                    </div>
                </FlexItem>
                {this.props.imageProcessReducer.activeThirdStep && (
                    <>
                    <FlexItem className="rde-canvas-toolbar rde-canvas-toolbar-alignment">
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.bringForward()}
                            icon="angle-up"
                            tooltipTitle={i18n.t('action.bring-forward')}
                        />
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.sendBackwards()}
                            icon="angle-down"
                            tooltipTitle={i18n.t('action.send-backwards')}
                        />
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.bringToFront()}
                            icon="angle-double-up"
                            tooltipTitle={i18n.t('action.bring-to-front')}
                        />
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.sendToBack()}
                            icon="angle-double-down"
                            tooltipTitle={i18n.t('action.send-to-back')}
                        />
                    </FlexItem>
                    <FlexItem className="rde-canvas-toolbar rde-canvas-toolbar-alignment">
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.alignmentHandler.left()}
                            icon="align-left"
                            tooltipTitle={i18n.t('action.align-left')}
                        />
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.alignmentHandler.center()}
                            icon="align-center"
                            tooltipTitle={i18n.t('action.align-center')}
                        />
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.alignmentHandler.right()}
                            icon="align-right"
                            tooltipTitle={i18n.t('action.align-right')}
                        />
                    </FlexItem>
                    <FlexItem className="rde-canvas-toolbar rde-canvas-toolbar-group">
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.toGroup()}
                            icon="object-group"
                            tooltipTitle={i18n.t('action.object-group')}
                        />
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.toActiveSelection()}
                            icon="object-ungroup"
                            tooltipTitle={i18n.t('action.object-ungroup')}
                        />
                    </FlexItem>
                    <FlexItem className="rde-canvas-toolbar rde-canvas-toolbar-crop">
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={!cropHandler?.validType()}
                            onClick={() => canvasRef?.handler?.cropHandler?.start()}
                            icon="crop"
                            tooltipTitle={i18n.t('action.crop')}
                        />
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={!cropHandler?.cropRect}
                            onClick={() => canvasRef?.handler?.cropHandler?.finish()}
                            icon="check"
                            tooltipTitle={i18n.t('action.crop-save')}
                        />
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={!cropHandler?.cropRect}
                            onClick={() => canvasRef?.handler?.cropHandler?.cancel()}
                            icon="times"
                            tooltipTitle={i18n.t('action.crop-cancel')}
                        />
                    </FlexItem>
                </>
                )}
                <FlexItem className="rde-canvas-toolbar rde-canvas-toolbar-operation">
                    { this.props.ideogram && (
                        <CommonButton
                            className="rde-action-btn"
                            shape="circle"
                            disabled={isCropping}
                            onClick={() => canvasRef.handler.saveImage()}
                            icon="image"
                            tooltipTitle={i18n.t('action.image-save')}
                        />
                    )}
                    <CommonButton
                        className="rde-action-btn"
                        shape="circle"
                        disabled={isCropping}
                        onClick={() => canvasRef.handler.duplicate()}
                        icon="clone"
                        tooltipTitle={i18n.t('action.clone')}
                    />
                    <CommonButton
                        className="rde-action-btn"
                        shape="circle"
                        disabled={isCropping}
                        onClick={() => canvasRef.handler.remove()}
                        icon="trash"
                        tooltipTitle={i18n.t('action.delete')}
                    />
                </FlexItem>
                
                <FlexItem style={{ marginLeft: 30, paddingTop: 3 }} >
                    {/*
                    <CommonButton
                        className="rde-action-btn"
                        shape="circle"
                        disabled={isCropping}
                        onClick={() => canvasRef.handler.saveImage()}
                        icon="play"
                        style={{ fontSize: 17, color: 'green' }}
                        tooltipTitle={i18n.t('action.automatic')}
                    />
                    <CommonButton
                        className="rde-action-btn"
                        shape="circle"
                        disabled={isCropping}
                        onClick={() => this.onSegmentation()}
                        icon="play-circle"
                        style={{ fontSize: 20, color: 'green' }}
                        tooltipTitle={i18n.t('action.semi-automatic')}
                    />
                    */}
                </FlexItem>
                <FlexItem className="rde-canvas-toolbar rde-canvas-toolbar-history">
                    {this.state.nextStep && <ModalCentromere 
                        ideogram={this.props.ideogram} 
                        onChangeMenu={this.props.onChangeMenu} 
                        onChangeMessage={this.props.onChangeMessage} 
                        onChangeLoading={this.props.onChangeLoading} 
                        canvasRef={this.props.canvasRef} 
                        onChangeCentromereUpdate={this.onChangeCentromereUpdate} 
                        onChangeNextStep={this.onChangeNextStep}
                    />}
                    { this.state.showModalChoose && <ModalChoose 
                        handleModalChooseNextStep={this.handleModalChooseNextStep} 
                        showModal={this.state.showModalChoose} 
                        segmenteds={this.state.segmenteds.map((obj) => {
                            if ((obj.type === 'polygon' || obj.type === 'polyline') && obj.tooltip) {
                                return {
                                    ...obj,
                                    tooltip: {
                                        ...obj.tooltip,
                                        enabled: false,
                                    },
                                };
                            }
                            return obj;
                        })} 
                        onSegmentationTries={this.onSegmentationTries} 
                        handleSegmentedSelected={this.handleSegmentedSelected}
                        selected={this.state.selected}
                    />}
                    <LoadModalStart onSegmentation={this.onSegmentation} />
                    {/* <CommonButton
                        className="rde-action-btn"
                        onClick={() => this.resetCanvas()}
                    >
                        <Icon name="window-restore" style={{ marginRight: 8 }} />
                        Clear
                    </CommonButton> */}
                    <CommonButton
                        className="rde-action-btn"
                        disabled={isCropping || !(canvasRef?.handler?.transactionHandler?.undos?.length)}
                        onClick={() => canvasRef?.handler?.transactionHandler?.undo?.()}
                    >
                        <Icon name="undo-alt"/>
                        {this.props.intl.formatMessage({ id: 'kariotype.undo' })}
                    </CommonButton>
                    <CommonButton
                        className="rde-action-btn"
                        disabled={isCropping || !(canvasRef?.handler?.transactionHandler?.redos?.length)}
                        onClick={() => canvasRef?.handler?.transactionHandler?.redo?.()}
                    >
                        {this.props.intl.formatMessage({ id: 'kariotype.redo' })}
                        <Icon name="redo-alt"/>
                    </CommonButton>
                </FlexItem>
            </FlexBox>
        );
    }
}

const mapStateToProps = (state) => ({
    workArea: state.imageProcessReducer.workArea,
    imageProcessReducer: state.imageProcessReducer,

});

export default connect(mapStateToProps)(injectIntl(ImageMapHeaderToolbar));
