import classNames from 'classnames';
import React, { useEffect, useState } from 'react';
import {
  Button,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
} from 'reactstrap';
import Select from 'react-select';

import CustomSelectInput from '../../../components/common/CustomSelectInput';
import { NotificationManager } from '../../../components/common/react-notifications';
import IntlMessages from '../../../helpers/IntlMessages';
import { rules as defaultRules } from '../../../helpers/Rules';
import { getSelectedAccount, calculateTotalPage } from '../../../helpers/Utils';
import { createInvitation, updateInvitation } from '../../../services/team-service'; 

const AddNewModal = ({
  modalOpen,
  toggleModal,
  invitation,
  setCreatedEvent,
  createdEvent,
}) => {
  const selectedAccount = getSelectedAccount();

  const rolesList = [
    "KARIOTYPE",
    "IDEOGRAM",
    "FOLDER",
    "SPECIE",
  ]

  const [teamId, setTeamId] = useState(selectedAccount.id);
  const [id, setId] = useState('');
  const [email, setEmail] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [roles, setRoles] = useState(rolesList);
  const [rules, setRules] = useState(defaultRules);
  const [revoked, setRevoked] = useState(false);
  const [actived, setActived] = useState(false);
  const [editUser, setEditUser] = useState(false);
  const [changedList, setChangedList] = useState(false);
  const [activeTab, setActiveTab] = useState('forms');

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPageSize, setSelectedPageSize] = useState(100);
  const [selectedOrderOption] = useState({
    column: 'name'
  });
  const [totalItemCount, setTotalItemCount] = useState(0);
  const [totalPage, setTotalPage] = useState(1);
  const [search, setSearch] = useState('');
  const [items, setItems] = useState([])

  useEffect(() => {
    if (invitation) {
      setEditUser(!!invitation?.id);
      setId(invitation?.id ? invitation.id : '');
      setTeamId(invitation?.team_id ? invitation.team_id : '')
      setEmail(invitation?.email ? invitation.email : '');
      setRoles(invitation?.roles ? invitation.roles : rolesList);
      setRules(invitation?.rules ? invitation.rules : defaultRules);
      setActived(invitation?.actived ? invitation.actived : false);
      setRevoked(invitation?.revoked ? invitation.revoked : false);
    }
  }, [invitation]);

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const handleEmailBlur = () => {
    setIsEmailValid(validateEmail(email));
  };

  function verifyRoles(type, checked) {
    if (checked) {
      if (!roles.includes(type)) {
        roles.push(type);
        setRoles(roles);
        setChangedList(!changedList);
      }
    } else {
      setRoles(roles.filter((item) => item !== type));
      setChangedList(!changedList);
    }
  }

  const verifyRules = (type, checked) => {
    if (checked) {
      if (!rules.includes(type)) {
        setRules([...rules, type]);
      }
    } else {
      setRules(rules.filter((item) => item !== type));
    }
    setChangedList(!changedList);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedPageSize, selectedOrderOption]);

  useEffect(() => {
    async function fetchData() {
      // getBySearch(selectedPageSize, selectedOrderOption, currentPage, search)
      //   .then((res) => {
      //     return res.data;
      //   })
      //   .then((data) => {
      //     setTotalPage(calculateTotalPage(data.total, data.size));
      //     setItems(data.teams);
      //     setTotalItemCount(data.total);
      //   })
      //   .catch((error) => {
      //     if (error?.response?.status === 403) {
      //       NotificationManager.warning(
      //         '',
      //         <IntlMessages id="notification.list-users-not-auth" />,
      //         3000,
      //         null,
      //         null,
      //         ''
      //       );
      //     } else {
      //       NotificationManager.error(
      //         <IntlMessages id="label.error" />,
      //         <IntlMessages id="notification.list-users" />,
      //         3000,
      //         null,
      //         null,
      //         ''
      //       );
      //     }
      //   });
        setItems([selectedAccount]);
        setTeamId(selectedAccount.id)
    }
    fetchData();
  }, [
    selectedPageSize,
    currentPage,
    selectedOrderOption,
    search,
  ]);

  const handleInputChange = (value) => {
    setSearch(value)
  };

  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleModal}
      wrapClassName="modal-right"
      backdrop="static"
    >
      <ModalHeader toggle={toggleModal}>
        <IntlMessages
          id={
            editUser
              ? 'pages.edit-new-modal-title'
              : 'pages.add-new-modal-title'
          }
        />
      </ModalHeader>
      <ModalBody>
        <Nav tabs className="card-header-tabs ">
          <NavItem>
            <NavLink
              className={classNames({
                active: activeTab === 'forms',
                'nav-link': true,
              })}
              onClick={() => setActiveTab('forms')}
              to="#"
              location={{}}
            >
              <IntlMessages id="pages.data-invite" />
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              className={classNames({
                active: activeTab === 'acessLevel',
                'nav-link': true,
              })}
              onClick={() => setActiveTab('acessLevel')}
              to="#"
              location={{}}
            >
              <IntlMessages id="pages.permissions" />
            </NavLink>
          </NavItem>
        </Nav>
        <br />
        <TabContent activeTab={activeTab}>
          <TabPane tabId="forms">
            <Label>
              <IntlMessages id="pages.email" />
            </Label>
            {!isEmailValid && (
              <span style={{ color: 'red', fontSize: '12px', marginLeft: '1rem' }}>
                Por favor, insira um email válido.
              </span>
            )}
            <Input value={email} onBlur={handleEmailBlur} onChange={(e) => setEmail(e.target.value)} type='email' />
            <Label className="mt-4">
              <IntlMessages id="menu.team" />
            </Label>
            <Select
              components={{ Input: CustomSelectInput }}
              className="react-select"
              classNamePrefix="react-select"
              name="form-field-name"
              options={items.map((item, i) => {
                return {
                  label: item.name,
                  value: item.id,
                  key: i,
                };
              })}
              value={{ 
                label: selectedAccount.name,
                value: selectedAccount.id,
                key: 0
              }}
              onChange={(item) => setTeamId(item.value)
              }
              onMenuScrollToBottom={() => {
                if (currentPage < totalPage) setCurrentPage((prevPage) => prevPage + 1);
              }}
              onInputChange={handleInputChange}
              noOptionsMessage={() => 'Nenhum resultado encontrado'}
            />
            {editUser && !actived && (
              <>
                <Label className="mt-4">
                  <IntlMessages id="pages.status" />
                </Label>
                <Input
                  type="radio"
                  id="exCustomRadio"
                  name="customRadio"
                  label="Cancelar convite"
                  value
                  onChange={(e) => setRevoked(e.target.value)}
                />
                {/* <Input
                  type="radio"
                  id="exCustomRadio2"
                  name="customRadio"
                  label="Acesso ativo"
                  value={false}
                  onChange={(e) => setRevoked(e.target.value)}
                /> */}
              </>
            )}
          </TabPane>
          <TabPane tabId="acessLevel">
            <Label className="mt-4" id="exCustomCheckbox">
              <IntlMessages id="pages.roles" />
            </Label>
            <div>
              <Input
                type="checkbox"
                id="administrator"
                label="Administrador (Todos os acessos)"
                defaultChecked={roles.includes("ADMINISTRATOR")}
                onChange={(e) => verifyRoles("ADMINISTRATOR", e.target.checked)}
              />
              <Input
                type="checkbox"
                id="settings"
                label="Configurações"
                defaultChecked={roles.includes("SETTINGS")}
                onChange={(e) => verifyRoles("SETTINGS", e.target.checked)}
              />
              <Input
                type="checkbox"
                id="kariotype"
                label="Cariotipos"
                defaultChecked={roles.includes("KARIOTYPE")}
                onChange={(e) => verifyRoles("KARIOTYPE", e.target.checked)}
              />
              {roles.includes("KARIOTYPE") && (
                <div className="ml-3">
                  <Input
                    type="checkbox"
                    id="editKariotype"
                    label="Editar Cariotipos"
                    defaultChecked={rules.includes("EDIT_KARIOTYPE")}
                    onChange={(e) => verifyRules("EDIT_KARIOTYPE", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="addKariotype"
                    label="Adicionar Cariotipos"
                    defaultChecked={rules.includes("ADD_KARIOTYPE")}
                    onChange={(e) => verifyRules("ADD_KARIOTYPE", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="viewKariotype"
                    label="Visualizar Cariotipos"
                    defaultChecked={rules.includes("VIEW_KARIOTYPE")}
                    onChange={(e) => verifyRules("VIEW_KARIOTYPE", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="exportKariotype"
                    label="Exportar Cariotipos"
                    defaultChecked={rules.includes("EXPORT_KARIOTYPE")}
                    onChange={(e) => verifyRules("EXPORT_KARIOTYPE", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="removeKariotype"
                    label="Remover Cariotipos"
                    defaultChecked={rules.includes("REMOVE_KARIOTYPE")}
                    onChange={(e) => verifyRules("REMOVE_KARIOTYPE", e.target.checked)}
                  />
                </div>
              )}

              <Input
                type="checkbox"
                id="ideogram"
                label="Ideogramas"
                defaultChecked={roles.includes("IDEOGRAM")}
                onChange={(e) => verifyRoles("IDEOGRAM", e.target.checked)}
              />
              {roles.includes("IDEOGRAM") && (
                <div className="ml-3">
                  <Input
                    type="checkbox"
                    id="editIdeogram"
                    label="Editar Ideogramas"
                    defaultChecked={rules.includes("EDIT_IDEOGRAM")}
                    onChange={(e) => verifyRules("EDIT_IDEOGRAM", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="addIdeogram"
                    label="Adicionar Ideogramas"
                    defaultChecked={rules.includes("ADD_IDEOGRAM")}
                    onChange={(e) => verifyRules("ADD_IDEOGRAM", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="viewIdeogram"
                    label="Visualizar Ideogramas"
                    defaultChecked={rules.includes("VIEW_IDEOGRAM")}
                    onChange={(e) => verifyRules("VIEW_IDEOGRAM", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="exportIdeogram"
                    label="Exportar Ideogramas"
                    defaultChecked={rules.includes("EXPORT_IDEOGRAM")}
                    onChange={(e) => verifyRules("EXPORT_IDEOGRAM", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="removeIdeogram"
                    label="Remover Ideogramas"
                    defaultChecked={rules.includes("REMOVE_IDEOGRAM")}
                    onChange={(e) => verifyRules("REMOVE_IDEOGRAM", e.target.checked)}
                  />
                </div>
              )}

              <Input
                type="checkbox"
                id="folder"
                label="Pastas"
                defaultChecked={roles.includes("FOLDER")}
                onChange={(e) => verifyRoles("FOLDER", e.target.checked)}
              />
              {roles.includes("FOLDER") && (
                <div className="ml-3">
                  <Input
                    type="checkbox"
                    id="editFolder"
                    label="Editar Pastas"
                    defaultChecked={rules.includes("EDIT_FOLDER")}
                    onChange={(e) => verifyRules("EDIT_FOLDER", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="addFolder"
                    label="Adicionar Pastas"
                    defaultChecked={rules.includes("ADD_FOLDER")}
                    onChange={(e) => verifyRules("ADD_FOLDER", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="viewFolder"
                    label="Visualizar Pastas"
                    defaultChecked={rules.includes("VIEW_FOLDER")}
                    onChange={(e) => verifyRules("VIEW_FOLDER", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="exportFolder"
                    label="Exportar Pastas"
                    defaultChecked={rules.includes("EXPORT_FOLDER")}
                    onChange={(e) => verifyRules("EXPORT_FOLDER", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="removeFolder"
                    label="Remover Pastas"
                    defaultChecked={rules.includes("REMOVE_FOLDER")}
                    onChange={(e) => verifyRules("REMOVE_FOLDER", e.target.checked)}
                  />
                </div>
              )}

              <Input
                type="checkbox"
                id="specie"
                label="Espécies"
                defaultChecked={roles.includes("SPECIE")}
                onChange={(e) => verifyRoles("SPECIE", e.target.checked)}
              />
              {roles.includes("SPECIE") && (
                <div className="ml-3">
                  <Input
                    type="checkbox"
                    id="editSpecie"
                    label="Editar Espécies"
                    defaultChecked={rules.includes("EDIT_SPECIE")}
                    onChange={(e) => verifyRules("EDIT_SPECIE", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="addSpecie"
                    label="Adicionar Espécies"
                    defaultChecked={rules.includes("ADD_SPECIE")}
                    onChange={(e) => verifyRules("ADD_SPECIE", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="viewSpecie"
                    label="Visualizar Espécies"
                    defaultChecked={rules.includes("VIEW_SPECIE")}
                    onChange={(e) => verifyRules("VIEW_SPECIE", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="exportSpecie"
                    label="Exportar Espécies"
                    defaultChecked={rules.includes("EXPORT_SPECIE")}
                    onChange={(e) => verifyRules("EXPORT_SPECIE", e.target.checked)}
                  />
                  <Input
                    type="checkbox"
                    id="removeSpecie"
                    label="Remover Espécies"
                    defaultChecked={rules.includes("REMOVE_SPECIE")}
                    onChange={(e) => verifyRules("REMOVE_SPECIE", e.target.checked)}
                  />
                </div>
              )}
            </div>
          </TabPane>

        </TabContent>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        {editUser ? (
          <Button
            color="primary"
            onClick={() =>
              updateInvitation(id, {
                team_id: teamId,
                email,
                revoked,
                roles,
                rules,
              })
                .then((response) => {
                  if (response === false) {
                    NotificationManager.warning(
                      <IntlMessages id="label.error" />,
                      <IntlMessages id="pages.error-create" />,
                      3000,
                      null,
                      null,
                      ''
                    );
                  }

                  if (response.status === 200) {
                    NotificationManager.success(
                      'Convite',
                      'Convite atualizado com sucesso!',
                      3000,
                      null,
                      null,
                      ''
                    );
                    setTeamId('');
                    setEmail('');
                    setRoles(rolesList);
                    setRules(defaultRules);
                    setRevoked(false);
                    toggleModal(false);
                    setCreatedEvent(!createdEvent);
                  }
                })
                .catch(console.error)
            }
            disabled={
              teamId.length === 0 || 
              email.length === 0 || 
              roles.length === 0 ||
              rules.length === 0 ||
              !isEmailValid}
          >
            <IntlMessages id="pages.submit" />
          </Button>
        ) : (
          <Button
            color="primary"
            onClick={() =>
              createInvitation({
                team_id: teamId,
                email,
                revoked,
                roles,
                rules,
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
                      'Convite',
                      'Convite criado com sucesso!',
                      3000,
                      null,
                      null,
                      ''
                    );
                    setTeamId('');
                    setEmail('');
                    setRoles(rolesList);
                    setRules(defaultRules);
                    setRevoked(false);
                    toggleModal(false);
                    setCreatedEvent(!createdEvent);
                  }
                })
                .catch((error) => {
                  if (error.response) {
                    NotificationManager.warning(
                      <IntlMessages id="label.error" />,
                      error.response.data.message,
                      3000,
                      null,
                      null,
                      ''
                    );
                  } else {
                    NotificationManager.warning(
                      <IntlMessages id="label.error" />,
                      <IntlMessages id="pages.error-create" />,
                      3000,
                      null,
                      null,
                      ''
                    );
                  }
                })
            }
            disabled={
              teamId.length === 0 ||
              email.length === 0 ||
              roles.length === 0 ||
              rules.length === 0 ||
              !isEmailValid
            }
          >
            <IntlMessages id="pages.submit" />
          </Button>
        )}{' '}
      </ModalFooter>
    </Modal>
  );
};

export default AddNewModal;
