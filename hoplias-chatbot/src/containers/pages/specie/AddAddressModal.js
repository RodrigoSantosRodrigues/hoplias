import React, { useState, useEffect } from 'react';
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input,
  Label,
} from 'reactstrap';
import { NotificationManager } from '../../../components/common/react-notifications';
import IntlMessages from '../../../helpers/IntlMessages';
import { create, update } from '../../../services/address-service';

const AddAddressModal = ({
  modalOpen,
  toggleModal,
  data,
  setCreatedEvent,
  createdEvent,
  specie,
}) => {
  const [name, setName] = useState('');
  const [zipCode, setZipCode] = useState('39685000');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState(null);
  const [neighborhood, setNeighborhood] = useState('');
  const [state, setState] = useState('MG');
  const [city, setCity] = useState('Angelândia ');
  const [complement, setComplement] = useState('');
  const [specieId, setspecieId] = useState(specie);
  const [editData, setEditData] = useState(false);

  useEffect(() => {
    setEditData(!!data?.name);
    setName(data?.name ? data.name : '');
    setZipCode(data?.zip_code ? data.zip_code : '39685000'); //eslint-disable-line
    setStreet(data?.street ? data.street : '');
    setNumber(data?.number ? data.number : null);
    setNeighborhood(data?.neighborhood ? data.neighborhood : '');
    setState(data?.state ? data.state : 'MG');
    setCity(data?.city ? data.city : 'Angelândia');
    setComplement(data?.complement ? data.complement : '');
  }, [data]);

  useEffect(() => {
    setspecieId(specie);
  }, [specie]);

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
            editData
              ? 'pages.edit-new-modal-title'
              : 'pages.add-new-modal-title'
          }
        />
      </ModalHeader>
      <ModalBody>
        <Label>
          <IntlMessages id="pages.name-address" />
        </Label>
        <Input value={name} onChange={(e) => setName(e.target.value)} />
        <Label>
          <IntlMessages id="pages.zip-code" />
        </Label>
        <Input value={zipCode} onChange={(e) => setZipCode(e.target.value)} />
        <Label>
          <IntlMessages id="pages.street" />
        </Label>
        <Input value={street} onChange={(e) => setStreet(e.target.value)} />
        <Label>
          <IntlMessages id="pages.number" />
        </Label>
        <Input
          type="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <Label>
          <IntlMessages id="pages.neighborhood" />
        </Label>
        <Input
          value={neighborhood}
          onChange={(e) => setNeighborhood(e.target.value)}
        />
        <Label>
          <IntlMessages id="pages.state" />
        </Label>
        <Input value={state} onChange={(e) => setState(e.target.value)} />
        <Label>
          <IntlMessages id="pages.city" />
        </Label>
        <Input value={city} onChange={(e) => setCity(e.target.value)} />
        <Label>
          <IntlMessages id="pages.complement" />
        </Label>
        <Input
          value={complement}
          onChange={(e) => setComplement(e.target.value)}
        />
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        {editData ? (
          <Button
            color="primary"
            onClick={() =>
              update(data.id, {
                name,
                zip_code: zipCode,
                street,
                number,
                neighborhood,
                state,
                city,
                complement,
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
                      'Endereço',
                      'Endereço editado com sucesso!',
                      3000,
                      null,
                      null,
                      ''
                    );
                    setCreatedEvent(!createdEvent);
                    setZipCode('');
                    setStreet('');
                    setNumber('');
                    setNeighborhood('');
                    setState('');
                    setCity('');
                    setComplement('');
                    toggleModal(false);
                  }
                })
                .catch(console.error)
            }
            disabled={
              name.length === 0 ||
              zipCode.length === 0 ||
              neighborhood.length === 0 ||
              state.length === 0 ||
              city.length === 0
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
                zip_code: zipCode,
                street,
                number,
                neighborhood,
                state,
                city,
                complement,
                specie_id: specieId,
              })
                .then((response) => {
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

                  if (response.status === 200) {
                    NotificationManager.success(
                      'Endereço',
                      'Endereço cadastrado com sucesso!',
                      3000,
                      null,
                      null,
                      ''
                    );
                    setCreatedEvent(!createdEvent);
                    setName('');
                    setZipCode('');
                    setStreet('');
                    setNeighborhood('');
                    setState('');
                    setCity('');
                    setComplement('');
                    toggleModal(false);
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
              zipCode.length === 0 ||
              neighborhood.length === 0 ||
              state.length === 0 ||
              city.length === 0
            }
          >
            <IntlMessages id="pages.submit" />
          </Button>
        )}{' '}
      </ModalFooter>
    </Modal>
  );
};

export default AddAddressModal;
