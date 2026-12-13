import React from 'react';
import { Step, Steps, Wizard } from 'react-albus';
import DatePicker from 'react-datepicker';
import { injectIntl } from 'react-intl';
import Select from 'react-select';
import {
  Card,
  CardBody,
  Input,
  InputGroup,
  Label,
  Row,
} from 'reactstrap';
import Tags from '../../containers/pages/Tags';
import IntlMessages from '../../helpers/IntlMessages';
import { priorityfolder } from '../../helpers/mappers';
import { Colxx } from '../common/CustomBootstrap';
import BottomNavigation from '../wizard/BottomNavigation';
import TopNavigation from '../wizard/TopNavigation';

const StepComponent = ({
  state,
  handleInputChange,
  active,
  setActive,
  setStartDate,
  startDate,
  setEndDate,
  endDate,
  setTags,
  loadingTags,
  tags,
  setEventBlurDescription,
  intl,
  foldersOptions,
  loadingfolders,
}) => {
  const topNavClick = (stepItem, push) => {
    push(stepItem.id);
  };

  const onClickNext = (goToNext, steps, step) => {
    step.isDone = true;
    if (steps.length - 1 <= steps.indexOf(step)) {
      return;
    }
    goToNext();
  };

  const onClickPrev = (goToPrev, steps, step) => {
    if (steps.indexOf(step) <= 0) {
      return;
    }
    goToPrev();
  };

  const { messages } = intl;

  return (
    <Row>
      <Colxx xxs="12" xl="12" className="mb-5">
        <Card>
          <CardBody className="wizard wizard-default">
            <Wizard>
              <TopNavigation
                className="justify-content-between"
                disableNav={false}
                topNavClick={topNavClick}
              />
              <Steps>
                <Step
                  id="step1"
                  name={messages['menu.folder.step-1']}
                  desc={messages['menu.folder.step.required']}
                >
                  <div className="wizard-basic-step">
                    <Label className="mt-4">
                      <IntlMessages id="menu.folder.name" />
                    </Label>
                    <span className="text-danger">*</span>
                    <Input
                      type="text"
                      defaultValue={state.name}
                      onChange={(event) =>
                        handleInputChange('name', event.target.value)
                      }
                      required
                    />
                    <Label className="mt-4">
                      <IntlMessages id="menu.folder.detail" />
                      <span className="text-danger">*</span>
                    </Label>
                    <Input
                      type="textarea"
                      defaultValue={state.description}
                      onChange={(event) =>
                        handleInputChange('description', event.target.value)
                      }
                      required
                      onBlur={() => setEventBlurDescription(true)}
                      onFocus={() => setEventBlurDescription(false)}
                    />
                    <Label className="mt-4">
                      <IntlMessages id="todo.category-tags" />
                    </Label>
                    {loadingTags && (
                      <div className="content-load">
                        <div className="loading-category" />
                        <div />
                        <span className="load-label">
                          Carregando sugestões de Tag...
                        </span>
                        <br />
                      </div>
                    )}
                    {!loadingTags && <Tags tags={tags} setTags={setTags} />}
                    <Label className="mt-4">
                      <IntlMessages id="menu.folder.status" />
                    </Label>
                    <Input
                      type="radio"
                      id="exCustomRadio"
                      name="customRadioGroup"
                      label="Planejamento"
                      value="PLANNED"
                      checked={active === 'PLANNED'}
                      onChange={() => setActive('PLANNED')}
                    />
                    <Input
                      type="radio"
                      id="exCustomRadio2"
                      name="customRadioGroup"
                      label="Andamento"
                      value="PROGRESS"
                      checked={active === 'PROGRESS'}
                      onChange={() => setActive('PROGRESS')}
                    />
                    <Input
                      type="radio"
                      id="exCustomRadio3"
                      name="customRadioGroup"
                      label="Realizado"
                      value="COMPLETED"
                      checked={active === 'COMPLETED'}
                      onChange={() => setActive('COMPLETED')}
                    />
                    <Input
                      type="radio"
                      id="exCustomRadio4"
                      name="customRadioGroup"
                      label="Cancelado"
                      value="CANCELED"
                      checked={active === 'CANCELED'}
                      onChange={() => setActive('CANCELED')}
                      className="mb-5"
                    />
                  </div>
                </Step>
                <Step
                  id="step2"
                  name={messages['menu.folder.step-2']}
                  desc={messages['menu.folder.step.optional']}
                >
                  <div className="wizard-basic-step">
                   {/* <EditorComponent /> */}
                  </div>
                </Step>
                <Step
                  id="step3"
                  name={messages['menu.folder.step-3']}
                  desc={messages['menu.folder.step.optional']}
                >
                  <div className="wizard-basic-step">
                    <Label className="mt-4">
                      <IntlMessages id="menu.folder.value.available" />
                    </Label>
                    <InputGroup className="mb-3">
                      <Input
                        type="number"
                        defaultValue={state.available_value}
                        onChange={(event) =>
                          handleInputChange(
                            'available_value',
                            event.target.value
                          )
                        }
                      />
                    </InputGroup>
                    <Label className="mt-4">
                      <IntlMessages id="menu.folder.value" />
                    </Label>
                    <InputGroup className="mb-3">
                      <Input
                        type="number"
                        defaultValue={state.real_value}
                        onChange={(event) =>
                          handleInputChange('real_value', event.target.value)
                        }
                      />
                    </InputGroup>
                    <Label className="mt-4">
                      <IntlMessages id="menu.folder.priority" />
                    </Label>
                    <Select
                      className="mb-5"
                      options={priorityfolder}
                      value={state.priority}
                      onChange={(selectedOption) =>
                        handleInputChange('priority', selectedOption)
                      }
                    />
                  </div>
                </Step>
              </Steps>
              <BottomNavigation
                onClickNext={onClickNext}
                onClickPrev={onClickPrev}
                className="justify-content-between"
                prevLabel={messages['menu.folder.bottom.back']}
                nextLabel={messages['menu.folder.bottom.next']}
              />
            </Wizard>
          </CardBody>
        </Card>
      </Colxx>
    </Row>
  );
};

export default injectIntl(StepComponent);
