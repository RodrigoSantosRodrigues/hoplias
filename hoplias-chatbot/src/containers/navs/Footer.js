import React from 'react';
import { Row } from 'reactstrap';
import { Colxx } from '../../components/common/CustomBootstrap';

const Footer = () => {
  return (
    <footer className="page-footer">
      <div className="footer-content">
        <div className="container-fluid">
          <Row>
            <Colxx xxs="12" sm="6">
              <p className="mb-0 text-muted">
                <p>Theme developed by
                <a href="https://dribbble.com/ColoredStrategies" target="_blank" rel="noopener noreferrer">
                  {' '} ColoredStrategies {' '}
                </a> 
                 & adapted by 
                <a href="https://daftar.com.br" target="_blank" rel="noopener noreferrer">
                  {' '} Daftar {' '}
                </a> 
                © {new Date().getFullYear()}.{' '}Licensed under 
                  <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener noreferrer">
                  {' '} Creative Commons Attribution-NonCommercial 4.0 International
                  </a>.
                  Some rights reserved.
                </p>
              </p>
            </Colxx>
            <Colxx className="col-sm-6 d-none d-sm-block">
              <ul className="breadcrumb pt-0 pr-0 float-right">
                <li className="breadcrumb-item mb-0">Version V2.0.0</li>
              </ul>
            </Colxx>
          </Row>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
