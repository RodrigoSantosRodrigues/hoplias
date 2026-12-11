'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { stepFlags } from './ui-actions';

export default function StepHint() {
  const params = useSearchParams();
  const dispatch = useDispatch();
  useEffect(() => {
    stepFlags(params.get('step')).forEach((action) => dispatch(action));
  }, [params, dispatch]);
  return null;
}
