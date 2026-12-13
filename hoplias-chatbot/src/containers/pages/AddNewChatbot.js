import React, { useState, useEffect, useRef } from 'react';
import { Modal, ModalBody } from 'reactstrap';

const DEFAULT_CHATBOT_URL = 'https://hoplias-chatbot.vercel.app';

/**
 * Right-side modal that embeds the Hoplias AI assistant.
 * @param {boolean} modalOpen
 * @param {(eventOrOpen?: any) => void} toggleModal
 */
const AddNewChatbot = ({ modalOpen, toggleModal }) => {
  const [loading, setLoading] = useState(true);
  const iframeRef = useRef(null);
  const [iframeKey, setIframeKey] = useState(0);

  const chatbotUrl =
    process.env.REACT_APP_CHATBOT_URL || DEFAULT_CHATBOT_URL;

  useEffect(() => {
    if (modalOpen) {
      setLoading(true);
      setIframeKey((prev) => prev + 1);
    }
  }, [modalOpen]);

  const handleLoad = () => {
    setLoading(false);
  };

  return (
    <Modal
      isOpen={modalOpen}
      toggle={() => toggleModal(false)}
      wrapClassName="modal-right"
      backdrop
      onOpened={() => setLoading(true)}
    >
      <ModalBody style={{ padding: 0, overflow: 'hidden' }}>
        {loading && (
          <div
            style={{
              position: 'absolute',
              width: '100%',
              height: '600px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
            }}
          >
            <div className="loading" />
          </div>
        )}

        <iframe
          id="ifr"
          key={iframeKey}
          ref={iframeRef}
          src={chatbotUrl}
          width="100%"
          height="100%"
          style={{
            border: 'none',
            visibility: loading ? 'hidden' : 'visible',
            height: '100vh',
          }}
          allow="microphone *; clipboard-read; clipboard-write"
          title="Chatbot"
          onLoad={handleLoad}
          onError={() => {
            console.error('Error loading chatbot iframe');
            setLoading(false);
          }}
        />
      </ModalBody>
    </Modal>
  );
};

export default AddNewChatbot;
