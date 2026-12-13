/* eslint-disable react/no-array-index-key */
import ptBR from 'date-fns/locale/pt-BR';
import React, { useState, useEffect } from 'react';
import { injectIntl } from 'react-intl';
import Select from 'react-select';
import DatePicker, { registerLocale } from 'react-datepicker';
import { useNavigate } from 'react-router-dom';
import 'react-datepicker/dist/react-datepicker.css';
import {
  Button,
  ButtonDropdown,
  Collapse,
  Input,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Row,
  UncontrolledDropdown,
} from 'reactstrap';
import { Colxx, Separator } from '../../../components/common/CustomBootstrap';
import {
  DataListIcon,
  ImageListIcon,
  ThumbListIcon,
} from '../../../components/svg';
import IntlMessages from '../../../helpers/IntlMessages';
import Breadcrumb from '../../navs/Breadcrumb';
import { getAll } from '../../../services/address-service';
import CustomSelectInput from '../../../components/common/CustomSelectInput';
import { getSelectedAccount } from '../../../helpers/Utils';

registerLocale('ptBR', ptBR);

const theme = localStorage.getItem("__theme_selected_color");

const isDarkTheme = theme === 'dark.bluenavy';

const customStyles = {
  control: (provided, state) => ({
    ...provided,
    minHeight: '1.5rem',
    height: '1.5rem',
    width: '200px',
    borderColor: state.isFocused ? '#66869C' : isDarkTheme ? '#424242' : '#CCCCCC',
    boxShadow: state.isFocused ? '0 0 0 0px #66869C' : 'none',
    '&:hover': {
      borderColor: '#66869C',
    },
    backgroundColor: 'transparent',
  }),
  valueContainer: (provided) => ({
    ...provided,
    height: '1.5rem',
    padding: '0 8px',
    backgroundColor: 'transparent',
  }),
  input: (provided) => ({
    ...provided,
    margin: '0px',
    padding: '0px',
    backgroundColor: 'transparent',
  }),
  dropdownIndicator: (provided) => ({
    ...provided,
    color: isDarkTheme ? '#424242' : 'inherit',
  }),
  indicatorsContainer: (provided) => ({
    ...provided,
    height: '1.5rem',
  }),
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: 'transparent',
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    backgroundColor: 'transparent',
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    backgroundColor: 'transparent',
    color: 'inherit',
    ':hover': {
      backgroundColor: 'transparent',
    },
  }),
  menu: (provided) => ({
    ...provided,
    backgroundColor: isDarkTheme ? '#333333' : '#FFFFFF',
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? isDarkTheme ? '#555555' : '#B3D4FC'
      : state.isFocused
      ? isDarkTheme ? '#444444' : '#EEEEEE'
      : 'transparent',
  }),
};

const addPermissions = [
  'ADD_KARIOTYPE',
];

