import React, { useEffect, Component, useState, useCallback, useRef } from 'react';
import PropTypes from 'prop-types';
import { Button } from 'antd';
import classnames from 'classnames';
import { makeStyles } from '@material-ui/core/styles';
import { useNavigate } from 'react-router-dom';
import { Pagination, PaginationItem, PaginationLink } from "reactstrap";
import { Grid, CircularProgress, Paper } from "@material-ui/core";
import { useIntl } from 'react-intl';
import { ReloadOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';

import ImageMapFooterToolbar from './ImageMapFooterToolbar';
import Icon from '../icon/Icon';
import Canvas from '../canvas/Canvas';
import CanvasCentromere from '../canvas/CanvasCentromere';
import { preClassify, classify } from '../../../services/classification-service';
import { getById } from '../../../services/kariotype-service';
import { isDarkTheme } from '../../../helpers/Utils';

const ScrollableContainer = styled.div`
  position: absolute;
  top: 49px;
  right: 0;
  bottom: 0;
  width: 70%;
  height: auto;
  overflow-y: scroll;
  overflow-x: hidden;
  padding-bottom: 160px;
  box-sizing: border-box;

  /* Estilos do scroll */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: var(--editor-well);
  }

  &::-webkit-scrollbar-thumb {
    background-color: #888;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
`;

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
    },
    paper: {
        height: 300,
    },
    control: {
        width: '100%',
        bottom: 0,
        padding: 0,
    },
    fixedButton: {
        position: 'relative',
        width: '45%',
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        marginBottom: theme.spacing(2),
        padding: theme.spacing(2),
        border: '1px solid #ddd',
        borderRadius: '8px',
    },
    cardChecked: {
        display: 'flex',
        flexDirection: 'column',
        marginBottom: theme.spacing(2),
        padding: theme.spacing(2),
        border: '1px solid #E6721F',
        boxShadow: '0px 4px 6px rgba(230, 114, 31, 0.6)',
        borderRadius: '8px',
    },
    skeleton: {
        background: `linear-gradient(90deg, ${theme.palette.grey[200]} 25%, ${theme.palette.grey[300]} 50%, ${theme.palette.grey[200]} 75%)`,
        backgroundSize: '200% 100%',
        animation: `$skeleton-loading 1.5s infinite`,
        borderRadius: '4px',
    },
    '@keyframes skeleton-loading': {
        '0%': {
            backgroundPosition: '200% 0',
        },
        '100%': {
            backgroundPosition: '-200% 0',
        },
    },
    buttonWrapper: {
        position: 'relative',
        display: 'flex',
        justifyContent: 'left',
        marginTop: theme.spacing(2),
    },
    buttonProgress: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginTop: -12,
        marginLeft: -12,
    },
}));

