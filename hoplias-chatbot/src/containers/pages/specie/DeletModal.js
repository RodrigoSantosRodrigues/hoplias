import React from 'react';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import IntlMessages from '../../../helpers/IntlMessages';
import { deleteSequentially } from '../../../services/specie-service';
import { NotificationManager } from '../../../components/common/react-notifications';

const DeletModal = ({ modalOpen, toggleModal, species, addEvent, setAddEvent }) => {
  return (
    <Modal isOpen={modalOpen} toggle={toggleModal}>
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="pages.delet-modal-title" />
      </ModalHeader>
      <ModalBody>
        <p>{`Você tem certeza que deseja remover ${species.length === 1 ? '1 Espécie?' : species.length + ' Espécies?'} Essa alteração não pode ser desfeita.`}</p>
        <p>{'Pode haver registros lançados para esta Espécie, essa operação não é aconselhável.'}</p>
        {species.map((specie) => {
          return (<p key=''>{`${specie.id} - ${specie.name}`}</p>); 
        })}
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() => {
            deleteSequentially(species, () => {
              setAddEvent(!addEvent);
              NotificationManager.success(
                'Espécie',
                'Espécie removido com sucesso!',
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
