import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fabric } from 'fabric';
import Modal from 'react-bootstrap/Modal';
import { makeStyles } from '@material-ui/core/styles';
import { Button, Card, Row, Label, Input } from 'reactstrap';
import { ReloadOutlined } from '@ant-design/icons';
import CircularProgress from '@material-ui/core/CircularProgress';
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import Switch from 'rc-switch';
import { Link } from 'react-router-dom';

import GlideComponent from '../../carousel/GlideComponent';
import Canvas from '../canvas/CanvasSegmentation';
import { Colxx } from '../../common/CustomBootstrap';
import { SliderTooltip } from '../common/SliderTooltips';
import IntlMessages from '../../../helpers/IntlMessages';
import { isDarkTheme } from '../../../helpers/Utils';
import { injectIntl, useIntl } from 'react-intl';
import { create, getBySearch } from '../../../services/folder-service';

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
    cursor: 'pointer',
    borderRadius: '8px',
    transition: 'border 0.3s, border-radius 0.3s',
    // '&:hover': {
    //   border: '1px solid #E6721F',
    //   borderRadius: '8px',
    // },
  },
  selected: {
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
      justifyContent: 'center',
      marginTop: '1rem',
  },
  buttonProgress: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      marginTop: -12,
      marginLeft: -12,
  },
}));

const footerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%'
};

const linksContainerStyle = {
  display: 'flex',
  gap: '16px',
  flex: 1
};

const linkStyles = {
  textDecoration: 'none',
  '&:hover': {
    textDecoration: 'underline'
  }
};