const ChromosomeCardData = ({ dataCard, isLoadingCardData, objects, objectsEditCentromereData }) => {
    const intl = useIntl();
    const dispatch = useDispatch();
    const imageProcessReducer = useSelector((state) => state.imageProcessReducer);

    const classes = useStyles();
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState(null);
    const [loadingButton, setLoadingButton] = useState(false);
    const [auxRotation, setAuxRotation] = useState(0);

    useEffect(() => {
        if (dataCard && dataCard.chromosomes_class) {
            setData({
                id: dataCard.id,
                size: dataCard.size_chromosome,
                upperChromatide: dataCard.upper_chromatide,
                lowerChromatide: dataCard.lower_chromatide,
                class: dataCard.chromosomes_class,
                checked: dataCard.checked,
                empty: dataCard.empty
            });
        }
        setIsLoading((!isLoadingCardData && dataCard && dataCard.chromosomes_class) ? false : true);
    }, [dataCard, isLoadingCardData]);

    const handleCardDataItem = (data) => {
        const newData = data.find((item)=> item.id === dataCard.id);
        setData({
            id: newData.id,
            size: newData.size_chromosome,
            upperChromatide: newData.upper_chromatide,
            lowerChromatide: newData.lower_chromatide,
            class: newData.chromosomes_class,
            checked: newData.checked,
            empty: newData.empty
        })
        setLoadingButton(false);
    };

    const handleLoadTitle = (value) => {
        const newValue = value;
    }

    const onChangePreClassifierIndividual = async () => {
        const properties = {
            id: imageProcessReducer.imageMetafase.id,
            field_of_view: imageProcessReducer.fieldOfView,
            image_resolution: imageProcessReducer.imageResolution,
        }
 
        let payload = objects[0];
        const objFiltered = objectsEditCentromereData.find((item) => item.id == objects[0].id)
        if (objFiltered.centromere) {
            payload = { ...payload, centromere: objFiltered.centromere }
        }
        if (objFiltered.rotation) {
            payload = { ...payload, rotation: { angle: auxRotation.angle != objFiltered.rotation.angle ? objFiltered.rotation.angle : 0 } }
            setAuxRotation(objFiltered.rotation);
        }

        const res = await preClassify(
            [payload],
            properties,
            setLoadingButton,
            handleCardDataItem,
            handleLoadTitle,
            handleErrorPreClassification,
            handleLoadTitle
        );
        dispatch({ type: 'ACTIVE_PRE_THIRD_STEP', activePreThirdStep: true });
        return res;
    };

    const handleRecalculate = () => {
        setLoadingButton(true);
        onChangePreClassifierIndividual()
    };

    const handleErrorPreClassification = () => {
        return
    }

    return (
        <div className={data?.checked ? classes.cardChecked : classes.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span>{loadingButton || isLoading ? <div className={classes.skeleton} style={{ width: '50px', height: '16px' }} /> : `ID: ${data.id}`}</span>
                <span>{loadingButton || isLoading ? <div className={classes.skeleton} style={{ width: '100px', height: '16px' }} /> : `Upper: ${data.upperChromatide}px`}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span>{loadingButton || isLoading ? <div className={classes.skeleton} style={{ width: '50px', height: '16px' }} /> : `Size: ${data.size}px`}</span>
                <span>{loadingButton || isLoading ? <div className={classes.skeleton} style={{ width: '100px', height: '16px' }} /> : `Lower: ${data.lowerChromatide}px`}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span>{loadingButton || isLoading ? <div className={classes.skeleton} style={{ width: '50px', height: '16px' }} /> : `Class: ${data.class}`}</span>
            </div>

            {/* {isLoading ? <div className={classes.skeleton} style={{ marginTop: 1, width: '50px', height: '16px' }} /> : <ChromosomeTypeSelector classChromosome={data.chromosomes_class} />} */}

            {isLoading ? <div className={classes.skeleton} /> :
                <div className={classes.buttonWrapper}>
                    <Button
                        type="default"
                        onClick={(e) => handleRecalculate()}
                        disabled={loadingButton}
                        style={{ display: 'flex', alignItems: 'center', background: isDarkTheme() === true ? '#2d2c2b' : '#FFFFFF', color: isDarkTheme() === true ? '#7A7C7D' : '#2d2c2b' }}
                    >
                        {loadingButton && <CircularProgress size={20} className={classes.buttonProgress} />}
                        {!loadingButton && <ReloadOutlined style={{ marginRight: 6, fontSize: '16px', verticalAlign: 'middle' }} />}
                        {!loadingButton && intl.messages['kariotype.button-centromere-update']}
                    </Button>
                </div>
            }
        </div>
    );
};

function CentromereAdjust(props) {
    const intl = useIntl();
    const navigate = useNavigate();
    const classes = useStyles();
    const dispatch = useDispatch();
    const imageProcessReducer = useSelector((state) => state.imageProcessReducer);

    const [isLoadingCardData, setIsLoadingCardData] = useState(true);
    const [cardData, setCardData] = useState(null);
    const [currentPage, setCurrentPage] = useState(() => {
        const page = parseInt(new URLSearchParams(window.location.search).get('p'), 1);
        return Number.isNaN(page) ? 1 : page;
      });
    const [isLoadingPage, setIsLoadingPage] = useState(true);
    const [paginatedObjects, setPaginatedObjects] = useState([]);
    const [loadedPage, setLoadedPage] = useState(false);
    const [stopPolling, setStopPolling] = useState(false);
    const [isPollingActive, setIsPollingActive] = useState(false);
    const [ objectsClassified, setObjectsClassified ] = useState([]);
    const itemsPerPage = 6;

    useEffect(() => {
        if (props.objectsEditCentromere && props.objectsEditCentromere.length > 0) {
            const page = getQueryParam('p');
            addIdentifyToCurrentPath(page ? parseInt(page) : 1);
            fetchPageDataFirstPage(page ? parseInt(page) : 1);
            setCurrentPage(page ? parseInt(page) : 1);
        }
        if (imageProcessReducer.continueSecondStep && !imageProcessReducer.continueThirdStep) {
            handleCardData(imageProcessReducer.workArea.objects);
            props.onChangeMessage(intl.messages['kariotype.message-loaded-pre-classification'])
            props.onChangeLoading(false);
            setIsLoadingCardData(false);
        }
    }, [props.objectsEditCentromere]);

    useEffect(() => {
        if (loadedPage) {
            const page = getQueryParam('p');
            fetchPageData(page ? page : currentPage);
        }
    }, [currentPage]);

    const fetchPageData = async (page) => {
        setIsLoadingPage(true);
        const offset = (page - 1) * itemsPerPage;

        getById(imageProcessReducer.imageMetafase.id, page)
            .then((res) => {
                return res.data;
            })
            .then((data) => {
                const kario = data.data;

                const objs = kario.work_area.objects.filter((item) => item.type !== 'image');
                const pageData = objs.slice(offset, offset + itemsPerPage);

                if (pageData && pageData.length > 0) {
                    handleCardData(pageData)
                    setPaginatedObjects(pageData);
                } else {
                    setPaginatedObjects([]);
                }
                setIsLoadingPage(false);
            })
            .catch((error) => {
                setIsLoadingPage(false);
            });
 
    };

    const getQueryParam = (param) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(param);
    };

    const addIdentifyToCurrentPath = (value) => {
        const url = new URL(window.location.href);
        url.searchParams.set('p', value);
        History.prototype.replaceState.call(window.history, null, '', url.toString());
    }
    
    const fetchPageDataFirstPage = async (page) => {
        setIsLoadingPage(true);
        const offset = (page - 1) * itemsPerPage;

        setTimeout(() => {
            const objList = props.objectsEditCentromere;
            const pageData = objList.slice(offset, offset + itemsPerPage);

            if (pageData && pageData.length > 0) {
                setPaginatedObjects(pageData);
            } else {
                setPaginatedObjects([]);
            }
            setLoadedPage(true);
            setIsLoadingPage(false);
        }, 100);
    };

    const handlePageChange = (page) => {
        if (page > 0 && page <= Math.ceil(props.objectsEditCentromere.length / itemsPerPage)) {
            addIdentifyToCurrentPath(page)
            setCurrentPage(parseInt(page));
        }
    };

    const renderPaginationNumbers = () => {
        const totalPages = Math.ceil(props.objectsEditCentromere.length / itemsPerPage);
        const pages = [];
        const startPage = Math.max(1, currentPage - 2);
        const endPage = Math.min(totalPages, currentPage + 1);
      
        for (let i = startPage; i <= endPage; i++) {
            pages.push(
            <PaginationItem active={currentPage === i ? true : false} key={i} >
                <PaginationLink  onClick={() => handlePageChange(i)}>{i}</PaginationLink>
            </PaginationItem>
            );
        }

        return pages;
    };

    useEffect(() => {
        if (props.objectsEditCentromereData && imageProcessReducer.activePreThirdStep && !imageProcessReducer.continueSecondStep) {
            onChangePreClassifier()
        }
    }, [props.objectsEditCentromereData]);

    useEffect(() => {
        if (
            imageProcessReducer.workArea &&
            imageProcessReducer.startedProcess &&
            imageProcessReducer.activeSecondStep &&
            imageProcessReducer.activePreThirdStep &&
            imageProcessReducer.activeThirdStep &&
            !imageProcessReducer.continueThirdStep
        ) {
            onChangeClassifier();
        }
    }, [imageProcessReducer.activeThirdStep]);

    const handleCardData = (data) => {
        setCardData(data);
        setIsLoadingCardData(false);
    }

    const handlePreClassification = (success) => {
        if (success) {
            dispatch({ type: 'ACTIVE_PRE_THIRD_STEP', activePreThirdStep: true });
            return;
        }
        dispatch({ type: 'ACTIVE_PRE_THIRD_STEP', activePreThirdStep: false });
    }

    const onChangePreClassifier = async () => {
        props.onChangeLoading(true);
        props.onChangeMessage(intl.messages['kariotype.finiching-pre']);
        setIsLoadingCardData(true);

        const properties = {
            id: imageProcessReducer.imageMetafase.id,
            field_of_view: imageProcessReducer.fieldOfView,
            image_resolution: imageProcessReducer.imageResolution,
        }
       
        await preClassify(
            props.objectsEditCentromereData.objects,
            properties,
            setIsLoadingCardData,
            handleCardData,
            props.onChangeMessage,
            handlePreClassification,
            props.onChangeLoading,
        );
    };

    const handleErroClassification = () => {
        dispatch({ type: 'ACTIVE_THIRD_STEP', activeThirdStep: false });
    }

    const handleIdeogramData = (data) => {
        props.onHide();
        dispatch({ type: 'IDEOGRAM_DATA', ideogram_data: data });
    };

    const handleDispacth = () => {
        dispatch({ type: 'CONTINUE_THIRD_STEP', continueThirdStep: true });
        dispatch({ type: 'CONTINUE_SECOND_STEP', continueSecondStep: false });
    }

    const handleIdeogram = () => {
        props.onchangeIdeogram(true);
    };

    const onChangeClassifier = async () => {
        props.onChangeMessage(intl.messages['kariotype.message-classification-mount']);
        props.onChangeLoading(true);

        const properties = {
            id: imageProcessReducer.imageMetafase.id,
            field_of_view: imageProcessReducer.fieldOfView,
            image_resolution: imageProcessReducer.imageResolution,
        }

        await classify(
            imageProcessReducer.config_information,
            properties,
            props.onChangeLoading,
            props.onChangeAreaProcess,
            props.objectsEditCentromereData,
            handleIdeogramData,
            handleIdeogram,
            handleDispacth,
            props.onChangeMessage,
            props.onChangeStepCentromere,
            handleErroClassification,
            setIsPollingActive,
            setObjectsClassified
        );
    };
 
    return (
        <>
        <ScrollableContainer dark={isDarkTheme()}>
            <Pagination size="sm" aria-label="Page navigation example" listClassName="justify-content-center">
                <PaginationItem>
                    <PaginationLink className="first" onClick={() => handlePageChange(1)}>
                    <i className="simple-icon-control-start" />
                    </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                    <PaginationLink className="prev" onClick={() => handlePageChange(currentPage - 1)}>
                    <i className="simple-icon-arrow-left" />
                    </PaginationLink>
                </PaginationItem>
                    {renderPaginationNumbers()}
                <PaginationItem>
                    <PaginationLink className="next" onClick={() => handlePageChange(currentPage + 1)}>
                    <i className="simple-icon-arrow-right" />
                    </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                    <PaginationLink className="last" onClick={() => handlePageChange(Math.ceil(props.objectsEditCentromere.length / itemsPerPage))}>
                    <i className="simple-icon-control-end" />
                    </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                    <PaginationLink className="last" onClick={() => fetchPageData(currentPage)}>
                        <i className="simple-icon-refresh" />
                    </PaginationLink>
                </PaginationItem>
            </Pagination>
            <Grid container className={classes.root} spacing={2}>
                <Grid item xs={12}>
                    <Grid container justifyContent="center" spacing={2}>
                        {isLoadingPage ? (
                            <div style={{ textAlign: "center", margin: "20px" }}>
                                <CircularProgress thickness={2} style={{ color: "orange" }} />
                            </div>
                        ) : (
                            paginatedObjects.length > 0 && 
                                paginatedObjects.map((value, index) => (
                                    !value?.empty ? (
                                        <Grid key={index} item>
                                            <ChromosomeCardData
                                                dataCard={cardData ? cardData.find((item) => item.id === value.id) : null}
                                                isLoadingCardData={isLoadingCardData}
                                                objects={[value]}
                                                objectsEditCentromereData={props.objectsEditCentromereData}
                                            />
                                            {!value.base64_gray ? (
                                                <div className={classes.skeleton} style={{ width: '100%', height: '19rem' }} />
                                            ) : (
                                                <Paper className={classes.paper} key={index}>
                                                    <CanvasCentromere
                                                        imageNow={value}
                                                        objectsEditCentromere={paginatedObjects}
                                                        onChangeObjectsEditCentromereData={props.onChangeObjectsEditCentromereData}
                                                        editable={true}
                                                        centromereActive={props.centromereActive}
                                                    />
                                                </Paper>
                                            )}
                                        </Grid>
                                    ) : null
                                ))
                        )}
                    </Grid>
                </Grid>
            </Grid>
        </ScrollableContainer>
    </>
    );
}

