/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
import React from 'react';
import { Formik, Form, Field } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import { FormGroup, Label } from 'reactstrap';
import { FormikTagsInput } from './FormikFields';
import IntlMessages from '../../helpers/IntlMessages';

const SignupSchema = Yup.object().shape({
  tags: Yup.array().min(1, 'Tag é obrigatório').required('Tag é obrigatório'),
});

function updateList(originalList, newElements) {
  const setOriginal = new Set(originalList);

  newElements.forEach(element => {
      if (!setOriginal.has(element)) {
          originalList.push(element);
          setOriginal.add(element);
      }
  });

  return originalList;
}

const Tags = ({ tags, setTags }) => {
  const dispatch = useDispatch();
  const editorReducer = useSelector((state) => state.editorReducer);

  const onSubmit = (values, { setSubmitting }) => {
    setTags(values.tags);
    dispatch({ type: 'UPDATE_TAGS', tags: updateList(editorReducer.tags, values.tags) });
  };

  return (
    <div>
      <Formik
        initialValues={{
          tags: tags || [],
        }}
        validationSchema={SignupSchema}
        onSubmit={onSubmit}
      >
        {({
          handleSubmit,
          setFieldValue,
          setFieldTouched,
          handleChange,
          handleBlur,
          values,
          errors,
          touched,
          isSubmitting,
        }) => (
          <Form className="av-tooltip tooltip-label-bottom">
            <FormGroup className="form-group has-top-label">
              <Label className="d-block" style={{ fontSize: '95%' }}>
                <i className="simple-icon-info" />
                <IntlMessages id="todo.tags-text" />
              </Label>
              <FormikTagsInput
                name="tags"
                value={values.tags}
                onChange={setFieldValue}
                onBlur={() => {
                  handleBlur('tags');
                  handleSubmit();
                }}
              />

              {errors.tags && touched.tags ? (
                <div className="invalid-feedback d-block">{errors.tags}</div>
              ) : null}
            </FormGroup>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Tags;
