import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import Switch from 'rc-switch';
import {
  Input,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
} from 'reactstrap';
import Select from 'react-select';
import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import ptBR from 'date-fns/locale/pt-BR';
import CustomSelectInput from '../../../components/common/CustomSelectInput';
import IntlMessages from '../../../helpers/IntlMessages';
import { NotificationManager } from '../../../components/common/react-notifications';
import { getCurrentUser } from '../../../helpers/Utils';
import { addTodoItem } from '../../../redux/actions';
import { get } from '../../../services/specie-service';
import { update } from '../../../services/kariotype-service';
import { Roles } from '../../../helpers/Roles';

registerLocale('ptBR', ptBR);

const initialState = {
  name: '',
  description: '',
  role: '',
  indicators: {},
};

const UpdateTodoModal = ({
  modalOpen,
  toggleModal,
  setAddEvent,
  addEvent,
  kariotype,
}) => {
  const [state, setState] = useState({
    ...initialState,
    role: kariotype.kariotypeModel.role,
  });
  const [active, setActive] = useState(kariotype.kariotypeModel.status);
  const [species, setspecies] = useState([]);
  const [startDateTime, setStartDateTime] = useState(
    new Date(kariotype.kariotypeModel.scheduled)
  );

  const coords = [
    {
      label: Roles[kariotype.kariotypeModel.role],
      value: kariotype.kariotypeModel.role,
      key: 0,
    },
  ];
  const [checkedSecundary, setCheckedSecundary] = useState(false);

  useEffect(() => {
    if (kariotype && kariotype.kariotypeModel.name && species.length) {
      const specieselected = species.find(
        (item) => item.id === kariotype.kariotypeModel.specie_id
      );
      const specieMapped = {
        label: `${specieselected.name} - ${specieselected.cpf_cnpj}`,
        value: specieselected.id,
        key: species.findIndex(
          (specie) => specie.id === kariotype.kariotypeModel.specie_id
        ),
      };

      setState({
        ...kariotype.kariotypeModel,
        role: kariotype.kariotypeModel.role,
        specie_id: specieMapped,
        indicators: {
          food_quantity_kg: kariotype.kariotypeModel.food_quantity_kg,
          food_quantity_checkbox: false,
          perishable_food_quantity: kariotype.kariotypeModel.perishable_food_quantity,
          perishable_food_checkbox: false,
          drinking_water_quantity_liters:
            kariotype.kariotypeModel.drinking_water_quantity_liters,
          drinking_water_quantity_checkbox: false,
          clothing_quantity: kariotype.kariotypeModel.clothing_quantity,
          clothing_checkbox: false,
          shelter_quantity: kariotype.kariotypeModel.shelter_quantity,
          shelter_checkbox: false,
          medical_care_quantity: kariotype.kariotypeModel.medical_care_quantity,
          medical_care_checkbox: false,
          medication_quantity: kariotype.kariotypeModel.medication_quantity,
          medication_checkbox: false,
          vaccination_quantity: kariotype.kariotypeModel.vaccination_quantity,
          vaccination_checkbox: false,
          awareness_program_quantity: kariotype.kariotypeModel.awareness_program_quantity,
          awareness_program_checkbox: false,
          home_visits_quantity: kariotype.kariotypeModel.home_visits_quantity,
          home_visits_checkbox: false,
          educational_materials_quantity:
            kariotype.kariotypeModel.educational_materials_quantity,
          educational_materials_checkbox: false,
          books_quantity: kariotype.kariotypeModel.books_quantity,
          books_checkbox: false,
          lectures_quantity: kariotype.kariotypeModel.lectures_quantity,
          lectures_checkbox: false,
          courses_quantity: kariotype.kariotypeModel.courses_quantity,
          courses_checkbox: false,
          scholarships_quantity: kariotype.kariotypeModel.scholarships_quantity,
          scholarships_checkbox: false,
          government_support_quantity:
            kariotype.kariotypeModel.government_support_quantity,
          government_support_checkbox: false,
          transportation_municipal_quantity:
            kariotype.kariotypeModel.transportation_municipal_quantity,
          transportation_municipal_checkbox: false,
          transportation_intermunicipal_quantity:
            kariotype.kariotypeModel.transportation_intermunicipal_quantity,
          transportation_intermunicipal_checkbox: false,
          technical_guidance_quantity:
            kariotype.kariotypeModel.technical_guidance_quantity,
          technical_guidance_checkbox: false,
          farmer_training_programs_quantity:
            kariotype.kariotypeModel.farmer_training_programs_quantity,
          farmer_training_programs_checkbox: false,
          agricultural_equipment_hours_quantity:
            kariotype.kariotypeModel.agricultural_equipment_hours_quantity,
          agricultural_equipment_checkbox: false,
          seeds_financing_subsidies_quantity:
            kariotype.kariotypeModel.seeds_financing_subsidies_quantity,
          seeds_financing_subsidies_checkbox: false,
          fairs_or_lectures_quantity: kariotype.kariotypeModel.fairs_or_lectures_quantity,
          fairs_or_lectures_checkbox: false,
          educational_programs_quantity:
            kariotype.kariotypeModel.educational_programs_quantity,
          educational_programs_checkbox: false,
        },
      });
    }
  }, [kariotype, species]);

  useEffect(() => {
    async function fetchData() {
      get()
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setspecies(data);
          const specieselected = data.find(
            (item) => item.id === kariotype.specieModel.id
          );
          const specieMapped = {
            label: `${specieselected.name} - ${specieselected.cpf_cnpj}`,
            value: specieselected.id,
            key: data.findIndex(
              (specie) => specie.id === kariotype.specieModel.id
            ),
          };

          setState({ ...initialState, specie_id: specieMapped });
        })
        .catch((error) => {
          console.log('error: ', error);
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
  }, [kariotype.specieModel.id]);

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
        />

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
          defaultChecked={active === 'COMPLETED'}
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
        <Input
          type="radio"
          id="exCustomRadio3"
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
          onClick={(event) => {
            event.preventDefault();
            update(kariotype.kariotypeModel.id, {
              name: state.name,
              description: state.description,
              specie_id: state.specie_id.value,
              status: active,
              scheduled: `${startDateTime.getFullYear()}-${
                startDateTime.getMonth() + 1
              }-${startDateTime.getDate()} ${startDateTime.getHours()}:${startDateTime.getMinutes()}:00.000000`,
              role: state.role,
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
                    <IntlMessages id="todo.error-update" />,
                    3000,
                    null,
                    null,
                    ''
                  );
                }

                if (response.status === 200) {
                  NotificationManager.success(
                    'Lançamento',
                    <IntlMessages id="todo.updated" />,
                    3000,
                    null,
                    null,
                    ''
                  );
                  setAddEvent(!addEvent);
                  setStartDateTime(new Date());
                  setActive(true);
                  toggleModal(false);
                }
              })
              .catch(console.error);
          }}
          disabled={
            state.name?.length === 0 ||
            state.description?.length === 0 ||
            !state.specie_id?.value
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