class ImageMapPreview extends Component {
    static propTypes = {
        preview: PropTypes.bool,
        onChangePreview: PropTypes.func,
        imageProcessReducer: PropTypes.object,
        onLoading: PropTypes.bool,
        onTooltip: PropTypes.func,
        onClick: PropTypes.func,
        onAction: PropTypes.func,
        onchangeIdeogram: PropTypes.func,
        objectsEditCentromere: PropTypes.array,
        objectsEditCentromereData: PropTypes.object,
        centromereActive: PropTypes.bool,
        onChangeObjectsEditCentromere: PropTypes.func,
        onChangeObjectsEditCentromereData: PropTypes.func,
        onChangeStepCentromere: PropTypes.func,
        onChangeCancelContinue: PropTypes.func,
        onChangeAreaProcessFinal: PropTypes.func,
    }

    render() {
        const { onChangePreview, onTooltip, onClick, preview, zoomRatio, centromereActive, onchangeIdeogram, onChangeObjectsEditCentromere, objectsEditCentromere, onChangeStepCentromere } = this.props;
        const previewClassName = classnames('rde-preview', { preview });

        const handleBackInitial = () => {
            addIdentifyToCurrentPath();
            window.location.reload();
        }

        const addIdentifyToCurrentPath =() => {
            const url = new URL(window.location.href);
            url.searchParams.set('re', 'identify');
            History.prototype.replaceState.call(window.history, null, '', url.toString());
        }

        return (
            <div className={previewClassName} style={{ background: 'var(--editor-panel)' }}>
                <div ref={(c) => { this.container = c; }} style={{ display: 'flex', flex: '1', height: '41px' }}>
                    <Grid item xs={4}>
                        <Canvas
                            ref={(c) => { this.canvasRef = c; }}
                            editable={false}
                            onTooltip={onTooltip}
                            onClick={onClick}
                            centromereActive={centromereActive}
                        />
                        <div>
                            <ImageMapFooterToolbar 
                                canvasRef={this.canvasRef} 
                                preview={preview} 
                                onChangePreview={onChangePreview} 
                                zoomRatio={zoomRatio}
                                mapPreviewActive={true}
                            />
                        </div>
                    </Grid>
                    {centromereActive && this.props.objectsEditCentromereData && (
                        <Grid item xs={8}>
                            <CentromereAdjust
                                ref={(c) => { this.canvasRef = c; }}
                                onLoading={this.props.onLoading}
                                onChangeAreaProcess={this.props.onChangeAreaProcess}
                                onChangeMessage={this.props.onChangeMessage}
                                onChangeLoading={this.props.onChangeLoading}
                                objectsEditCentromere={objectsEditCentromere}
                                objectsEditCentromereData={this.props.objectsEditCentromereData}
                                onChangeObjectsEditCentromere={onChangeObjectsEditCentromere}
                                onChangeObjectsEditCentromereData={this.props.onChangeObjectsEditCentromereData}
                                onChangeStepCentromere={onChangeStepCentromere}
                                onHide={onChangePreview}
                                ideogram={this.props.ideogram}
                                onchangeIdeogram={onchangeIdeogram}
                                centromereActive={centromereActive}
                                onChangeAreaProcessFinal={this.props.onChangeAreaProcessFinal}
                            />
                        </Grid>
                    )}
                    {!centromereActive && (
                        <Button className="rde-action-btn rde-preview-close-btn" onClick={onChangePreview}>
                            <Icon name="times" size={2} />
                        </Button>
                    )}
                    {centromereActive && (
                        <Button className="rde-action-btn rde-preview-close-btn" onClick={handleBackInitial}>
                            <i className="iconsminds-back" style={{ fontSize: '1.5rem' }} />
                        </Button>
                    )}
                </div>
            </div>
        );
    }
}

export default ImageMapPreview;
