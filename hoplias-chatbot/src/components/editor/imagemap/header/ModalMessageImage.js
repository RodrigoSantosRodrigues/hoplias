import React from 'react';
import Modal from 'react-bootstrap/Modal';
import {
    Button,
  } from "reactstrap";

const ModalMessageImage = (props) => {

    return (
        <>
            <Modal show={props.showModal } onHide={props.handleClose} className="rde-editor-modal">
                <Modal.Header closeButton>
                    <Modal.Title>Image not found!</Modal.Title>
                </Modal.Header>
                <Modal.Body>Upload an image to continue.</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" outline onClick={() => props.handleClose(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default ModalMessageImage;
