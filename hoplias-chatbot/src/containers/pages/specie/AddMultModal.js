/* eslint-disable react/no-array-index-key */
import React, { useState } from 'react';
import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Table,
} from 'reactstrap';
import { NotificationManager } from '../../../components/common/react-notifications';
import IntlMessages from '../../../helpers/IntlMessages';
import { importMult } from '../../../services/specie-service';

const Pagination = ({ totalPages, currentPage, handlePageChange }) => {
  const generatePages = () => {
    const pages = [];
    pages.push(0, 1);
    if (currentPage > 4) {
      pages.push('...');
    }

    const startPage = Math.max(2, currentPage - 2);
    const endPage = Math.min(totalPages - 3, currentPage + 2);
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 5) {
      pages.push('...');
    }

    pages.push(totalPages - 2, totalPages - 1);

    return pages;
  };

  const pages = generatePages();

  return (
    <div className="pagination d-flex justify-content-center align-items-center">
      <Button
        className="btn-icon btn-shadow"
        disabled={currentPage === 0}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        <i className="simple-icon-arrow-left" />
      </Button>
      {pages.map((page, index) => (
        <React.Fragment key={index}>
          {page === '...' ? (
            <span className="mx-2">...</span>
          ) : (
            <Button
              color="primary"
              className={`btn-icon btn-shadow mx-1 ${page === currentPage ? 'active' : ''}`}
              onClick={() => handlePageChange(page)}
            >
              {page + 1}
            </Button>
          )}
        </React.Fragment>
      ))}

      <Button
        className="btn-icon btn-shadow"
        disabled={currentPage === totalPages - 1}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        <i className="simple-icon-arrow-right" />
      </Button>
    </div>
  );
};

const AddMultModal = ({ modalOpen, toggleImportModal, createdEvent, setCreatedEvent }) => {
  const [file, setFile] = useState(null);
  const [importResult, setImportResult] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;

  const downloadLinks = [
    {
      url: '#',
      label: '.XLSX',
      disabled: true,
    },
    {
      url: '#',
      label: '.XLS',
      disabled: true,
    },
    {
      url: '#',
      label: '.CSV',
      disabled: true,
    },
    {
      url: '#',
      label: '.ODS',
      disabled: true,
    },
  ];

  const handleImport = () => {
    if (file) {
      importMult(file)
        .then((response) => {
          const { data } = response.data;
          setImportResult(response.data);

          if (data && data.length > 0) {
            if (data.find((item) => item.success === false)) {
              NotificationManager.warning(
                <IntlMessages id="label.error" />,
                <IntlMessages id="pages.error-import" />,
                3000,
                null,
                null,
                ''
              );
            } else {
              NotificationManager.success(
                '',
                'Success',
                3000,
                null,
                null,
                ''
              );
              setCreatedEvent(!createdEvent);
              setFile(null);
            }
          } else {
            NotificationManager.success(
              '',
              'Success',
              3000,
              null,
              null,
              ''
            );
            toggleImportModal();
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
              <IntlMessages id="pages.error-import" />,
              3000,
              null,
              null,
              ''
            );
          }
        });
    } else {
      NotificationManager.warning(
        'Aviso',
        'Por favor, selecione um arquivo para importar',
        3000,
        null,
        null,
        ''
      );
    }
  };

  const totalPages = importResult
    ? Math.ceil(importResult.data.length / itemsPerPage)
    : 0;
  const currentData = importResult
    ? importResult.data.slice(
        currentPage * itemsPerPage,
        (currentPage + 1) * itemsPerPage
      )
    : [];

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleImportModal}
      wrapClassName="modal-right"
    >
      <ModalHeader toggle={toggleImportModal}>
        <IntlMessages id="pages.add-mult" />
      </ModalHeader>
      <ModalBody>
        <div className="mb-5">
          <div className="d-flex justify-content-between align-items-center">
            <p>Import a file (Feature under construction)</p>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Excel online
            </a>
          </div>
          <Input
            type="file"
            id="fileInput"
            label="Choose the file"
            accept=".xlsx, .xls, .csv, .ods"
            onChange={(e) => setFile(e.target.files[0])}
            disabled
          />
        </div>

        {importResult && importResult.data.length > 0 && (
          <div className="mb-5">
            <p>Resultados da Importação</p>
            <Table>
              <thead>
                <tr>
                  <th style={{ width: '30%' }}>Nome</th>
                  <th style={{ width: '30%' }}>Email</th>
                  <th style={{ width: '40%' }}>Motivo</th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((item, index) => (
                  <tr key={index}>
                    <td>{item.item['Nome completo']}</td>
                    <td>{item.item.Email}</td>
                    <td>{item.message}</td>
                  </tr>
                ))}
              </tbody>
            </Table>

            <Pagination totalPages={totalPages} currentPage={currentPage} handlePageChange={handlePageChange} />
          </div>
        )}

        <p>Download formats</p>
        <div
          className="d-flex justify-content-center"
          style={{ marginTop: '1rem' }}
        >
          {downloadLinks.map((link) => (
            <Button
              key={link.label}
              color="primary"
              href={link.url}
              disabled={link.disabled}
              download
              target="_blank"
              style={{ marginRight: '0.5rem' }}
            >
              <i
                className="iconsminds-download align-middle"
                style={{ color: '#ffff', fontSize: 17 }}
              />{' '}
              {link.label}
            </Button>
          ))}
        </div>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" outline onClick={toggleImportModal}>
          <IntlMessages id="pages.cancel" />
        </Button>
        <Button color="primary" onClick={handleImport}>
          <IntlMessages id="todo.submit" />
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default AddMultModal;
