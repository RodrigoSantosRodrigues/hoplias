import ptBR from 'date-fns/locale/pt-BR';
import React, { useEffect, useState } from 'react';
import { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { connect } from 'react-redux';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import { NotificationManager } from '../../../components/common/react-notifications';
import AddressFormSetting from '../../../components/forms/AddressFormSetting';
import IntlMessages from '../../../helpers/IntlMessages';
import { getCurrentCustomer } from '../../../helpers/Utils';
import { addTodoItem } from '../../../redux/actions';
import { update } from '../../../services/address-service';

registerLocale('ptBR', ptBR);

const UpdateTodoModal = ({
  modalOpen,
  toggleModal,
  address,
  setCreatedEvent,
  createdEvent,
}) => {
  const [newAddress, setNewAddress] = useState([]);

  useEffect(() => {
    setNewAddress(address);
  }, [address]);

  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleModal}
      wrapClassName="modal-right"
      backdrop="static"
    >
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="todo.edit" />
      </ModalHeader>
      <ModalBody>
        <>
          <AddressFormSetting
            setAddress={setNewAddress}
            address={newAddress}
          />
        </>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="todo.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() =>
            update(address.id, {
              ...newAddress,
              zip_code: newAddress.zipCode
                ? newAddress.zipCode
                : newAddress.zip_code,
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
                    'Endereço atualizado com sucesso!',
                    3000,
                    null,
                    null,
                    ''
                  );
                  setNewAddress([]);
                  toggleModal(false);
                  setCreatedEvent(!createdEvent);
                }
              })
              .catch(console.error)
          }
          disabled={
            !(
              newAddress.name?.length > 0 &&
              newAddress.zip_code?.length > 0
            )
          }
        >
          <IntlMessages id="todo.submit" />
        </Button>{' '}
      </ModalFooter>
    </Modal>
  );
};

const mapStateToProps = ({ todoApp }) => {
  const { labels, categories } = todoApp;
  return {
    labels,
    categories,
  };
};
export default connect(mapStateToProps, {
  addTodoItemAction: addTodoItem,
})(UpdateTodoModal);
