import Switch from 'rc-switch';
import 'rc-switch/assets/index.css';
import React, { useEffect, useState } from 'react';
import 'react-datepicker/dist/react-datepicker.css';
import {
  Button,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from 'reactstrap';
import { NotificationManager } from '../../../components/common/react-notifications';
import AddressForm from '../../../components/forms/AddressForm';
import { FormikTagsInput } from '../FormikFields';
import IntlMessages from '../../../helpers/IntlMessages';
import {
  create as createAddress,
  createGroup,
} from '../../../services/address-service';
import { create, update } from '../../../services/specie-service';

const AddNewModal = ({
  modalOpen,
  toggleModal,
  specie,
  setCreatedEvent,
  createdEvent,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [scientificName, setScientificName] = useState('');
  const [family, setFamily] = useState('');
  const [habitat, setHabitat] = useState('');
  const [endangered, setEndangered] = useState(false);
  const [conservationStatus, setConservationStatus] = useState('');
  const [externalId, setExternalId] = useState('');
  const [commonNames, setCommonNames] = useState([]);

  const [editSpecie, setEditUser] = useState(false);
  const [checkedAddess, setCheckedAddress] = useState(false);
  const [holderAddress, setHolderAddress] = useState(undefined);
  const [address, setAddress] = useState([]);

  useEffect(() => {
    setEditUser(!!specie?.name);
    setName(specie?.name ? specie.name : '');
    setDescription(specie?.description ? specie.description : '');
    setScientificName(specie?.scientific_name ? specie.scientific_name : '');
    setFamily(specie?.family ? specie.family : '');
    setHabitat(specie?.habitat ? specie.habitat : '');
    setEndangered(specie?.endangered ? specie.endangered : false);
    setConservationStatus(
      specie?.conservation_status ? specie.conservation_status : ''
    );
    setExternalId(
      specie?.external_id ? specie?.external_id : ''
    );
    setCommonNames(specie?.common_names ? specie.common_names : []);
    setAddress(specie?.address ? specie.address : []);
  }, [specie]);

  function verifyAddressFields() {
    return (
      address?.name?.length > 0 &&
      address?.zipCode?.length > 0 &&
      address?.neighborhood?.length > 0 &&
      address?.state?.length > 0 &&
      address?.city?.length > 0
    );
  }

  function verifyHolderAddress() {
    return holderAddress !== undefined;
  }

  function handleAddress(specie) {
    if (verifyHolderAddress()) {
      createGroup({
        ...holderAddress.value,
        specie_id: specie,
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
              'Grupo',
              'Grupo cadastrado com sucesso!',
              3000,
              null,
              null,
              ''
            );
            setHolderAddress([]);
            toggleModal(false);
          }
        })
        .catch((error) => {
          setHolderAddress([]);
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
    } else if (verifyAddressFields() && checkedAddess) {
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
              'Endereço',
              'Endereço cadastrado com sucesso!',
              3000,
              null,
              null,
              ''
            );
            setAddress([]);
            toggleModal(false);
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
    } else if (checkedAddess) {
      setCheckedAddress(false);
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

  const handleItemsChange = (name, common) => {
    setCommonNames(common);
  };

  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleModal}
      wrapClassName="modal-right"
      backdrop="static"
    >
      <ModalHeader toggle={toggleModal}>
        <IntlMessages
          id={
            editSpecie
              ? 'pages.edit-new-modal-title'
              : 'pages.add-new-modal-title'
          }
        />
      </ModalHeader>
      <ModalBody>
        <Label className="mt-4">
          <IntlMessages id="pages.specie-name" />
        </Label>
        <Input value={name} onChange={(e) => setName(e.target.value)} />
        <Label className="mt-4">
          <IntlMessages id="pages.description" />
        </Label>
        <Input value={description} onChange={(e) => setDescription(e.target.value)} />
        <Label className="mt-4">
          <IntlMessages id="pages.scientific-name" />
        </Label>
        <Input
          value={scientificName}
          onChange={(e) => setScientificName(e.target.value)}
        />
        <Label className="mt-4">
          <IntlMessages id="pages.family-name" />
        </Label>
        <Input
          value={family}
          onChange={(e) => setFamily(e.target.value)}
        />
        <Label className="mt-4">
          <IntlMessages id="pages.habitat-natural" />
        </Label>
        <Input value={habitat} onChange={(e) => setHabitat(e.target.value)} />
        <Label className="mt-4">
          <IntlMessages id="pages.conservation-status" />
        </Label>
        <Input
          value={conservationStatus}
          onChange={(e) => setConservationStatus(e.target.value)}
        />
        <Label className="mt-4">
          <IntlMessages id="pages.id-external" />
        </Label>
        <Input
          value={externalId}
          onChange={(e) => setExternalId(e.target.value)}
        />
        <Label className="mt-4">
          <IntlMessages id="pages.common-names" />
        </Label>
        <FormikTagsInput
          name="commonnames"
          value={commonNames}
          onChange={handleItemsChange}
          onBlur={() => {}}
        />
        <Label className="mt-4">
          <IntlMessages id="pages.endangered-status" />
        </Label>
        <Switch
          className="custom-switch custom-switch-primary"
          checked={endangered}
          onChange={(value) => setEndangered(value)}
        />
        {!editSpecie && (
          <>
            <Label className="mt-4">
              <IntlMessages id="pages.has-address" />
            </Label>
            <Switch
              className="custom-switch custom-switch-primary"
              checked={checkedAddess}
              onChange={(value) => setCheckedAddress(value)}
            />
          </>
        )}
        {checkedAddess && (
          <>
            <AddressForm
              setAddress={setAddress}
              address={address}
              setHolderAddress={setHolderAddress}
              holderAddress={holderAddress}
              havePermission={true}
              loadOptions
            />
          </>
        )}
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        {editSpecie ? (
          <Button
            color="primary"
            onClick={() =>
              update(specie.id, {
                name,
                description,
                scientific_name: scientificName,
                family,
                habitat,
                endangered,
                conservation_status: conservationStatus,
                external_id: externalId,
                common_names: commonNames,
              })
                .then((response) => {
                  if (response === false) {
                    NotificationManager.warning(
                      <IntlMessages id="label.error" />,
                      <IntlMessages id="pages.error-update" />,
                      3000,
                      null,
                      null,
                      ''
                    );
                  }
                  if (response.status === 200) {
                    NotificationManager.success(
                      <IntlMessages id="pages.specie-id" />,
                      <IntlMessages id="todo.created" />,
                      3000,
                      null,
                      null,
                      ''
                    );
                    setCreatedEvent(!createdEvent);
                    setDescription('');
                    setScientificName('');
                    setFamily('');
                    setHabitat('');
                    setEndangered(false);
                    setConservationStatus('');
                    setExternalId('');
                    setCommonNames([]);
                    toggleModal(false);
                  }
                })
                .catch(console.error)
            }
            disabled={
              name.length === 0 ||
              description.length === 0
            }
          >
            <IntlMessages id="pages.submit" />
          </Button>
        ) : (
          <Button
            color="primary"
            onClick={() =>
              create({
                name,
                description,
                scientific_name: scientificName,
                family,
                habitat,
                endangered,
                conservation_status: conservationStatus,
                external_id: externalId,
                common_names: commonNames,
              })
                .then((response) => {
                  if (response.status === 200) {
                    handleAddress(response.data.data.id);
                    NotificationManager.success(
                      <IntlMessages id="pages.specie-id" />,
                      <IntlMessages id="todo.created" />,
                      3000,
                      null,
                      null,
                      ''
                    );
                    setCreatedEvent(!createdEvent);
                    setDescription('');
                    setScientificName('');
                    setFamily('');
                    setHabitat('');
                    setEndangered(false);
                    setConservationStatus('');
                    setExternalId('');
                    setCommonNames([]);
                    toggleModal(false);
                  }
                  if (response.status !== 200) {
                    NotificationManager.warning(
                      <IntlMessages id="label.error" />,
                      <IntlMessages id="pages.error-create" />,
                      3000,
                      null,
                      null,
                      ''
                    );
                  }
                })
                .catch((error) => {
                  if (error.response) {
                    NotificationManager.warning(
                      <IntlMessages id="label.error" />,
                      error.response.data.message,
                      3000,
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
                })
            }
            disabled={
              name.length === 0 ||
              description.length === 0
            }
          >
            <IntlMessages id="pages.submit" />
          </Button>
        )}{' '}
      </ModalFooter>
    </Modal>
  );
};

export default AddNewModal;
