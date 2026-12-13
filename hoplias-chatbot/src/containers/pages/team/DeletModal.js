import React from 'react';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import IntlMessages from '../../../helpers/IntlMessages';
import { deleteSequentially } from '../../../services/address-service';
import { NotificationManager } from '../../../components/common/react-notifications';

const DeletModal = ({ modalOpen, toggleModal, teams, addEvent, setAddEvent }) => {
  return (
    <Modal isOpen={modalOpen} toggle={toggleModal}>
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="pages.delet-modal-title" />
      </ModalHeader>
      <ModalBody>
        <p>{`Você tem certeza que deseja remover ${teams.length === 1 ? '1 equipe?' : teams.length + ' equipes?'} Essa alteração não pode ser desfeita.`}</p>
        {teams.map((item) => {
          return (<p key=''>{`${item.id} - ${item.name}`}</p>); 
        })}
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() => {
            deleteSequentially(teams, () => {
              setAddEvent(!addEvent);
              NotificationManager.success(
                'Endereço',
                'Endereço removido com sucesso!',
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
      </ModalFooter>
    </Modal>
  );
};

export default DeletModal;
