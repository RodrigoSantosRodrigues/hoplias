import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Modal from 'react-bootstrap/Modal';
import { Button, Form, FormGroup, Label, Row, Col, Input } from 'reactstrap';
import Select from 'react-select';
import Switch from 'rc-switch';

import CustomSelectInput from '../../../components/common/CustomSelectInput';
import { NotificationManager } from '../../../components/common/react-notifications';
import IntlMessages from '../../../helpers/IntlMessages';
import { injectIntl, useIntl } from 'react-intl';
import AddressForm from '../../forms/AddressForm';
import { create, getBySearch } from '../../../services/folder-service';
import {
  create as createAddress,
  createGroup,
} from '../../../services/address-service';
import { getFilterspecies } from '../../../services/specie-service';

const initialState = {
    name: '',
    description: ''
  };

const EditorRadio = ({ id, name, label, checked, onClick }) => (
    <div className="custom-radio custom-control">
        <input
            type="radio"
            id={id}
            name={name}
            className="custom-control-input"
            checked={checked}
            onChange={() => {}}
            onClick={onClick}
        />
        <label className="custom-control-label" htmlFor={id}>{label}</label>
    </div>
);

const ModalStart = (props) => {
    const intl = useIntl();
    const dispatch = useDispatch();
    const editorReducer = useSelector((state) => state.editorReducer);
    const imageProcessReducer = useSelector((state) => state.imageProcessReducer);

    const [fieldOfView, setFieldOfView] = useState(1800);
    const [imageResolution, setImageResolution] = useState(imageProcessReducer?.imageMetafase?.width ? imageProcessReducer.imageMetafase.width : 1920);
    //const [chromosomeDensity, setChromosomeDensity] = useState(null);
    const [state, setState] = useState({ ...initialState, specieType: 'ANIMALS', ordenationType: 'CLASS_INDEX_CENTROMERIC',  name: imageProcessReducer?.imageMetafase ? imageProcessReducer.imageMetafase.name : ''});
    const [active, setActive] = useState('PLANNED');
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [loadingTags, setLoadingTags] = useState(false);
    const [folders, setFolders] = useState([]);
    const [loadingfolders, setLoadingfolders] = useState(false);
    const [loadingfoldersOptions, setLoadingfoldersOptions] = useState(true);
    const [tags, setTags] = useState([]);
    const [eventBlurDescription, setEventBlurDescription] = useState(false);
    const [specie, setSpecie] = useState([]);
    const [checkedPrimary, setCheckedPrimary] = useState(false);
    const [checkedSecondary, setCheckedSecondary] = useState(false);
    const [holderAddress, setHolderAddress] = useState(undefined);
    const [address, setAddress] = useState([]);
    const [havePermission] = useState(true);
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedPageSize, setSelectedPageSize] = useState(100);
    const [selectedOrderOption, setSelectedOrderOption] = useState({
        column: 'name',
        label: 'Nome da pasta',
    });

    const handleValue = () => {
        props.handleClose(false);
        props.onSegmentation();
    };

    const handleInputChange = (name, value) => {
        setState({ ...state, [name]: value });
        if (name === 'field_of_view'){
          dispatch({ type: 'UPDATE_FIELD_OF_VIEW', fieldOfView: value });
        }
        if (name === 'image_resolution'){
          dispatch({ type: 'UPDATE_IMAGE_RESOLUTION', imageResolution: value });
        }
        if (name === 'name'){
          dispatch({ type: 'UPDATE_NAME', name: value });
        }
        if (name === 'description'){
          dispatch({ type: 'UPDATE_DESCRIPTION', description: value });
        }
        if (name === 'specie_id'){
          dispatch({ type: 'UPDATE_SPECIE_ID', specieId: value.value });
        }
        if (name === 'folder_id'){
          dispatch({ type: 'UPDATE_FOLDER_ID', folderId: value.value });
        }
        if (name === 'address_id'){
          dispatch({ type: 'UPDATE_ADDRESS_ID', addressId: value });
        }
        if (name === 'specieType'){
          dispatch({ type: 'UPDATE_SPECIE_TYPE', specieType: value });
        }
        if (name === 'ordenationType'){
          dispatch({ type: 'UPDATE_ORDENATION_TYPE', ordenationType: value });
        }
      };
    
      useEffect(() => {
        if (imageProcessReducer.imageMetafase) {
          const name = imageProcessReducer?.imageMetafase?.name ? imageProcessReducer.imageMetafase.name : '';
          const resolutionDefault= imageProcessReducer?.imageMetafase?.width ? imageProcessReducer.imageMetafase.width : 1920;
          setState({ 
            ...state, 
            name: name,
            imageResolution: resolutionDefault,
          });
          dispatch({ type: 'UPDATE_SPECIE_TYPE', specieType: state.specieType });
          dispatch({ type: 'UPDATE_ORDENATION_TYPE', ordenationType: state.ordenationType });
          dispatch({ type: 'UPDATE_NAME', name: name });
          dispatch({ type: 'UPDATE_FIELD_OF_VIEW', fieldOfView: fieldOfView });
          dispatch({ type: 'UPDATE_IMAGE_RESOLUTION', imageResolution: resolutionDefault });
        }
      }, [imageProcessReducer.imageMetafase]);
    
      useEffect(() => {
        dispatch({ type: 'UPDATE_TAGS', tags: tags });
      }, [tags]);

      // Tags are not used for now.
      // useEffect(() => {
      //   async function fetchTags() {
      //     setLoadingTags(true);
      //     createTag({ name: state.name, description: state.description })
      //       .then((res) => res.data)
      //       .then((data) => {
      //         setTags(data.data);
      //         dispatch({ type: 'UPDATE_TAGS', tags: data.data });
      //         setLoadingTags(false);
      //       })
      //       .catch(() => {
      //         setLoadingTags(false);
      //       });
      //   }
      //   if (state.name && state.description && eventBlurDescription) {
      //     fetchTags();
      //   }
      // }, [state.name, state.description, eventBlurDescription]);

      useEffect(() => {
        async function fetchData() {
            getFilterspecies(selectedPageSize, selectedOrderOption, currentPage, search)
            .then((res) => {
              return res.data;
            })
            .then((data) => {
              setSpecie(data.species);
            })
            .catch((error) => {
              if (error?.response?.status === 403) {
                NotificationManager.warning(
                  '',
                  <IntlMessages id="unauthorized.title" />,
                  3000,
                  null,
                  null,
                  ''
                );
              }
            });
        }
        fetchData();
      }, []);

    // useEffect(() => {
    //     async function fetchfolders() {
    //       setLoadingfolders(true);
    //       try {
    //         const response = await getBySearch(selectedPageSize, selectedOrderOption, currentPage, search);
    //         setFolders(response.data.folders);
    //       } catch (error) {
    //       } finally {
    //         setLoadingfolders(false);
    //         setLoadingfoldersOptions(false);
    //       }
    //     }
    //     fetchfolders();
    // }, []);

    function verifyAddressFields() {
        return (
          address?.name?.length > 0 &&
          address?.zipCode?.length > 0
        );
      }
    
      function verifyHolderAddress() {
        return holderAddress !== undefined;
      }
    
      function handleAddress(kariotypeId) {
        if (verifyHolderAddress()) {
          createGroup({
            ...holderAddress.value,
            kariotype_id: kariotypeId,
          })
            .then((response) => {
              if (response.status !== 200) {
                NotificationManager.warning(
                  <IntlMessages id="label.error" />,
                  <IntlMessages id="pages.error-create" />,
                  6000,
                  null,
                  null,
                  ''
                );
              }
            })
            .catch((error) => {
              setHolderAddress(undefined);
              if (error.response) {
                NotificationManager.warning(
                  <IntlMessages id="label.error" />,
                  error.response.data.message,
                  6000,
                  null,
                  null,
                  ''
                );
              }
            });
        } else if (verifyAddressFields() && checkedSecondary) {
          createAddress({
            ...address,
            zip_code: address.zipCode,
          })
            .then((response) => {
              if (response.status !== 200) {
                NotificationManager.warning(
                  <IntlMessages id="label.error" />,
                  <IntlMessages id="pages.error-create" />,
                  6000,
                  null,
                  null,
                  ''
                );
              }
    
              if (response.status === 200) {
                NotificationManager.success(
                  '',
                  <IntlMessages id="todo.created" />,
                  3000,
                  null,
                  null,
                  ''
                );
                setAddress([]);
              }
            })
            .catch((error) => {
              setAddress([]);
              if (error.response) {
                NotificationManager.warning(
                  <IntlMessages id="label.error" />,
                  error.response.data.message,
                  6000,
                  null,
                  null,
                  ''
                );
              } else {
                NotificationManager.warning(
                  <IntlMessages id="label.error" />,
                  <IntlMessages id="pages.error-create" />,
                  3000,
                  null,
                  null,
                  ''
                );
              }
            });
        } else if (checkedSecondary) {
          setCheckedSecondary(false);
          NotificationManager.warning(
            <IntlMessages id="label.error" />,
            <IntlMessages id="pages.error-fields-address" />,
            10000,
            null,
            null,
            ''
          );
          setAddress([]);
        }
      }

    return (
        <Modal show={props.showModal } onHide={props.handleClose} size='xl' className="rde-editor-modal">
            <Modal.Header closeButton>
                <Modal.Title>
                    <IntlMessages id="kariotype.title-form" />
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Label className="mt-4">
                  <IntlMessages id="kariotype.resolution" />
              </Label>
              <span className="text-danger">*</span>
              <Input
                  placeholder={intl.formatMessage({ id: "kariotype.placeholder-resolution" })}
                  value={imageResolution}
                  onChange={(e) => { 
                    setImageResolution(e.target.value);
                    handleInputChange('image_resolution', e.target.value)
                  }}
                  type="number"
              />
              <Label className="mt-4">
                  <IntlMessages id="kariotype.fog" />
              </Label>
              <span className="text-danger">*</span>
              <Input
                  placeholder={intl.formatMessage({ id: "kariotype.placeholder-fog" })}
                  value={fieldOfView}
                  onChange={(e) => { 
                    setFieldOfView(e.target.value);
                    handleInputChange('field_of_view', e.target.value)
                  }}
                  type="number"
              />
              <Label className="mt-4">
                  <IntlMessages id="kariotype.name" />
              </Label>
              <Input
                  type="text"
                  placeholder={intl.formatMessage({ id: "kariotype.placeholder-name" })}
                  defaultValue={state.name}
                  onChange={(event) =>
                    handleInputChange('name', event.target.value)
                  }
                  required
              />
              <Label className="mt-4">
                  <IntlMessages id="kariotype.description" />
              </Label>
              <Input
                  type="textarea"
                  placeholder={intl.formatMessage({ id: "kariotype.placeholder-description" })}
                  defaultValue={state.description}
                  onChange={(event) =>
                    handleInputChange('description', event.target.value)
                  }
                  onBlur={() => setEventBlurDescription(true)}
                  onFocus={() => setEventBlurDescription(false)}
              />
              {/* Tags are not used for now.
              <Label className="mt-4">
                  <IntlMessages id="todo.category-tags" />
              </Label>
              {loadingTags && (
                  <div className="content-load">
                  <div className="loading-category" />
                  <div />
                  <span className="load-label">
                      <IntlMessages id="kariotype.load-tags" />
                  </span>
                  <br />
                  </div>
              )}
              {!loadingTags && <Tags tags={tags} setTags={setTags} /> }
              */}
              <Label className="mt-4">
                <IntlMessages id="kariotype.label-specie" />
              </Label>
              <EditorRadio
                id="specie1"
                name="specieType"
                label={intl.messages['kariotype.specie.animals']}
                checked={state.specieType === 'ANIMALS'}
                onClick={() => handleInputChange('specieType', 'ANIMALS')}
              />
              <EditorRadio
                id="specie2"
                name="specieType"
                label={intl.messages['kariotype.specie.human']}
                checked={state.specieType === 'HUMANS'}
                onClick={() => handleInputChange('specieType', 'HUMANS')}
              />
              <EditorRadio
                id="specie3"
                name="specieType"
                label={intl.messages['kariotype.specie.plants']}
                checked={state.specieType === 'PLANTS'}
                onClick={() => handleInputChange('specieType', 'PLANTS')}
              />
              <Label className="mt-4">
                <IntlMessages id="kariotype.label-order-type" />
              </Label>
              <EditorRadio
                id="order1"
                name="ordenationType"
                label={intl.messages['kariotype.ordenation.size']}
                checked={state.ordenationType === 'SIZE'}
                onClick={() => handleInputChange('ordenationType', 'SIZE')}
              />
              <EditorRadio
                id="order2"
                name="ordenationType"
                label={intl.messages['kariotype.ordenation.class-size']}
                checked={state.ordenationType === 'CLASS_SIZE'}
                onClick={() => handleInputChange('ordenationType', 'CLASS_SIZE')}
              />
              <EditorRadio
                id="order3"
                name="ordenationType"
                label={intl.messages['kariotype.ordenation.index-centromeric']}
                checked={state.ordenationType === 'INDEX_CENTROMERIC'}
                onClick={() => handleInputChange('ordenationType', 'INDEX_CENTROMERIC')}
              />
              <EditorRadio
                id="order4"
                name="ordenationType"
                label={intl.messages['kariotype.ordenation.class-index-centromeric']}
                checked={state.ordenationType === 'CLASS_INDEX_CENTROMERIC'}
                onClick={() => handleInputChange('ordenationType', 'CLASS_INDEX_CENTROMERIC')}
              />
              {/* 
              <Label className="mt-4">
                  <IntlMessages id="ideogram.has-folder-specie" />
              </Label>
              <Switch
                  className="custom-switch custom-switch-primary"
                  checked={checkedPrimary}
                  onChange={(value) => setCheckedPrimary(value)}
              />
              {checkedPrimary && (
                  <>
                      <Label className="mt-4">
                          <IntlMessages id="todo.specie" />
                      </Label>
                      <Select
                          components={{ Input: CustomSelectInput }}
                          className="react-select"
                          classNamePrefix="react-select"
                          name="form-field-name"
                          options={specie.map((item, i) => {
                          return {
                              label: `${item.name}`,
                              value: item.id,
                              key: i,
                          };
                          })}
                          value={state.specie_id}
                          onChange={(event) =>
                            handleInputChange('specie_id', event)
                          }
                      />
                      <Label className="mt-4">
                          <IntlMessages id="ideogram.folder-owner" />
                      </Label>
                      <Select
                          components={{ Input: CustomSelectInput }}
                          className="react-select"
                          classNamePrefix="react-select"
                          name="form-field-name"
                          options={folders.map((item, i) => {
                          return {
                              label: `${item.name}`,
                              value: item.id,
                              key: i,
                          };
                          })}
                          value={state.folder_id}
                          onChange={(event) =>
                            handleInputChange('folder_id', event)
                          }
                      />
                  </>
              )}
              <>
                  <Label className="mt-4">
                      <IntlMessages id="ideogram.has-address" />
                  </Label>
                  <Switch
                      className="custom-switch custom-switch-primary"
                      checked={checkedSecondary}
                      onChange={(value) => setCheckedSecondary(value)}
                  />
                  {checkedSecondary && (
                      <>
                          <AddressForm
                              handleAddress={handleAddress}
                              setAddress={setAddress}
                              address={address}
                              setHolderAddress={setHolderAddress}
                              handleInputChange={handleInputChange}
                              holderAddress={holderAddress}
                              havePermission={havePermission}
                              loadOptions
                          />
                      </>
                  )}
              </>  */}
          </Modal.Body>
          <Modal.Footer>
              <Button color="primary" outline onClick={() => props.handleClose(false)}>
                  <IntlMessages id="kariotype.button-cancel" />
              </Button>
              <Button color="primary" onClick={() => handleValue()} disabled={!fieldOfView || !imageResolution}>
                  <IntlMessages id="kariotype.button-continue" />
              </Button>
          </Modal.Footer>
        </Modal>
    );
};

export default ModalStart;
