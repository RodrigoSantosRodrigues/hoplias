import ptBR from 'date-fns/locale/pt-BR';
import React, { useEffect, useState } from 'react';
import { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { connect } from 'react-redux';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import { NotificationManager } from '../../../components/common/react-notifications';
import StepComponent from '../../../components/stepers/ProjectStep';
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
  const [foldersOptions, setfolders] = useState([]);
  const [loadingfolders, setLoadingfolders] = useState(false);
  const [loadingfoldersOptions, setLoadingfoldersOptions] = useState(true);
  const [tags, setTags] = useState([]);
  const [eventBlurDescription, setEventBlurDescription] = useState(false);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPageSize, setSelectedPageSize] = useState(100);
  const [selectedOrderOption, setSelectedOrderOption] = useState({
    column: 'name',
    label: 'Nome da pasta',
  });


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

  useEffect(() => {
    async function fetchfolders() {
      setLoadingfolders(true);
      try {
        const response = await getBySearch(selectedPageSize, selectedOrderOption, currentPage, search);
        const folders = response.data.map((folder) => ({
          value: folder.id,
          label: `${folder.id} - ${folder.name}`,
          parent_id: folder.folder_parent_id,
        }));
        setfolders(folders);
      } catch (error) {
        console.error('Error fetching folders', error);
      } finally {
        setLoadingfolders(false);
        setLoadingfoldersOptions(false);
      }
    }
    fetchfolders();
  }, []);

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
        <StepComponent
          state={state}
          handleInputChange={handleInputChange}
          active={active}
          setActive={setActive}
          setStartDate={setStartDate}
          startDate={startDate}
          setEndDate={setEndDate}
          endDate={endDate}
          setTags={setTags}
          loadingTags={loadingTags}
          tags={tags}
          eventBlurDescription={eventBlurDescription}
          setEventBlurDescription={setEventBlurDescription}
          foldersOptions={loadingfoldersOptions ? [] : foldersOptions}
          loadingfolders={loadingfolders}
        />
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="todo.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() =>
            create({})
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
