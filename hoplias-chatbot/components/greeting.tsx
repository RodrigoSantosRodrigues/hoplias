'use client';

import { motion } from 'framer-motion';
import { useIntl } from 'react-intl';
import { intlText } from '@/lib/intl-text';

export const Greeting = () => {
  const intl = useIntl();
  const text = (id: string, fallback: string) =>
    intlText(intl.messages, id, fallback);

  return (
    <div
      key="overview"
      className="max-w-3xl mx-auto md:mt-20 px-8 size-full flex flex-col justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.5 }}
        className="text-2xl font-semibold"
      >
        {text('chat.greeting', 'Hello there!')}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.6 }}
        className="text-2xl text-zinc-500"
      >
        {text('chat.greeting-detail', 'How can I help you today?')}
      </motion.div>
    </div>
  );
};
