import React from 'react';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import IntlMessages from '../../../helpers/IntlMessages';
import { deleteSequentially } from '../../../services/folder-service';
import { NotificationManager } from '../../../components/common/react-notifications';

const DeletModal = ({ modalOpen, toggleModal, folders, addEvent, setAddEvent }) => {
  return (
    <Modal isOpen={modalOpen} toggle={toggleModal}>
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="pages.delet-modal-title" />
      </ModalHeader>
      <ModalBody>
        <p>{`Você tem certeza que deseja remover ${folders.length === 1 ? '1 pasta?' : folders.length + ' pastas?'} Essa alteração não pode ser desfeita.`}</p>
        {folders.map((folder) => {
          return (<p key=''>{`${folder.id} - ${folder.name}`}</p>); 
        })}
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() => {
            deleteSequentially(folders, () => {
              setAddEvent(!addEvent);
              NotificationManager.success(
                'Pasta',
                'Pasta removido com sucesso!',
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
