import ptBR from 'date-fns/locale/pt-BR';
import React, { useEffect, useState } from 'react';
import { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { connect } from 'react-redux';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader, Input, Label } from 'reactstrap';

import { NotificationManager } from '../../../components/common/react-notifications';
import Tags from '../../../containers/pages/Tags';
import IntlMessages from '../../../helpers/IntlMessages';
import { addTodoItem } from '../../../redux/actions';
import { create, getBySearch } from '../../../services/folder-service';
import createTag from '../../../services/tag-service';

registerLocale('ptBR', ptBR);

const initialState = {
  name: '',
  description: '',
  real_value: null,
  available_value: null,
  file: '',
  roles: [],
  priority: {
    label: '1 - Alta Prioridade',
    value: '1',
  },
};

const AddNewTodoModal = ({ modalOpen, toggleModal, setAddEvent, addEvent }) => {
  const [state, setState] = useState(initialState);
  const [active, setActive] = useState('PLANNED');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [loadingTags, setLoadingTags] = useState(false);
  const [tags, setTags] = useState([]);
  const [eventBlurDescription, setEventBlurDescription] = useState(false);
  // const [foldersOptions, setfolders] = useState([]);
  // const [loadingfolders, setLoadingfolders] = useState(false);
  // const [loadingfoldersOptions, setLoadingfoldersOptions] = useState(true);
  // const [search, setSearch] = useState('');
  // const [currentPage, setCurrentPage] = useState(1);
  // const [selectedPageSize, setSelectedPageSize] = useState(100);
  // const [selectedOrderOption, setSelectedOrderOption] = useState({
  //   column: 'name',
  //   label: 'Nome da pasta',
  // });

  const handleInputChange = (name, value) => {
    setState({ ...state, [name]: value });
  };

  useEffect(() => {
    async function fetchTags() {
      setLoadingTags(true);
      createTag({ name: state.name, description: state.description })
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setTags(data.data);
          setLoadingTags(false);
        })
        .catch((error) => {
          setLoadingTags(false);
          console.warn('Error in generate tags', error);
        });
    }
    if (state.name && state.description && eventBlurDescription) {
      fetchTags();
    }
  }, [state.name, state.description, eventBlurDescription]);

  // useEffect(() => {
  //   async function fetchfolders() {
  //     setLoadingfolders(true);
  //     try {
  //       const response = await getBySearch(selectedPageSize, selectedOrderOption, currentPage, search);
  //       const folders = response.data.folders.map((folder) => ({
  //         value: folder.id,
  //         label: `${folder.id} - ${folder.name}`,
  //         parent_id: folder.folder_parent_id,
  //       }));
  //       setfolders(folders);
  //     } catch (error) {
  //       console.error('Error fetching folders', error);
  //     } finally {
  //       setLoadingfolders(false);
  //       setLoadingfoldersOptions(false);
  //     }
  //   }
  //   fetchfolders();
  // }, [
  //   selectedPageSize,
  //   currentPage,
  //   selectedOrderOption,
  //   search,
  // ]);

  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleModal}
      wrapClassName="modal-right"
      backdrop="static"
    >
      <ModalHeader toggle={toggleModal}>
        <IntlMessages id="todo.add-new-title" />
      </ModalHeader>
      <ModalBody>
        <Label className="mt-4">
          <IntlMessages id="menu.folder.name" />
        </Label>
        <span className="text-danger">*</span>
        <Input
          type="text"
          defaultValue={state.name}
          onChange={(event) =>
            handleInputChange('name', event.target.value)
          }
          required
        />
        <Label className="mt-4">
          <IntlMessages id="menu.folder.detail" />
          <span className="text-danger">*</span>
        </Label>
        <Input
          type="textarea"
          defaultValue={state.description}
          onChange={(event) =>
            handleInputChange('description', event.target.value)
          }
          required
          onBlur={() => setEventBlurDescription(true)}
          onFocus={() => setEventBlurDescription(false)}
        />
        <Label className="mt-4">
          <IntlMessages id="todo.category-tags" />
        </Label>
        {loadingTags && (
          <div className="content-load">
            <div className="loading-category" />
            <div />
            <span className="load-label">
              Carregando sugestões de Tag...
            </span>
            <br />
          </div>
        )}
        {!loadingTags && <Tags tags={tags} setTags={setTags} />}
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="todo.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() =>
            create({
              name: state.name,
              description: state.description,
              // folder_parent_id: state?.folder_parent_id?.value
              //   ? state.folder_parent_id.value
              //   : null,
              categories_name: tags,
            })
              .then((response) => {
                if (response.status !== 200) {
                  NotificationManager.warning(
                    <IntlMessages id="label.error" />,
                    <IntlMessages id="todo.error-create" />,
                    3000,
                    null,
                    null,
                    ''
                  );
                }

                if (response.status === 200) {
                  NotificationManager.success(
                    'Pasta',
                    'Pasta criado com sucesso!',
                    3000,
                    null,
                    null,
                    ''
                  );
                  setAddEvent(!addEvent);
                  setStartDate(new Date());
                  setState(initialState);
                  setActive(true);
                  toggleModal(false);
                }
              })
              .catch(console.error)
          }
          disabled={state.name.length === 0 || state.description.length === 0}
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
})(AddNewTodoModal);
