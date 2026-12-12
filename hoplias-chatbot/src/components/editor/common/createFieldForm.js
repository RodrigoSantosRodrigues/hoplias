import React from 'react';

function nestValues(flat) {
    const nested = {};
    Object.keys(flat).forEach((name) => {
        const parts = name.split('.');
        let cursor = nested;
        parts.forEach((part, index) => {
            if (index === parts.length - 1) {
                cursor[part] = flat[name];
                return;
            }
            if (!cursor[part] || typeof cursor[part] !== 'object') {
                cursor[part] = {};
            }
            cursor = cursor[part];
        });
    });
    return nested;
}

export default function createFieldForm(onValuesChange) {
    const store = {};
    const listeners = new Set();

    const notify = () => {
        listeners.forEach((listener) => listener());
    };

    return {
        getFieldDecorator: (name, options = {}) => (child) => {
            if (!child) {
                return child;
            }
            const current = Object.prototype.hasOwnProperty.call(store, name)
                ? store[name]
                : options.initialValue;
            const valueProp = options.valuePropName || 'value';
            return React.cloneElement(child, {
                [valueProp]: current,
                onChange: (...args) => {
                    const eventValue = args[0];
                    const next = eventValue && eventValue.target
                        ? (eventValue.target.type === 'checkbox' ? eventValue.target.checked : eventValue.target.value)
                        : eventValue;
                    store[name] = next;
                    if (typeof child.props.onChange === 'function') {
                        child.props.onChange(...args);
                    }
                    if (typeof onValuesChange === 'function') {
                        onValuesChange(nestValues({ [name]: next }), nestValues(store));
                    }
                    notify();
                },
            });
        },
        getFieldValue: (name) => store[name],
        setFieldsValue: (values = {}) => {
            Object.keys(values).forEach((key) => {
                store[key] = values[key];
            });
            notify();
        },
        resetFields: () => {
            Object.keys(store).forEach((key) => {
                delete store[key];
            });
            notify();
        },
        validateFields: (callback) => {
            if (typeof callback === 'function') {
                callback(null, { ...store });
            }
        },
    };
}