function SegmentationAdjust(props) {
  const classes = useStyles();

  const dispatch = useDispatch();
  const imageProcessReducer = useSelector((state) => state.imageProcessReducer);

  return (
    <>
      <div style={{  top: '49px', right: '28px', width: '100%', height: '100%' }}>
          <Grid container className={classes.root} spacing={2}>
              <Grid item xs={12}>
                  <Grid container justifyContent="center" spacing={2}>
                    <div key={2} style={{ margin: '1rem' }}>
                      <Grid key={2} item>
                        <div className={`${classes.card} ${props.selected == 2 ? classes.selected : ''}`}  onClick={() => props.toggleSelection(2)}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                            <span>{props.segmenteds.length < 2 ? <div className={classes.skeleton} style={{ width: '50px', height: '16px' }} /> : `QTD: ${props.segmenteds[1].length -1 }`}</span>
                            <span>{props.segmenteds.length < 2 ? <div className={classes.skeleton} style={{ width: '100px', height: '16px' }} /> : `Threshold: 23`}</span>
                          </div>
                        </div>
                        {props.segmenteds.length < 2 ? (
                          <div className={classes.skeleton} style={{ width: '100%', height: '19rem' }} />
                        ) : (
                          <Paper className={classes.paper}>
                           {props.segmenteds && (
                              <Canvas 
                                imageNow={props.segmenteds[1]}
                                id={2}
                                editable={false}
                                canvasOption={{
                                    backgroundColor: '#f3f3f3',
                                }}
                              />
                            )}
                          </Paper>
                        )}
                      </Grid>
                    </div>
                    <div key={1} style={{ margin: '1rem' }}>
                      <Grid key={1} item>
                        <div className={`${classes.card} ${props.selected == 1 ? classes.selected : ''}`}  onClick={() => props.toggleSelection(1)}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                            <span>{props.segmenteds.length < 1 ? <div className={classes.skeleton} style={{ width: '50px', height: '16px' }} /> : `QTD: ${props.segmenteds[0].length -1 }`}</span>
                            <span>{props.segmenteds.length < 1 ? <div className={classes.skeleton} style={{ width: '100px', height: '16px' }} /> : `Threshold: 47`}</span>
                          </div>
                        </div>
                        {props.segmenteds.length < 1 ? (
                          <div className={classes.skeleton} style={{ width: '100%', height: '19rem' }} />
                        ) : (
                          <Paper className={classes.paper}>
                            {props.segmenteds && (
                              <Canvas 
                                imageNow={props.segmenteds[0]}
                                id={1}
                                editable={false}
                                canvasOption={{
                                    backgroundColor: '#f3f3f3',
                                }}
                              />
                            )}
                          </Paper>
                        )}
                      </Grid>
                    </div>
                    <div key={3} style={{ margin: '1rem' }}>
                      <Grid key={3} item>
                        <div className={`${classes.card} ${props.selected == 3 ? classes.selected : ''}`}  onClick={() => props.toggleSelection(3)}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                            <span>{props.segmenteds.length < 3 ? <div className={classes.skeleton} style={{ width: '50px', height: '16px' }} /> : `QTD: ${props.segmenteds[2].length -1 }`}</span>
                            <span>{props.segmenteds.length < 3 ? <div className={classes.skeleton} style={{ width: '100px', height: '16px' }} /> : `Threshold: 75`}</span>
                          </div>
                        </div>
                        {props.segmenteds.length < 3 ? (
                          <div className={classes.skeleton} style={{ width: '100%', height: '19rem' }} />
                        ) : (
                          <Paper className={classes.paper}>
                            <Canvas 
                              imageNow={props.segmenteds[2]}
                              id={3}
                              editable={false}
                              canvasOption={{
                                  backgroundColor: '#f3f3f3',
                              }}
                              />
                          </Paper>
                        )}
                      </Grid>
                    </div>
                  </Grid>
              </Grid>
              {
                props.segmenteds.length >= 4 && (
                  <>
                    {[...Array(Math.ceil((props.segmenteds.length - 3) / 3)).keys()].map((groupIndex) => {
                      const startIndex = 4 + groupIndex * 3;
                      const endIndex = Math.min(startIndex + 3, props.segmenteds.length + 1);
                      
                      return (
                        <Grid item xs={12} key={`group-${groupIndex}`}>
                          <Grid container justifyContent="center" spacing={2}>
                            {[...Array(endIndex - startIndex)].map((_, index) => {
                              const itemIndex = startIndex + index;
                              return (
                                <div key={itemIndex} style={{ margin: '1rem' }}>
                                  <Grid item>
                                    <div 
                                      className={`${classes.card} ${props.selected === itemIndex ? classes.selected : ''}`} 
                                      onClick={() => props.toggleSelection(itemIndex)}
                                    >
                                      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                                        <span>
                                          {props.segmenteds.length < itemIndex ? (
                                            <div className={classes.skeleton} style={{ width: '50px', height: '16px' }} />
                                          ) : (
                                            `QTD: ${props.segmenteds[itemIndex - 1].length - 1}`
                                          )}
                                        </span>
                                        <span>
                                          {props.segmenteds.length < itemIndex ? (
                                            <div className={classes.skeleton} style={{ width: '100px', height: '16px' }} />
                                          ) : (
                                            `Threshold: ${props.blocks[itemIndex - 4]}`
                                          )}
                                        </span>
                                      </div>
                                    </div>
                                    {props.segmenteds.length < itemIndex ? (
                                      <div className={classes.skeleton} style={{ width: '100%', height: '19rem' }} />
                                    ) : (
                                      <Paper className={classes.paper}>
                                        <Canvas 
                                          imageNow={props.segmenteds[itemIndex - 1]}
                                          id={itemIndex}
                                          editable={false}
                                          canvasOption={{
                                            backgroundColor: '#f3f3f3',
                                          }}
                                        />
                                      </Paper>
                                    )}
                                  </Grid>
                                </div>
                              );
                            })}
                          </Grid>
                        </Grid>
                      );
                    })}
                  </>
                )
              }
          </Grid>
      </div>
  </>
  );
}

