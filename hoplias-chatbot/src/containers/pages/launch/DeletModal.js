import React, { useState } from 'react';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import IntlMessages from '../../../helpers/IntlMessages';
import { deletekariotypesSequentially } from '../../../services/kariotype-service';
import { NotificationManager } from '../../../components/common/react-notifications';

const DeletModal = ({ modalOpen, toggleModal, kariotypes, addEvent, setAddEvent }) => {
  const [loading, setLoading] = useState(false);

  return (
    <Modal isOpen={modalOpen} toggle={toggleModal}>
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="pages.delet-modal-title" />
      </ModalHeader>
      <ModalBody>
        <p>{`Você tem certeza que deseja remover ${kariotypes.length === 1 ? '1 lançamento?' : kariotypes.length + 'lançamentos?'} Essa alteração não pode ser desfeita.`}</p>
        {kariotypes.map((kariotype) => {
          return (<p key=''>{`${kariotype.id} - ${kariotype.name}`}</p>); 
        })}
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={(e) => {
            e.preventDefault();
            setLoading(true);
            deletekariotypesSequentially(kariotypes, () => {
              setLoading(false);
              setAddEvent(!addEvent);
              NotificationManager.success(
                'Success',
                'Removed of success!',
                3000,
                null,
                null,
                ''
              );
              toggleModal();
            });
          }}
        >
          <IntlMessages id="pages.delet-modal-button" />
        </Button>
        {loading && (<div className="loading" />)}
      </ModalFooter>
    </Modal>
  );
};

export default DeletModal;
