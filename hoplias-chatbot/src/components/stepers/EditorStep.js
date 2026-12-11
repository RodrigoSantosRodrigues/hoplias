import React, { useEffect, useState } from 'react';
import { Step, Steps, Wizard } from 'react-albus';
import { injectIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import {
  CardBody,
  Row,
  Button
} from 'reactstrap';
import { useNavigate } from 'react-router-dom';

import IntlMessages from '../../helpers/IntlMessages';
import { Colxx } from '../common/CustomBootstrap';
import BottomNavigation from '../wizard/BottomNavigation';
import TopNavigation from '../wizard/TopNavigation';
import EditorComponent from '../editor/Editor';

const StepComponent = ({
  intl,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const imageProcessReducer = useSelector((state) => state.imageProcessReducer);
  const ideogramReducer = useSelector((state) => state.ideogramReducer);

  const [ blockButtonNext, setBlockNextButton ] = useState(false);
  const [ blockButtonPrev, setBlockPrevButton ] = useState(false);
  const [loadedInitial, setLoadedInitial] = useState(false);

  const topNavClick = (stepItem, push) => {
    push(stepItem.id);
  };

  const onClickNext = (goToNext, steps, step) => {
    if (!imageProcessReducer.startedProcess) {
      dispatch({ type: 'ACTIVE_FIRST_STEP', activeFirstStep: true });
    }

    if (imageProcessReducer.startedProcess && !imageProcessReducer.activeSecondStep) {
      step.isDone = true;
      if (step.id === 'step1') {
        goToNext();
      }
      dispatch({ type: 'ACTIVE_SECOND_STEP', activeSecondStep: true });
    }

    if (
      imageProcessReducer.activeSecondStep &&
      imageProcessReducer.activePreThirdStep && 
      !imageProcessReducer.activeThirdStep
    ) {
        if (step.id === 'step1') {
          step.isDone = true;
          goToNext();
          goToNext();
        }
        if (step.id === 'step2') {
          step.isDone = true;
          goToNext();
        }
        dispatch({ type: 'ACTIVE_THIRD_STEP', activeThirdStep: true });
    }

    if (
      imageProcessReducer.activePreThirdStep && 
      imageProcessReducer.activeThirdStep
    ) {
      if (step.id === 'step3') {
        step.isDone = true;
        goToNext();
      }
      handleToIdeogramPage();
    }
  };

  const onClickPrev = (goToPrev, steps, step) => {
    if (steps.indexOf(step) <= 0) {
      return;
    }
    goToPrev();
  };

  useEffect(() => {
    if (!imageProcessReducer.workArea && !imageProcessReducer.activeFirstStep) {
      setBlockNextButton(true);
    } else if (!loadedInitial) {
      dispatch({ type: 'FROM_HOME', fromHome: false });
      setBlockNextButton(false);
      setLoadedInitial(true)
    } else {
      setBlockNextButton(false);
    }
  }, [imageProcessReducer]);

  const handleToIdeogramPage = () => {
    navigate(`/app/analysis/data-editor?e=${ideogramReducer.ideogram_data.id}`);
  }

  const handleUpdateCanva = () => {
    // this is will dispatch the action to update the canva time in editorMap
    dispatch({ type: 'UPDATE_CANVA_TIME', updateCanvaTime: imageProcessReducer.updateCanvaTime + 1 });
  }

  const { messages } = intl;

  return (
    <Row>
      <Colxx xxs="12" xl="12" className="mb-5">
        <CardBody className="wizard wizard-default" style={{ paddingLeft: 0, paddingRight: 0}}>
          <Wizard style={{ paddingLeft: 0, paddingRight: 0 }}>
            <TopNavigation
              className="justify-content-center"
              disableNav={true}
              topNavClick={topNavClick}
              continueSecondStep={imageProcessReducer.continueSecondStep}
              continueThirdStep={imageProcessReducer.continueThirdStep}
              activeThirdStep={imageProcessReducer.activeThirdStep}
            />
            <Steps>
              <Step
                id="step1"
                name={messages['menu.folder.step-1']}
                desc={messages['menu.folder.step.required']}
              >
              <div></div>
              </Step>
              <Step
                id="step2"
                name={messages['menu.folder.step-2']}
                desc={messages['menu.folder.step.optional']}
              >
               <div></div>
              </Step>
              <Step
                id="step3"
                name={messages['menu.folder.step-3']}
                desc={messages['menu.folder.step.final']}
              >
               <div></div>
              </Step>
            </Steps>
            <EditorComponent />
            <div style={{ marginTop: '2rem', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
              {!imageProcessReducer.activeThirdStep && (
                <BottomNavigation
                  onClickNext={onClickNext}
                  onClickPrev={onClickPrev}
                  className="justify-content-center"
                  prevLabel={messages['menu.folder.bottom.back']}
                  nextLabel={messages['menu.folder.bottom.next']}
                  checkPrevButton={blockButtonPrev}
                  checkStart={blockButtonNext}
                />
              )}
              {imageProcessReducer.activeThirdStep && (
                <Button
                  color="primary"
                  className="justify-content-center"
                  outline
                  disabled={ideogramReducer.ideogram_data ? false : true}
                  onClick={() => {
                    handleUpdateCanva();
                  }}
                  style={{ marginRight: '1rem' }}
                >
                  <IntlMessages id="menu.save-canva-kariotype" />
                </Button>
              )}
              {imageProcessReducer.activeThirdStep && (
                <Button
                  color="primary"
                  className="justify-content-center"
                  disabled={ideogramReducer.ideogram_data ? false : true}
                  onClick={() => {
                    handleToIdeogramPage();
                  }}
                >
                  <IntlMessages id="menu.go-to-ideogram" />
                </Button>
              )}
            </div>
          </Wizard>
        </CardBody>
      </Colxx>
    </Row>
  );
};

export default injectIntl(StepComponent);
