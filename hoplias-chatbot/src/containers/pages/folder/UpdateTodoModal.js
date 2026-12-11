import ptBR from 'date-fns/locale/pt-BR';
import React, { useEffect, useState } from 'react';
import { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { connect } from 'react-redux';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader, Input, Label } from 'reactstrap';

import Tags from '../../../containers/pages/Tags';
import IntlMessages from '../../../helpers/IntlMessages';
// import { priorityfolder } from '../../../helpers/mappers';
import { addTodoItem } from '../../../redux/actions';
import { getBySearch, update } from '../../../services/folder-service';
import createTag from '../../../services/tag-service';
import { NotificationManager } from '../../../components/common/react-notifications';

registerLocale('ptBR', ptBR);

const UpdateTodoModal = ({
  modalOpen,
  toggleModal,
  setAddEvent,
  addEvent,
  folder,
}) => {
  const [state, setState] = useState({
    ...folder,
  });
  const [loadingTags, setLoadingTags] = useState(false);
  const [tags, setTags] = useState(state.categories_name);
  const [eventBlurDescription, setEventBlurDescription] = useState(false);
  // const [loadingfolders, setLoadingfolders] = useState(false);
  // const [folders, setfolders] = useState([]);
  // const [active, setActive] = useState(folder.status);
  // const [startDate, setStartDate] = useState(new Date());
  // const [endDate, setEndDate] = useState(new Date());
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

  // const renderLabelfolder = (response, id) => {
  //   return response.find((item) => item.id === id);
  // };

  // const renderLabelPriority = (list, value) => {
  //   return list.find((item) => item.value === value.toString());
  // };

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
  //       const foldersMapped = response.data.map((p) => ({
  //         value: p.id,
  //         label: `${p.id} - ${p.name}`,
  //         parent_id: p.folder_parent_id,
  //       }));
  //       const initialLabel = renderLabelfolder(
  //         response.data,
  //         state.folder_parent_id
  //       );
  //       const priorityValue = renderLabelPriority(
  //         priorityfolder,
  //         state.priority
  //       );
  //       setfolders(foldersMapped);
  //       setState({
  //         ...state,
  //         folder_parent_id: {
  //           value: state.folder_parent_id,
  //           label: `${initialLabel.id} - ${initialLabel.name}`,
  //         },
  //         priority: {
  //           value: state.priority.toString(),
  //           label: priorityValue.label,
  //         },
  //       });
  //     } catch (error) {
  //       console.error('Error fetching folders', error);
  //     } finally {
  //       setLoadingfolders(false);
  //     }
  //   }
  //   fetchfolders();
  // }, [state]);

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
            update(state.id, {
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
                    'Pasta atualizado com sucesso!',
                    3000,
                    null,
                    null,
                    ''
                  );
                  setAddEvent(!addEvent);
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
})(UpdateTodoModal);