const ModalChoose = (props) => {
  const classes = useStyles();

    const intl = useIntl();
    const dispatch = useDispatch();
    const editorReducer = useSelector((state) => state.editorReducer);
    const imageProcessReducer = useSelector((state) => state.imageProcessReducer);

    const [sliderValue, setSliderValue] = useState(47);
    const [checkedPrimary, setCheckedPrimary] = useState(false);
    const [loadingButton, setLoadingButton] = useState(false);
    const [selected, setSelected] = useState(1);
    const [blocks, setBlocks] = useState([]);
    const [hardProcess, setHardProccess]  = useState(false);

    const handleValue = () => {
      props.handleModalChooseNextStep();
    };

    const handleSliderChange = (value) => {
      setSliderValue(value);
    };
    
    const handleRecalculate = async () => {
      setLoadingButton(true);
      setBlocks((prevBlocks) => [...prevBlocks, sliderValue]);
      await props.onSegmentationTries(sliderValue, hardProcess);
      setLoadingButton(false);
    };

    const toggleSelection = (valueId) => setSelected(valueId);

    const verifyThresh = () => {
      if (selected === 0) {
        return 23
      }
      if (selected === 1) {
        return 47
      }
      if (selected === 2) {
        return 75
      }
    }

    useEffect(() => {
      const thresholdValue = selected > 3 ? sliderValue : verifyThresh()
      props.handleSegmentedSelected(selected, thresholdValue)
    }, [selected]);

    return (
        <Modal size="xl" className="large-modal rde-editor-modal" show={props.showModal } onHide={props.handleClose}>
            <Modal.Header closeButton={false}>
                <Modal.Title>
                    <IntlMessages id="kariotype.title-form-segmented" />
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Row>
                <Colxx xxs="12" sm="12">
                  <SegmentationAdjust 
                    editable={false}
                    selected={selected}
                    blocks={blocks}
                    segmenteds={props.segmenteds}
                    toggleSelection={toggleSelection}
                  />
                </Colxx>
              </Row>
              <Row>
                <Colxx xxs="12" sm="12">
                <Label className="mt-4">
                    <IntlMessages id="kariotype.has-advanced-threshold" />
                </Label>
                <Switch
                    className="custom-switch custom-switch-primary"
                    checked={checkedPrimary}
                    onChange={(value) => setCheckedPrimary(value)}
                />
                {checkedPrimary && (
                  <>
                    <div style={{ marginTop: '1rem' }}>
                      <div className="custom-checkbox custom-control">
                        <input
                          type="checkbox"
                          id="editKariotype"
                          className="custom-control-input"
                          defaultChecked={hardProcess}
                          onChange={(e) => setHardProccess(e.target.checked)}
                        />
                        <label className="custom-control-label" htmlFor="editKariotype">
                          {intl.messages['chose.modal-hard-process']}
                        </label>
                      </div>
                    </div>
                    <label style={{ marginTop: '1rem', marginBottom: '8px' }}>
                      <IntlMessages id="kariotype.title-slider-segmented" />
                    </label>
                    <SliderTooltip
                      min={11}
                      max={500}
                      value={sliderValue}
                      className="mb-5"
                      step={4}
                      onChange={handleSliderChange}
                    />
                    <div className={classes.buttonWrapper}>
                        <Button
                            type="default"
                            onClick={(e) => handleRecalculate()}
                            disabled={loadingButton}
                            style={{ marginTop: 1, display: 'flex', alignItems: 'center', background: isDarkTheme() === true ? '#2d2c2b' : '#FFFFFF', color: isDarkTheme() === true ? '#7A7C7D' : '#2d2c2b', marginBottom: '2rem' }}
                        >
                            {loadingButton && <CircularProgress size={20} className={classes.buttonProgress} />}
                            {!loadingButton && <ReloadOutlined style={{ marginRight: 6, fontSize: '16px', verticalAlign: 'middle' }} />}
                            <IntlMessages id="kariotype.process-image-button" />
                        </Button>
                    </div>
                  </>
                )}
                </Colxx>
              </Row>
            </Modal.Body>
            <Modal.Footer style={footerStyle}>
              <div style={linksContainerStyle}>
                  <Link 
                      to="/" 
                      style={linkStyles}
                  >
                      <IntlMessages id="menu.home" />
                  </Link>
                  
                  <Link 
                      to="/app/analysis/list-kariotype" 
                      style={linkStyles}
                  >
                    <IntlMessages id="menu.list-kariotype" />
                  </Link>
              </div>
              
              <Button 
                  color="primary" 
                  onClick={() => handleValue()} 
                  disabled={props.segmenteds.length === 0 || !selected}
              >
                  <IntlMessages id="kariotype.button-continue" />
              </Button>
          </Modal.Footer>
        </Modal>
    );
};

export default ModalChoose;
