import ptBR from 'date-fns/locale/pt-BR';
import Switch from 'rc-switch';
import React, { useEffect, useState } from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { connect } from 'react-redux';
import Select from 'react-select';
import {
  Button,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from 'reactstrap';
import CustomSelectInput from '../../../components/common/CustomSelectInput';
import { NotificationManager } from '../../../components/common/react-notifications';
import IntlMessages from '../../../helpers/IntlMessages';
import { Roles, RolesKeys } from '../../../helpers/Roles';
import { getCurrentUser } from '../../../helpers/Utils';
import { addTodoItem } from '../../../redux/actions';
import { update } from '../../../services/ideogram-service';
import { get } from '../../../services/specie-service';
import { getBySearch } from '../../../services/folder-service';
import createTag from '../../../services/tag-service';
import { FormikReactSelect } from '../FormikFields';
import Tags from '../Tags';

registerLocale('ptBR', ptBR);

const initialState = {
  name: '',
  description: '',
  specie_ids: [],
  role: '',
  benefited_families: null,
  folder_id: null,
  folder_ids: [],
  indicators: {},
};

const UpdateNewModal = ({
  modalOpen,
  toggleModal,
  ideogram,
  setAddEvent,
  addEvent,
}) => {
  const [state, setState] = useState({ ...initialState, role: ideogram.role });
  const [active, setActive] = useState(ideogram.status);
  const [species, setspecies] = useState([]);
  const [startDateTime, setStartDateTime] = useState(new Date());
  const [loadingTags, setLoadingTags] = useState(false);
  const [tags, setTags] = useState([]);
  const [eventBlurDescription, setEventBlurDescription] = useState(false);
  const [folders, setfolders] = useState([]);
  const [checkedSecundary, setCheckedSecundary] = useState(false);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPageSize, setSelectedPageSize] = useState(100);
  const [selectedOrderOption, setSelectedOrderOption] = useState({
    column: 'name',
    label: 'Nome da pasta',
  });

  const coords = [
    {
      label: Roles[ideogram.role],
      value: ideogram.role,
      key: 0,
    },
  ];

  useEffect(() => {
    if (ideogram || ideogram.name) {
      setState({
        name: ideogram.name,
        description: ideogram.description,
        specie_ids: species
          .filter((item) => ideogram.specie_ids.includes(item.id))
          .map((item, i) => ({
            label: `${item.name} - ${item.cpf_cnpj}`,
            value: item.id,
            key: i,
          })),
        role: ideogram.role,
        benefited_families: ideogram.benefited_families,
        folder_id: folders
          .filter((item) => ideogram.folder_id === item.id)
          .map((item, i) => ({
            label: `${item.id} - ${item.name}`,
            value: item.id,
            key: i,
          })),
        folder_ids: folders
          .filter((item) => ideogram.folder_ids.includes(item.id))
          .map((item, i) => ({
            label: `${item.id} - ${item.name}`,
            value: item.id,
            key: i,
          })),
        indicators: {
          food_quantity_kg: ideogram.food_quantity_kg,
          food_quantity_checkbox: false,
          perishable_food_quantity: ideogram.perishable_food_quantity,
          perishable_food_checkbox: false,
          drinking_water_quantity_liters:
            ideogram.drinking_water_quantity_liters,
          drinking_water_quantity_checkbox: false,
          clothing_quantity: ideogram.clothing_quantity,
          clothing_checkbox: false,
          shelter_quantity: ideogram.shelter_quantity,
          shelter_checkbox: false,
          medical_care_quantity: ideogram.medical_care_quantity,
          medical_care_checkbox: false,
          medication_quantity: ideogram.medication_quantity,
          medication_checkbox: false,
          vaccination_quantity: ideogram.vaccination_quantity,
          vaccination_checkbox: false,
          awareness_program_quantity: ideogram.awareness_program_quantity,
          awareness_program_checkbox: false,
          home_visits_quantity: ideogram.home_visits_quantity,
          home_visits_checkbox: false,
          educational_materials_quantity:
            ideogram.educational_materials_quantity,
          educational_materials_checkbox: false,
          books_quantity: ideogram.books_quantity,
          books_checkbox: false,
          lectures_quantity: ideogram.lectures_quantity,
          lectures_checkbox: false,
          courses_quantity: ideogram.courses_quantity,
          courses_checkbox: false,
          scholarships_quantity: ideogram.scholarships_quantity,
          scholarships_checkbox: false,
          government_support_quantity: ideogram.government_support_quantity,
          government_support_checkbox: false,
          transportation_municipal_quantity:
            ideogram.transportation_municipal_quantity,
          transportation_municipal_checkbox: false,
          transportation_intermunicipal_quantity:
            ideogram.transportation_intermunicipal_quantity,
          transportation_intermunicipal_checkbox: false,
          technical_guidance_quantity: ideogram.technical_guidance_quantity,
          technical_guidance_checkbox: false,
          farmer_training_programs_quantity:
            ideogram.farmer_training_programs_quantity,
          farmer_training_programs_checkbox: false,
          agricultural_equipment_hours_quantity:
            ideogram.agricultural_equipment_hours_quantity,
          agricultural_equipment_checkbox: false,
          seeds_financing_subsidies_quantity:
            ideogram.seeds_financing_subsidies_quantity,
          seeds_financing_subsidies_checkbox: false,
          fairs_or_lectures_quantity: ideogram.fairs_or_lectures_quantity,
          fairs_or_lectures_checkbox: false,
          educational_programs_quantity: ideogram.educational_programs_quantity,
          educational_programs_checkbox: false,
        },
      });
    }
  }, [ideogram, species, folders]);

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
    async function fetchData() {
      get()
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setspecies(data);
        })
        .catch((error) => {
          if (error?.response?.status === 403) {
            NotificationManager.warning(
              '',
              <IntlMessages id="unauthorized.title" />,
              3000,
              null,
              null,
              ''
            );
          } else {
            NotificationManager.error(
              <IntlMessages id="label.error" />,
              <IntlMessages id="todo.list-specie-error-description" />,
              3000,
              null,
              null,
              ''
            );
          }
        });
    }

    async function fetchDatafolder() {
      getBySearch(
        selectedPageSize, selectedOrderOption, currentPage, search
      )
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setfolders(data);
        })
        .catch((error) => {
          if (error?.response?.status === 403) {
            NotificationManager.warning(
              '',
              <IntlMessages id="unauthorized.title" />,
              3000,
              null,
              null,
              ''
            );
          } else {
            NotificationManager.error(
              <IntlMessages id="label.error" />,
              <IntlMessages id="ideogram.list-error-search" />,
              3000,
              null,
              null,
              ''
            );
          }
        });
    }

    fetchData();
    fetchDatafolder();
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
        <Label className="mt-4">
          <IntlMessages id="ideogram.name" />
        </Label>
        <Input
          type="text"
          defaultValue={state.name}
          onChange={(event) => setState({ ...state, name: event.target.value })}
        />
        <Label className="mt-4">
          <IntlMessages id="ideogram.description" />
        </Label>
        <Input
          type="textarea"
          defaultValue={state.description}
          onChange={(event) =>
            setState({ ...state, description: event.target.value })
          }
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
            <span className="load-label">Carregando sugestões de Tag...</span>
            <br />
          </div>
        )}
        {!loadingTags && <Tags tags={tags} setTags={setTags} />}
        <Label className="mt-4">
          <IntlMessages id="ideogram.benefited_families" />
        </Label>
        <Input
          type="number"
          defaultValue={state.benefited_families}
          onChange={(event) =>
            setState({
              ...state,
              benefited_families: event.target.value,
            })
          }
        />
        <Label className="mt-4">
          <IntlMessages id="ideogram.species" />
        </Label>
        <FormikReactSelect
          name="species_ids"
          id="species_ids"
          value={state.specie_ids}
          isMulti
          options={species.map((item, i) => {
            return {
              label: `${item.name} - ${item.cpf_cnpj}`,
              value: item.id,
              key: i,
            };
          })}
          onChange={(name, value) =>
            setState({
              ...state,
              specie_ids: value,
            })
          }
          onBlur={() => console.log('')}
        />
        <Label className="mt-4">
          <IntlMessages id="todo.label" />
        </Label>
        <Select
          components={{ Input: CustomSelectInput }}
          className="react-select"
          classNamePrefix="react-select"
          name="form-field-name"
          options={coords}
          value={coords}
          onChange={(val) => setState({ ...state, role: val.value })}
        />
        <Label className="mt-4">
          <IntlMessages id="todo.date-time" />
        </Label>
        <DatePicker
          selected={startDateTime}
          onChange={setStartDateTime}
          placeholderText="Data"
          showTimeSelect
          timeFormat="HH:mm"
          timeIntervals={60}
          dateFormat="MMMM d, yyyy h:mm aa"
          timeCaption="Hora"
          locale="ptBR"
        />
        <Label className="mt-4">
          <IntlMessages id="ideogram.folder-owner" />
        </Label>
        <Select
          components={{ Input: CustomSelectInput }}
          className="react-select"
          classNamePrefix="react-select"
          name="form-field-name"
          options={folders.map((item, i) => {
            return {
              label: `${item.id} - ${item.name}`,
              value: item.id,
              key: i,
            };
          })}
          value={state.folder_id}
          onChange={(val) => setState({ ...state, folder_id: val })}
        />
        <Label className="mt-4">
          <IntlMessages id="ideogram.folders" />
        </Label>
        <FormikReactSelect
          name="folder_ids"
          id="folder_ids"
          value={state.folder_ids}
          isMulti
          options={folders.map((item, i) => {
            return {
              label: `${item.id} - ${item.name}`,
              value: item.id,
              key: i,
            };
          })}
          onChange={(name, value) =>
            setState({
              ...state,
              folder_ids: value,
            })
          }
          onBlur={() => console.log('')}
        />
        <Label className="mt-4">
          <IntlMessages id="ideogram.status-label" />
        </Label>
        <Input
          type="radio"
          id="exCustomRadio1"
          name="customRadio"
          label="PLANEJAMENTO"
          value="PLANNED"
          defaultChecked={active === 'PLANNED'}
          onChange={(e) => setActive(e.target.value)}
        />
        <Input
          type="radio"
          id="exCustomRadio2"
          name="customRadio"
          label="REALIZADO"
          value="COMPLETED"
          onChange={(e) => setActive(e.target.value)}
        />
        <Input
          type="radio"
          id="exCustomRadio3"
          name="customRadio"
          label="PENDENTE"
          value="PENDING"
          defaultChecked={active === 'PENDING'}
          onChange={(e) => setActive(e.target.value)}
        />
        <Input
          type="radio"
          id="exCustomRadio4"
          name="customRadio"
          label="PAUSADO"
          value="PAUSED"
          defaultChecked={active === 'PAUSED'}
          onChange={(e) => setActive(e.target.value)}
        />
        <Input
          type="radio"
          id="exCustomRadio5"
          name="customRadio"
          label="CANCELADO"
          value="CANCELED"
          defaultChecked={active === 'CANCELED'}
          onChange={(e) => setActive(e.target.value)}
        />
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleModal}>
          <IntlMessages id="todo.cancel" />
        </Button>
        <Button
          color="primary"
          onClick={() =>
            update(ideogram.id, {
              name: state.name,
              description: state.description,
              benefited_families: state.benefited_families,
              categories_name: tags,
              folder_id: state.folder_id ? state.folder_id.value : null,
              folder_ids: state.folder_ids.map((item) => item.value),
              status: active,
              scheduled: `${startDateTime.getFullYear()}-${
                startDateTime.getMonth() + 1
              }-${startDateTime.getDate()} ${startDateTime.getHours()}:${startDateTime.getMinutes()}:00.000000`,
              role: state.role,
              specie_ids: state.specie_ids.map((item) => item.value),
              volunteer_ids: [],
              roles: [state.role],
              city_ids: [],
              community_ids: [],
              partner_ids: [],
              responsible_user_ids: [],
              user_id: getCurrentUser().data.id,
              customer_id: getCurrentUser().data.customer_id,
              food_quantity_kg: state.indicators.food_quantity_kg,
              perishable_food_quantity:
                state.indicators.perishable_food_quantity,
              drinking_water_quantity_liters:
                state.indicators.drinking_water_quantity_liters,
              clothing_quantity: state.indicators.clothing_quantity,
              shelter_quantity: state.indicators.shelter_quantity,
              medical_care_quantity: state.indicators.medical_care_quantity,
              medication_quantity: state.indicators.medication_quantity,
              vaccination_quantity: state.indicators.vaccination_quantity,
              awareness_program_quantity:
                state.indicators.awareness_program_quantity,
              home_visits_quantity: state.indicators.home_visits_quantity,
              educational_materials_quantity:
                state.indicators.educational_materials_quantity,
              books_quantity: state.indicators.books_quantity,
              lectures_quantity: state.indicators.lectures_quantity,
              courses_quantity: state.indicators.courses_quantity,
              scholarships_quantity: state.indicators.scholarships_quantity,
              government_support_quantity:
                state.indicators.government_support_quantity,
              transportation_municipal_quantity:
                state.indicators.transportation_municipal_quantity,
              transportation_intermunicipal_quantity:
                state.indicators.transportation_intermunicipal_quantity,
              technical_guidance_quantity:
                state.indicators.technical_guidance_quantity,
              farmer_training_programs_quantity:
                state.indicators.farmer_training_programs_quantity,
              agricultural_equipment_hours_quantity:
                state.indicators.agricultural_equipment_hours_quantity,
              seeds_financing_subsidies_quantity:
                state.indicators.seeds_financing_subsidies_quantity,
              fairs_or_lectures_quantity:
                state.indicators.fairs_or_lectures_quantity,
              educational_programs_quantity:
                state.indicators.educational_programs_quantity,
            })
              .then((response) => {
                if (response === false) {
                  NotificationManager.warning(
                    <IntlMessages id="label.error" />,
                    <IntlMessages id="ideogram.error-create" />,
                    3000,
                    null,
                    null,
                    ''
                  );
                }

                if (response.status === 200) {
                  NotificationManager.success(
                    <IntlMessages id="ideogram-title" />,
                    <IntlMessages id="ideogram.success-create" />,
                    3000,
                    null,
                    null,
                    ''
                  );
                  setAddEvent(!addEvent);
                  setStartDateTime(new Date());
                  setState({ ...initialState, role: ideogram.role });
                  setActive(true);
                  toggleModal(false);
                }
              })
              .catch(console.error)
          }
          disabled={
            state.name.length === 0 ||
            state.description.length === 0 ||
            state.specie_ids.length === 0
          }
        >
          <IntlMessages id="todo.submit" />
        </Button>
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
})(UpdateNewModal);
