/* eslint-disable react/no-array-index-key */
/* eslint-disable react/no-danger */
import React, { useState } from 'react';
import { Row, Collapse, Card, Button } from 'reactstrap';
import { useIntl } from 'react-intl';

import Breadcrumb from '../../../../containers/navs/Breadcrumb';
import {
  Separator,
  Colxx,
} from '../../../../components/common/CustomBootstrap';

const Faq = ({ match }) => {
  const intl = useIntl();

  const [showingIndex, setShowIndex] = useState(0);

  const faqData = [
    {
      question: intl.messages['faq.question-1'],
      answer: intl.messages['faq.answer-1'],
    },
    {
      question: intl.messages['faq.question-2'],
      answer: intl.messages['faq.answer-2'],
    },
    {
      question: intl.messages['faq.question-3'],
      answer: intl.messages['faq.answer-3'],
    },
    {
      question: intl.messages['faq.question-4'],
      answer: intl.messages['faq.answer-4'],
    },
    {
      question: intl.messages['faq.question-5'],
      answer: intl.messages['faq.answer-5'],
    },
    {
      question: intl.messages['faq.question-6'],
      answer: intl.messages['faq.answer-6'],
    },
    {
      question: intl.messages['faq.question-7'],
      answer: intl.messages['faq.answer-7'],
    },
  ];

  return (
    <>
      <Row>
        <Colxx xxs="12">
          <Breadcrumb heading="menu.faq" match={match} />
          <Separator className="mb-5" />
        </Colxx>

        <Colxx xxs="12" className="mb-4">
          <>
            {faqData.map((item, index) => {
              return (
                <Card className="d-flex mb-3" key={`faqItem_${index}`}>
                  <div className="d-flex flex-grow-1 min-width-zero">
                    <Button
                      color="link"
                      className="card-body  btn-empty btn-link list-item-heading text-left text-one"
                      onClick={() => setShowIndex(index)}
                      aria-expanded={showingIndex === index}
                    >
                      {item.question}
                    </Button>
                  </div>
                  <Collapse isOpen={showingIndex === index}>
                    <div
                      className="card-body accordion-content pt-0"
                      dangerouslySetInnerHTML={{ __html: item.answer }}
                    />
                  </Collapse>
                </Card>
              );
            })}
          </>
        </Colxx>
      </Row>
    </>
  );
};

export default Faq;
