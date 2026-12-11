import React from 'react';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import IntlMessages from '../../../helpers/IntlMessages';
import { exitTeam } from '../../../services/team-service';
import { NotificationManager } from '../../../components/common/react-notifications';

const ExitModal = ({ modalOpen, toggleModal, teams, addEvent, setAddEvent }) => {
  return (
    <Modal isOpen={modalOpen} toggle={toggleModal}>
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="pages.delet-modal-title" />
      </ModalHeader>
      <ModalBody>
        <p>{`Você tem certeza que deseja sair do espaço de equipe? Essa alteração não pode ser desfeita.`}</p>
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
            exitTeam(teams[0].id).then((data) => {
              setAddEvent(!addEvent);
              NotificationManager.success(
                'Espaço de equipe',
                'Espaço de equipe removido com sucesso!',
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

export default ExitModal;
