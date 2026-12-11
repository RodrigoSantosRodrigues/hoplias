import React, { useState } from 'react';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader, Input, Label } from 'reactstrap';
import { useIntl } from 'react-intl';

import { NotificationManager } from '../../../components/common/react-notifications';
import AddressFormSetting from '../../../components/forms/AddressFormSetting';
import IntlMessages from '../../../helpers/IntlMessages';
import { getCurrentCustomer } from '../../../helpers/Utils';
import { create } from '../../../services/team-service';

const AddNewModal = ({
  modalOpen,
  toggleModal,
  setCreatedEvent,
  createdEvent,
}) => {
  const intl = useIntl();

  const [team, setTeam] = useState({});

  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleModal}
      wrapClassName="modal-right"
      backdrop="static"
    >
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="add-team.label" />
      </ModalHeader>
      <ModalBody>
        <Label className="mt-4">
          <IntlMessages id="team.name" />
        </Label>
        <Input
          value={team.name}
          placeholder={intl.formatMessage({ id: "team.placeholder-name" })}
          onChange={(e) => setTeam({ ...team, name: e.target.value })}
        />
        <Label className="mt-4">
          <IntlMessages id="team.description" />
        </Label>
        <Input
          value={team.description}
          placeholder={intl.formatMessage({ id: "team.placeholder-description" })}
          onChange={(e) => setTeam({ ...team, description: e.target.value })}
        />
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() =>
            create({
              ...team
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
                    'Equipe',
                    'Equipe criada com sucesso!',
                    3000,
                    null,
                    null,
                    ''
                  );
                  setTeam([]);
                  toggleModal(false);
                  setCreatedEvent(!createdEvent);
                }
              })
              .catch(console.error)
          }
          disabled={
            !(
              team.name?.length > 0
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
