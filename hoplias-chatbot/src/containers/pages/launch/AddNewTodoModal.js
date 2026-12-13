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
import AddressForm from '../../../components/forms/AddressForm';
import IntlMessages from '../../../helpers/IntlMessages';
import { Roles } from '../../../helpers/Roles';
import { getCurrentUser } from '../../../helpers/Utils';
import { addTodoItem } from '../../../redux/actions';
import {
  create as createAddress,
  createGroup,
} from '../../../services/address-service';
import { get } from '../../../services/specie-service';
import createTag from '../../../services/tag-service';
import { create } from '../../../services/kariotype-service';
import Tags from '../Tags';

registerLocale('ptBR', ptBR);

const initialState = {
  name: '',
  description: '',
  specie_id: {},
  indicators: {},
};

const AddNewTodoModal = ({
  modalOpen,
  toggleModal,
  setAddEvent,
  addEvent,
  role,
}) => {
  const [state, setState] = useState({ ...initialState, role });
  const [active, setActive] = useState('PENDING');
  const [species, setspecies] = useState([]);
  const [startDateTime, setStartDateTime] = useState(new Date());
  const [loadingTags, setLoadingTags] = useState(false);
  const [tags, setTags] = useState([]);
  const [eventBlurDescription, setEventBlurDescription] = useState(false);

  const [checkedPrimary, setCheckedPrimary] = useState(false);
  const [holderAddress, setHolderAddress] = useState(undefined);
  const [address, setAddress] = useState([]);
  const [checkedSecundary, setCheckedSecundary] = useState(false);
  const [havePermission] = useState(true);

  const coords = [
    {
      label: Roles[role],
      value: role,
      key: 0,
    },
  ];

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
    fetchData();
  }, []);

  function verifyAddressFields() {
    return (
      address?.name?.length > 0 &&
      address?.zipCode?.length > 0 &&
      address?.neighborhood?.length > 0 &&
      address?.state?.length > 0 &&
      address?.city?.length > 0
    );
  }

  function verifyHolderAddress() {
    return holderAddress !== undefined;
  }

  function handleAddress(kariotypeId) {
    if (verifyHolderAddress()) {
      createGroup({
        ...holderAddress.value,
        kariotype_id: kariotypeId,
      })
        .then((response) => {
          if (response.status !== 200) {
            NotificationManager.warning(
              <IntlMessages id="label.error" />,
              <IntlMessages id="pages.error-create" />,
              6000,
              null,
              null,
              ''
            );
          }
        })
        .catch((error) => {
          setHolderAddress([]);
          if (error.response) {
            NotificationManager.warning(
              <IntlMessages id="label.error" />,
              error.response.data.message,
              6000,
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
        });
    } else if (verifyAddressFields() && checkedPrimary) {
      createAddress({
        ...address,
        zip_code: address.zipCode,
      })
        .then((response) => {
          if (response.status !== 200) {
            NotificationManager.warning(
              <IntlMessages id="label.error" />,
              <IntlMessages id="pages.error-create" />,
              6000,
              null,
              null,
              ''
            );
          }

          if (response.status === 200) {
            NotificationManager.success(
              'Endereço',
              'Endereço cadastrado com sucesso!',
              3000,
              null,
              null,
              ''
            );
            setAddress([]);
            toggleModal(false);
          }
        })
        .catch((error) => {
          setAddress([]);
          if (error.response) {
            NotificationManager.warning(
              <IntlMessages id="label.error" />,
              error.response.data.message,
              6000,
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
        });
    } else if (checkedPrimary) {
      setCheckedPrimary(false);
      NotificationManager.warning(
        <IntlMessages id="label.error" />,
        <IntlMessages id="pages.error-fields-address" />,
        10000,
        null,
        null,
        ''
      );
      setAddress([]);
    }
  }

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
          <IntlMessages id="todo.title" />
        </Label>
        <Input
          type="text"
          defaultValue={state.name}
          onChange={(event) => setState({ ...state, name: event.target.value })}
        />
        <Label className="mt-4">
          <IntlMessages id="todo.detail" />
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
          <IntlMessages id="todo.specie" />
        </Label>
        <Select
          components={{ Input: CustomSelectInput }}
          className="react-select"
          classNamePrefix="react-select"
          name="form-field-name"
          options={species.map((item, i) => {
            return {
              label: `${item.name} - ${item.cpf_cnpj}`,
              value: item.id,
              key: i,
            };
          })}
          value={state.specie_id}
          onChange={(val) => setState({ ...state, specie_id: val })}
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
          className="mb-5"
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
          <IntlMessages id="todo.status-kariotype" />
        </Label>
        <Input
          type="radio"
          id="exCustomRadio"
          name="customRadio"
          label="REALIZADO"
          value="COMPLETED"
          onChange={(e) => setActive(e.target.value)}
        />
        <Input
          type="radio"
          id="exCustomRadio2"
          name="customRadio"
          label="PENDENTE"
          value="PENDING"
          defaultChecked={active === 'PENDING'}
          onChange={(e) => setActive(e.target.value)}
        />
        <>
          <Label className="mt-4">
            <IntlMessages id="ideogram.has-address" />
          </Label>
          <Switch
            className="custom-switch custom-switch-primary"
            checked={checkedPrimary}
            onChange={(primary) => setCheckedPrimary(primary)}
          />
          {checkedPrimary && (
            <>
              <AddressForm
                setAddress={setAddress}
                address={address}
                setHolderAddress={setHolderAddress}
                holderAddress={holderAddress}
                havePermission={havePermission}
                loadOptions
              />
            </>
          )}
        </>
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
              specie_id: state.specie_id.value,
              categories_name: tags,
              status: active,
              scheduled: `${startDateTime.getFullYear()}-${
                startDateTime.getMonth() + 1
              }-${startDateTime.getDate()} ${startDateTime.getHours()}:${startDateTime.getMinutes()}:00.000000`,
              role: state.role,
              user_id: getCurrentUser().data.id,
              customer_id: getCurrentUser().data.customer_id,
              food_quantity_kg: state.indicators.food_quantity_checkbox
                ? state.indicators.food_quantity_kg
                : 0,
              perishable_food_quantity: state.indicators
                .perishable_food_checkbox
                ? state.indicators.perishable_food_quantity
                : 0,
              drinking_water_quantity_liters: state.indicators
                .drinking_water_quantity_checkbox
                ? state.indicators.drinking_water_quantity_liters
                : 0,
              clothing_quantity: state.indicators.clothing_checkbox
                ? state.indicators.clothing_quantity
                : 0,
              shelter_quantity: state.indicators.shelter_checkbox
                ? state.indicators.shelter_quantity
                : 0,
              medical_care_quantity: state.indicators.medical_care_checkbox
                ? state.indicators.medical_care_quantity
                : 0,
              medication_quantity: state.indicators.medication_checkbox
                ? state.indicators.medication_quantity
                : 0,
              vaccination_quantity: state.indicators.vaccination_checkbox
                ? state.indicators.vaccination_quantity
                : 0,
              awareness_program_quantity: state.indicators
                .awareness_program_checkbox
                ? state.indicators.awareness_program_quantity
                : 0,
              home_visits_quantity: state.indicators.home_visits_checkbox
                ? state.indicators.home_visits_quantity
                : 0,
              educational_materials_quantity: state.indicators
                .educational_materials_checkbox
                ? state.indicators.educational_materials_quantity
                : 0,
              books_quantity: state.indicators.books_checkbox
                ? state.indicators.books_quantity
                : 0,
              lectures_quantity: state.indicators.lectures_checkbox
                ? state.indicators.lectures_quantity
                : 0,
              courses_quantity: state.indicators.courses_checkbox
                ? state.indicators.courses_quantity
                : 0,
              scholarships_quantity: state.indicators.scholarships_checkbox
                ? state.indicators.scholarships_quantity
                : 0,
              government_support_quantity: state.indicators
                .government_support_checkbox
                ? state.indicators.government_support_quantity
                : 0,
              transportation_municipal_quantity: state.indicators
                .transportation_municipal_checkbox
                ? state.indicators.transportation_municipal_quantity
                : 0,
              transportation_intermunicipal_quantity: state.indicators
                .transportation_intermunicipal_checkbox
                ? state.indicators.transportation_intermunicipal_quantity
                : 0,
              technical_guidance_quantity: state.indicators
                .technical_guidance_checkbox
                ? state.indicators.technical_guidance_quantity
                : 0,
              farmer_training_programs_quantity: state.indicators
                .farmer_training_programs_checkbox
                ? state.indicators.farmer_training_programs_quantity
                : 0,
              agricultural_equipment_hours_quantity: state.indicators
                .agricultural_equipment_checkbox
                ? state.indicators.agricultural_equipment_hours_quantity
                : 0,
              seeds_financing_subsidies_quantity: state.indicators
                .seeds_financing_subsidies_checkbox
                ? state.indicators.seeds_financing_subsidies_quantity
                : 0,
              fairs_or_lectures_quantity: state.indicators
                .fairs_or_lectures_checkbox
                ? state.indicators.fairs_or_lectures_quantity
                : 0,
              educational_programs_quantity: state.indicators
                .educational_programs_checkbox
                ? state.indicators.educational_programs_quantity
                : 0,
            })
              .then((response) => {
                if (response === false) {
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
                  handleAddress(response.data.data.id);
                  NotificationManager.success(
                    'Lançamento',
                    'Lançamento cadastrado com sucesso!',
                    3000,
                    null,
                    null,
                    ''
                  );
                  setAddEvent(!addEvent);
                  setStartDateTime(new Date());
                  setState({ ...initialState, role });
                  setActive(true);
                  toggleModal(false);
                }
              })
              .catch(console.error)
          }
          disabled={
            state.name.length === 0 ||
            state.description.length === 0 ||
            !state.specie_id.value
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
})(AddNewTodoModal);
