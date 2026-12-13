import React, { useState } from 'react';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import { NotificationManager } from '../../../components/common/react-notifications';
import AddressFormSetting from '../../../components/forms/AddressFormSetting';
import IntlMessages from '../../../helpers/IntlMessages';
import { getCurrentCustomer } from '../../../helpers/Utils';
import { create as createAddress } from '../../../services/address-service';

const AddNewModal = ({
  modalOpen,
  toggleModal,
  setCreatedEvent,
  createdEvent,
}) => {
  const [address, setAddress] = useState({});

  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleModal}
      wrapClassName="modal-right"
      backdrop="static"
    >
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="pages.add-new-modal-title" />
      </ModalHeader>
      <ModalBody>
        <>
          <AddressFormSetting
            setAddress={setAddress}
            address={address}
          />
        </>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() =>
            createAddress({
              ...address,
              zip_code: address.zipCode,
            })
              .then((response) => {
                if (response.status !== 200) {
                  NotificationManager.warning(
                    <IntlMessages id="label.error" />,
                    response.data.message,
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
                  setAddress([]);
                  toggleModal(false);
                  setCreatedEvent(!createdEvent);
                }
              })
              .catch(console.error)
          }
          disabled={
            !(
              address.name?.length > 0 &&
              address.zipCode?.length > 0
            )
          }
        >
          <IntlMessages id="pages.submit" />
        </Button>{' '}
      </ModalFooter>
    </Modal>
  );
};

export default AddNewModal;
