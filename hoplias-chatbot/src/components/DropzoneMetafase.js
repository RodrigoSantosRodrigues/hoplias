// Componente Dropzone
import React, { Component } from 'react';
import DropzoneComponent from 'react-dropzone-component';
import 'dropzone/dist/min/dropzone.min.css';

const ReactDOMServer = require('react-dom/server');

const dropzoneComponentConfig = {
  postUrl: 'https://httpbin.org/post',
};

const dropzoneConfig = {
  thumbnailHeight: 160,
  maxFilesize: 10,
  maxFiles: 1,  // Limitar a um arquivo
  previewTemplate: ReactDOMServer.renderToStaticMarkup(
    <div className="dz-preview dz-file-preview mb-3">
      <div className="d-flex flex-row ">
        <div className="p-0 w-30 position-relative">
          <div className="dz-error-mark">
            <span>
              <i />{' '}
            </span>
          </div>
          <div className="dz-success-mark">
            <span>
              <i />
            </span>
          </div>
          <div className="preview-container">
            <img data-dz-thumbnail className="img-thumbnail border-0" alt="" />
            <i className="simple-icon-doc preview-icon" />
          </div>
        </div>
        <div className="pl-3 pt-2 pr-2 pb-1 w-70 dz-details position-relative">
          <div>
            {' '}
            <span data-dz-name />{' '}
          </div>
          <div className="text-primary text-extra-small" data-dz-size />
          <div className="dz-progress">
            <span className="dz-upload" data-dz-uploadprogress />
          </div>
          <div className="dz-error-message">
            <span data-dz-errormessage />
          </div>
        </div>
      </div>
      <a href="#/" className="remove" data-dz-remove>
        {' '}
        <i className="glyph-icon simple-icon-trash" />{' '}
      </a>
    </div>
  ),
  headers: { 'My-Awesome-Header': 'header value' },
};

export default class Dropzone extends Component {
  constructor(props) {
    super(props);
    this.state = {
      uploadedFile: null,
    };
  }

  clear() {
    this.myDropzone.removeAllFiles(true);
    this.setState({ uploadedFile: null }); 
    if (this.props.onFileChange) {
      this.props.onFileChange(null); 
    }
  }

  handleFileAdded = (file) => {
    this.setState({ uploadedFile: file });
    if (this.props.onFileChange) {
      this.props.onFileChange(file); 
    }
  };

  handleFileRemoved = (file) => {
    this.setState({ uploadedFile: null });
    if (this.props.onFileChange) {
      this.props.onFileChange(null); 
    }
  };

  render() {
    return (
      <DropzoneComponent
        config={dropzoneComponentConfig}
        djsConfig={dropzoneConfig}
        eventHandlers={{
          init: (dropzone) => {
            this.myDropzone = dropzone;
            dropzone.on("addedfile", this.handleFileAdded);
            dropzone.on("removedfile", this.handleFileRemoved);
          },
        }}
      />
    );
  }
}
