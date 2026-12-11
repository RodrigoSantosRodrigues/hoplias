import React from 'react';
import { Input, Label } from 'reactstrap';
import IntlMessages from '../../helpers/IntlMessages';

const AddressFormSetting = ({
  setAddress,
  address,
}) => {

  const formatZipCode = (value) => {
    const numericValue = value.replace(/\D/g, '');
    if (numericValue.length <= 8) {
      return numericValue.replace(/(\d{5})(\d{0,3})/, '$1-$2');
    }
    return numericValue.slice(0, 9).replace(/(\d{5})(\d{0,3})/, '$1-$2');
  };

  const handleZipCodeChange = (e) => {
    const newValue = e.target.value;
    const formattedValue = formatZipCode(newValue);
    setAddress({ ...address, zipCode: formattedValue });
  };

  return (
    <>
      <Label className="mt-4">
        <IntlMessages id="pages.name-address" />
      </Label>
      <Input
        value={address.name}
        placeholder="Nome do local"
        onChange={(e) => setAddress({ ...address, name: e.target.value })}
      />
      <Label className="mt-4">
        <span style={{ marginRight: '0.5rem' }}>
          <IntlMessages id="pages.zip-code" />
        </span>
        {/* <a
          href="https://buscacepinter.correios.com.br/app/endereco/index.php"
          rel="noopener noreferrer"
          target="_blank"
          style={{ textDecoration: 'underline' }}
        >
          <IntlMessages id="ideogram.zip-code-question" />
        </a> */}
      </Label>
      <Input
        value={address.zipCode ? address.zipCode : address.zip_code}
        placeholder="Ex:12345-678"
        onChange={handleZipCodeChange}
      />
      <Label className="mt-4">
        <IntlMessages id="pages.street" />
      </Label>
      <Input
        value={address.street}
        placeholder="Ex: Rua Central..."
        onChange={(e) => setAddress({ ...address, street: e.target.value })}
      />
      <Label className="mt-4">
        <IntlMessages id="pages.number" />
      </Label>
      <Input
        type="number"
        value={address.number}
        placeholder="Ex: 101"
        onChange={(e) => setAddress({ ...address, number: e.target.value })}
      />
      <Label className="mt-4">
        <IntlMessages id="pages.neighborhood" />
      </Label>
      <Input
        value={address.neighborhood}
        placeholder="Ex: Centro"
        onChange={(e) =>
          setAddress({ ...address, neighborhood: e.target.value })
        }
      />
      <Label className="mt-4">
        <IntlMessages id="pages.state" />
      </Label>
      <Input
        value={address.state}
        placeholder="Ex: MG"
        onChange={(e) => setAddress({ ...address, state: e.target.value })}
      />
      <Label className="mt-4">
        <IntlMessages id="pages.city" />
      </Label>
      <Input
        value={address.city}
        placeholder="Ex: Belo Horizonte"
        onChange={(e) => setAddress({ ...address, city: e.target.value })}
      />
      <Label className="mt-4">
        <IntlMessages id="pages.complement" />
      </Label>
      <Input
        value={address.complement}
        placeholder="Ex: Bloco 2, Apto 201"
        onChange={(e) => {
          setAddress({ ...address, complement: e.target.value });
        }}
      />
        <Label className="mt-4">
        <IntlMessages id="pages.latitude" />
      </Label>
      <Input
        value={address.latitude}
        placeholder="Ex: -3.7172"
        onChange={(e) => {
          setAddress({ ...address, latitude: e.target.value });
        }}
      />
        <Label className="mt-4">
        <IntlMessages id="pages.longitude" />
      </Label>
      <Input
        value={address.longitude}
        placeholder="Ex: -38.5434"
        onChange={(e) => {
          setAddress({ ...address, longitude: e.target.value });
        }}
      />
    </>
  );
};

export default AddressFormSetting;
