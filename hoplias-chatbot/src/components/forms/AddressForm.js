/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import { Input, Label, Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import CustomSelectInput from '../common/CustomSelectInput';
import IntlMessages from '../../helpers/IntlMessages';
import { getAll } from '../../services/address-service';
import { NotificationManager } from '../common/react-notifications';

const AddressForm = ({
  handleAddress,
  setAddress,
  address,
  setHolderAddress,
  handleInputChange,
  holderAddress,
  openForms,
  havePermission,
  loadOptions,
}) => {
  const [addressOptions, setAddressOptions] = useState([]);
  const [loadingAddress, setLoadingAddress] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [newAddress, setNewAddress] = useState({});
  
  const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedPageSize, setSelectedPageSize] = useState(100);
    const [selectedOrderOption, setSelectedOrderOption] = useState({
        column: 'name',
        label: 'Nome da pasta',
    });

  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };

  useEffect(() => {
    async function fetchAddress() {
      if (!loadOptions) {
        setOpenForm(true);
        return;
      }
      setLoadingAddress(true);
      try {
        const response = await getAll(selectedPageSize, selectedOrderOption, currentPage, search);
        const addresses = response.data.addresses.map((ad) => {
          return {
            value: ad.id,
            label: ad.name,
          };
        });
        setAddressOptions(addresses);
      } catch (error) {
        console.error(error);
      } finally {
        if (openForms) {
          setOpenForm(true);
        }
        setLoadingAddress(false);
      }
    }

    fetchAddress();
  }, []);

  const formatZipCode = (value) => {
    const numericValue = value.replace(/\D/g, '');
    if (numericValue.length <= 8) {
      return numericValue.replace(/(\d{5})(\d{0,3})/, '$1-$2');
    }
    return numericValue.slice(0, 9).replace(/(\d{5})(\d{0,3})/, '$1-$2');
  };

  const handleZipCodeChange = (e) => {
    const newValue = e.target.value;
    const formattedValue = formatZipCode(newValue);
    setNewAddress({ ...newAddress, zipCode: formattedValue });
  };

  const createAddress = () => {
    setAddress(newAddress);
    handleAddress();
    toggleModal();
  };

  return (
    <>
      {/* {openForm === false && ( */}
        <>
          <Label className="mt-4">
            <IntlMessages id="ideogram.select-address" />
          </Label>
          {loadingAddress ? (
            <div>Carregando endereços...</div>
          ) : (
            <Select
              components={{ Input: CustomSelectInput }}
              className="react-select"
              classNamePrefix="react-select"
              options={addressOptions}
              value={holderAddress}
              isClearable
              isSearchable
              placeholder={<>Buscar pelo nome</>}
              onChange={(selectedOption) => { 
                setHolderAddress(selectedOption);
                handleInputChange('address_id', selectedOption.value)
              }}
            />
          )}
          {/* {havePermission && (
            <p
              href="#"
              rel="noreferrer"
              target="_blank"
              style={{ textDecoration: 'underline', cursor: 'pointer' }}
              onClick={() => {
                setOpenForm(true);
                setModalOpen(true);
              }}
            >
              Não encontrou o local? Cadastre um novo.
            </p>
          )} */}
        </>
      {/* )} */}
      {openForm && havePermission && (
        <Modal
          isOpen={modalOpen}
          toggle={toggleModal}
          wrapClassName="modal-right"
          backdrop="static"
        >
        <ModalHeader toggle={toggleModal}>
          <IntlMessages id="pages.modal-title-add-address" />
        </ModalHeader>
        <ModalBody>
        <>
          <Label className="mt-4">
            <IntlMessages id="pages.name-address" />
          </Label>
          <Input
            value={newAddress.name}
            placeholder=""
            onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
          />
          <Label className="mt-4">
            <span style={{ marginRight: '0.5rem' }}>
              <IntlMessages id="pages.zip-code" />
            </span>
            {/* <a
              href="https://buscacepinter.correios.com.br/app/endereco/index.php"
              rel="noopener noreferrer"
              target="_blank"
              style={{ textDecoration: 'underline' }}
            >
              <IntlMessages id="ideogram.zip-code-question" />
            </a> */}
          </Label>
          <Input
            value={newAddress.zipCode ? newAddress.zipCode : newAddress.zip_code}
            placeholder=""
            onChange={handleZipCodeChange}
          />
          <Label className="mt-4">
            <IntlMessages id="pages.street" />
          </Label>
          <Input
            value={newAddress.street}
            placeholder=""
            onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
          />
          <Label className="mt-4">
            <IntlMessages id="pages.number" />
          </Label>
          <Input
            type="number"
            value={newAddress.number}
            placeholder=""
            onChange={(e) => setNewAddress({ ...newAddress, number: e.target.value })}
          />
          <Label className="mt-4">
            <IntlMessages id="pages.neighborhood" />
          </Label>
          <Input
            value={newAddress.neighborhood}
            placeholder=""
            onChange={(e) =>
              setNewAddress({ ...newAddress, neighborhood: e.target.value })
            }
          />
          <Label className="mt-4">
            <IntlMessages id="pages.state" />
          </Label>
          <Input
            value={newAddress.state}
            placeholder=""
            onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
          />
          <Label className="mt-4">
            <IntlMessages id="pages.city" />
          </Label>
          <Input
            value={newAddress.city}
            placeholder=""
            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
          />
          <Label className="mt-4">
            <IntlMessages id="pages.complement" />
          </Label>
          <Input
            value={newAddress.complement}
            placeholder=""
            onChange={(e) => {
              setNewAddress({ ...newAddress, complement: e.target.value });
            }}
          />
            <Label className="mt-4">
            <IntlMessages id="pages.latitude" />
          </Label>
          <Input
            value={newAddress.complement}
            placeholder="Ex: -3.7172"
            onChange={(e) => {
              setNewAddress({ ...newAddress, latitude: e.target.value });
            }}
          />
            <Label className="mt-4">
            <IntlMessages id="pages.longitude" />
          </Label>
          <Input
            value={newAddress.complement}
            placeholder="Ex: -38.5434"
            onChange={(e) => {
              setNewAddress({ ...newAddress, longitude: e.target.value });
            }}
          />
        </>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" outline onClick={() => createAddress()}>
            <IntlMessages id="pages.save-address" />
          </Button>
        </ModalFooter>
      </Modal>
      )}
    </>
  );
};

export default AddressForm;
