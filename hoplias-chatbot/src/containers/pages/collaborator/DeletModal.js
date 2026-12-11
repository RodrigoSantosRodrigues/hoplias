import React from 'react';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';

import { NotificationManager } from '../../../components/common/react-notifications';
import IntlMessages from '../../../helpers/IntlMessages';
import { removeFromTeam } from '../../../services/team-service';

const DeletModal = ({ modalOpen, toggleModal, invitation, addEvent, setAddEvent }) => {
  return (
    <Modal isOpen={modalOpen} toggle={toggleModal}>
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="pages.delet-modal-title" />
      </ModalHeader>
      <ModalBody>
        <p>Você tem certeza que deseja remover o membro do espaço de equipe?</p>
        <p>{`${invitation.id} - ${invitation.email}`}</p>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() => {
            removeFromTeam(invitation.team_id, invitation.guest_user_id).then((data) => {
              setAddEvent(!addEvent);
              NotificationManager.success(
                'Membro de equipe',
                'Membro de equipe removido com sucesso!',
                3000,
                null,
                null,
                ''
              );
              toggleModal();
            });;
          }}
        >
          <IntlMessages id="pages.delet-modal-button" />
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default DeletModal;
