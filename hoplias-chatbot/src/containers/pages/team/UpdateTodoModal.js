import ptBR from 'date-fns/locale/pt-BR';
import React, { useEffect, useState } from 'react';
import { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useIntl } from 'react-intl';
import { connect } from 'react-redux';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader, Input, Label } from 'reactstrap';

import { NotificationManager } from '../../../components/common/react-notifications';
import AddressFormSetting from '../../../components/forms/AddressFormSetting';
import IntlMessages from '../../../helpers/IntlMessages';
import { getCurrentCustomer } from '../../../helpers/Utils';
import { addTodoItem } from '../../../redux/actions';
import { update } from '../../../services/team-service';

registerLocale('ptBR', ptBR);

const UpdateTodoModal = ({
  modalOpen,
  toggleModal,
  team: newTeam,
  setCreatedEvent,
  createdEvent,
}) => {
  const intl = useIntl();

  const [team, setTeam] = useState([]);

  useEffect(() => {
    setTeam(newTeam);
  }, [newTeam]);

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
          <IntlMessages id="todo.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() =>
            update(team.id, {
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
                    'Equipe atualizada com sucesso!',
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