const ListPageHeading = ({
  label,
  intl,
  displayMode,
  changeDisplayMode,
  handleChangeSelectAll,
  // changeOrderBy,
  changePageSize,
  selectedPageSize,
  totalItemCount,
  selectedOrderOption,
  match,
  startIndex,
  endIndex,
  selectedItemsLength,
  itemsLength,
  onSearchKey,
  // orderOptions,
  pageSizes,
  toggleModal,
  edit,
  deletekariotype,
  heading,
  onChangeValue,
  setStartDate,
  setEndDate,
  setSelectedOptionsCity,
  setSelectedOptionsStatus,
  startDate,
  endDate,
  selectedOptionsCity,
  selectedOptionsStatus,
}) => {
  const navigate = useNavigate();

  const [dropdownSplitOpen, setDropdownSplitOpen] = useState(false);
  const [displayOptionsIsOpen, setDisplayOptionsIsOpen] = useState(true);
  const [collapse, setCollapse] = useState(false);
  const [cities, setCities] = useState([]);

  const selectedAccount = getSelectedAccount();
  const isAdministrator = selectedAccount.roles.includes('ADMINISTRATOR');

  const canAdd =  addPermissions.some(permission => selectedAccount.rules.includes(permission)) || isAdministrator;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAll(100, selectedOrderOption, 1, '');
        const { addresses } = response.data;
        const uniqueCities = [...new Set(addresses.map((item) => item?.city ? item.city : item.name))].sort(
          (a, b) => a.localeCompare(b)
        );
        setCities(uniqueCities);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [selectedPageSize]);

  const { messages } = intl;

  const handleClick = () => {
    toggleModal();
    navigate(`/app/analysis/editor`);
  };

  return (
    <Row>
      <Colxx xxs="12">
        <div className="mb-2">
          <h1>
            <IntlMessages id={heading} />
          </h1>

          <div className="text-zero top-right-button-container">
            { canAdd && (
              <Button
                onClick={handleClick}
                color="primary"
                size="lg"
                className="top-right-button"
              >
                <IntlMessages id="pages.add-new" />
              </Button>
            )}
            {'  '}
            <ButtonDropdown
              isOpen={dropdownSplitOpen}
              toggle={() => setDropdownSplitOpen(!dropdownSplitOpen)}
            >
              <div className="btn btn-primary btn-lg pl-4 pr-0 check-button check-all">
                <Input
                  className="custom-checkbox mb-0 d-inline-block"
                  type="checkbox"
                  id="checkAll"
                  checked={selectedItemsLength >= itemsLength}
                  onChange={() => handleChangeSelectAll(true)}
                  label={
                    <span
                      className={`custom-control-label ${
                        selectedItemsLength > 0 &&
                        selectedItemsLength < itemsLength
                          ? 'indeterminate'
                          : ''
                      }`}
                    />
                  }
                />
              </div>
              <DropdownToggle
                caret
                color="primary"
                className="dropdown-toggle-split btn-lg"
              />
              <DropdownMenu right>
                {selectedItemsLength > 0 && (
                  <DropdownItem onClick={() => deletekariotype()}>
                    <IntlMessages id="pages.remove-many" />
                  </DropdownItem>
                )}
                {selectedItemsLength > 0 && (
                  <DropdownItem>
                    <IntlMessages id="pages.export" />
                  </DropdownItem>
                )}
              </DropdownMenu>
            </ButtonDropdown>
          </div>
          <Breadcrumb />
        </div>

        <div className="mb-2">
          <Button
            color="empty"
            className="pt-0 pl-0 d-inline-block d-md-none"
            onClick={() => setDisplayOptionsIsOpen(!displayOptionsIsOpen)}
          >
            <IntlMessages id="pages.display-options" />{' '}
            <i className="simple-icon-arrow-up align-middle" />
          </Button>
          <Collapse
            isOpen={displayOptionsIsOpen}
            className="d-md-block"
            id="displayOptions"
          >
            <span className="mr-3 d-inline-block float-md-left">
              <a
                href="#/"
                className={`mr-2 view-icon ${
                  displayMode === 'list' ? 'active' : ''
                }`}
                onClick={() => changeDisplayMode('list')}
              >
                <DataListIcon />
              </a>
              <a
                href="#/"
                className={`mr-2 view-icon ${
                  displayMode === 'thumblist' ? 'active' : ''
                }`}
                onClick={() => changeDisplayMode('thumblist')}
              >
                <ThumbListIcon />
              </a>
              <a
                href="#/"
                className={`mr-2 view-icon ${
                  displayMode === 'imagelist' ? 'active' : ''
                }`}
                onClick={() => changeDisplayMode('imagelist')}
              >
                <ImageListIcon />
              </a>
            </span>
            <div className="mr-3 float-md-left  pt-1 mb-3">
              <div className="mr-1 mb-1 d-inline-block">
                <DatePicker
                  selected={startDate}
                  onChange={(date) => {
                    setStartDate(date);
                  }}
                  placeholderText={messages['pages.start-date']}
                  dateFormat="dd/MM/yyyy"
                  locale="ptBR"
                  className="custom-date-picker"
                />
              </div>

              <div className="mr-1 d-inline-block mb-2">
                <DatePicker
                  selected={endDate}
                  onChange={(date) => {
                    setEndDate(date);
                  }}
                  placeholderText={messages['pages.end-date']}
                  dateFormat="dd/MM/yyyy"
                  locale="ptBR"
                  className="custom-date-picker"
                />
              </div>
              {/* <div className="mr-1 d-inline-block mb-2">
                <Select
                  components={{ Input: CustomSelectInput }}
                  className="custom-filter"
                  // isMulti
                  name="form-field-name"
                  value={selectedOptionsCity}
                  onChange={setSelectedOptionsCity}
                  placeholder={intl.messages['status.all.city']}
                  options={[
                    { label: intl.messages['status.all.city'], value: '', key: 'all' },
                    ...cities.map((city, index) => ({
                      label: city,
                      value: city,
                      key: index,
                    })),
                  ]}
                  styles={customStyles}
                />
              </div>
              <div className="mr-1 d-inline-block">
                <Select
                  components={{ Input: CustomSelectInput }}
                  className="custom-filter"
                  // isMulti
                  name="form-field-name"
                  value={selectedOptionsStatus}
                  onChange={setSelectedOptionsStatus}
                  placeholder={intl.messages['status.all']}
                  options={[
                    { label: intl.messages['status.all'], value: '', key: 0 },
                    { label: intl.messages['status.planned'], value: 'PLANNED', key: 1 },
                    { label: intl.messages['status.completed'], value: 'COMPLETED', key: 2 },
                    { label: intl.messages['status.pending'], value: 'PENDING', key: 3 },
                    { label: intl.messages['status.canceled'], value: 'CANCELED', key: 4 },
                    { label: intl.messages['status.paused'], value: 'PAUSED', key: 5 },
                    { label: intl.messages['status.segmented_chromosomes'], value: 'SEGMENTED_CHROMOSOMES', key: 6 },
                    { label: intl.messages['status.centromere_localized'], value: 'CENTROMERE_LOCALIZED', key: 7 },
                    { label: intl.messages['status.classified_chromosomes'], value: 'CLASSIFIED_CHROMOSOMES', key: 8 },
                  ]}
                  styles={{ ...customStyles }}
                />
              </div> */}
            </div>
            <div className="d-block d-md-inline-block pt-1">
              <UncontrolledDropdown className="mr-1 float-md-left btn-group mb-1">
                <a
                  href="#/"
                  className={`mr-2 view-icon ${collapse ? 'active' : ''}`}
                  onClick={() => setCollapse(!collapse)}
                >
                  <i className="simple-icon-question" />
                </a>
              </UncontrolledDropdown>
              {/* <UncontrolledDropdown className="mr-1 float-md-left btn-group mb-1">
                <DropdownToggle caret color="outline-dark" size="xs">
                  <IntlMessages id="pages.searchby" />
                  {selectedOrderOption.label}
                </DropdownToggle>
                <DropdownMenu>
                  {orderOptions.map((order, index) => {
                    return (
                      <DropdownItem
                        key={index}
                        onClick={() => changeOrderBy(order.column)}
                      >
                        {order.label}
                      </DropdownItem>
                    );
                  })}
                </DropdownMenu>
              </UncontrolledDropdown> */}
              <div
                className="search-sm d-inline-block float-md-left mr-1 mb-1 align-top"
                onClick={() => onSearchKey('search')}
              >
                <input
                  type="text"
                  name="keyword"
                  id="search"
                  placeholder={messages['menu.search']}
                  onKeyPress={(e) => onSearchKey(e)}
                  onChange={(e) => {
                    const value = e.target.value.toLowerCase();
                    if (value.length > 3) {
                      onChangeValue(value);
                    }
                  }}
                />
              </div>
            </div>
            <div className="float-md-right pt-1">
              <span className="text-muted text-small mr-1">{`${intl.messages["label.displaying"]} ${startIndex}-${endIndex} ${intl.messages["label.of"]} ${totalItemCount} `}</span>
              <UncontrolledDropdown className="d-inline-block">
                <DropdownToggle caret color="outline-dark" size="xs">
                  {selectedPageSize}
                </DropdownToggle>
                <DropdownMenu right>
                  {pageSizes.map((size, index) => {
                    return (
                      <DropdownItem
                        key={index}
                        onClick={() => changePageSize(size)}
                      >
                        {size}
                      </DropdownItem>
                    );
                  })}
                </DropdownMenu>
              </UncontrolledDropdown>
            </div>
          </Collapse>
        </div>
        <Separator className="mb-5" />
        <Collapse isOpen={collapse}>
          <div
            className="p-4"
            style={{
              marginBottom: '1.5rem',
              border: '1px solid #184f90',
            }}
          >
            <p className="mb-0" style={{ color: '#909090' }}>
              <IntlMessages id="kariotype.help-description" />
            </p>
          </div>
        </Collapse>
      </Colxx>
    </Row>
  );
};

export default injectIntl(ListPageHeading);
