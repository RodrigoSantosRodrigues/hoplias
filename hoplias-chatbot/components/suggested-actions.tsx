'use client';

import { motion } from 'framer-motion';
import { useIntl } from 'react-intl';
import { Button } from './ui/button';
import { memo } from 'react';
import type { UseChatHelpers } from '@ai-sdk/react';
import type { VisibilityType } from './visibility-selector';
import type { ChatMessage } from '@/lib/types';
import { intlText } from '@/lib/intl-text';

interface SuggestedActionsProps {
  chatId: string;
  sendMessage: UseChatHelpers<ChatMessage>['sendMessage'];
  selectedVisibilityType: VisibilityType;
}

function PureSuggestedActions({
  chatId,
  sendMessage,
  selectedVisibilityType,
}: SuggestedActionsProps) {
  const intl = useIntl();
  const text = (id: string, fallback: string) =>
    intlText(intl.messages, id, fallback);
  const suggestedActions = [
    {
      titleId: 'chat.suggest.advantages.title',
      title: 'What are the advantages',
      labelId: 'chat.suggest.advantages.label',
      label: 'of using Hoplias Toolkit?',
      actionId: 'chat.suggest.advantages.action',
      action: 'What are the advantages of using Hoplias Toolkit?',
    },
    {
      titleId: 'chat.suggest.assemble.title',
      title: 'Assemble a karyotype',
      labelId: 'chat.suggest.assemble.label',
      label: 'how to assemble a karyotype.',
      actionId: 'chat.suggest.assemble.action',
      action: 'assemble a karyotype and how to assemble a karyotype.',
    },
    {
      titleId: 'chat.suggest.understand.title',
      title: 'Help me understand karyotype analysis',
      labelId: 'chat.suggest.understand.label',
      label: 'what it is for, and how to analyze it.',
      actionId: 'chat.suggest.understand.action',
      action: 'Help me understand karyotype analysi and what it is for, and how to analyze it.',
    },
    {
      titleId: 'chat.suggest.chromosome.title',
      title: 'What is chromosome',
      labelId: 'chat.suggest.chromosome.label',
      label: 'analysis in genetics.',
      actionId: 'chat.suggest.chromosome.action',
      action: 'What is chromosom analysis in genetics?',
    },
  ];

  return (
    <div
      data-testid="suggested-actions"
      className="grid sm:grid-cols-2 gap-2 w-full"
    >
      {suggestedActions.map((suggestedAction, index) => (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.05 * index }}
          key={`suggested-action-${suggestedAction.title}-${index}`}
          className={index > 1 ? 'hidden sm:block' : 'block'}
        >
          <Button
            variant="ghost"
            onClick={async () => {
              window.history.replaceState({}, '', `/chat/${chatId}`);

              sendMessage({
                role: 'user',
                parts: [{ type: 'text', text: text(suggestedAction.actionId, suggestedAction.action) }],
              });
            }}
            className="text-left border rounded-xl px-4 py-3.5 text-sm flex-1 gap-1 sm:flex-col w-full h-auto justify-start items-start"
          >
            <span className="font-medium">{text(suggestedAction.titleId, suggestedAction.title)}</span>
            <span className="text-muted-foreground">
              {text(suggestedAction.labelId, suggestedAction.label)}
            </span>
          </Button>
        </motion.div>
      ))}
    </div>
  );
}

export const SuggestedActions = memo(
  PureSuggestedActions,
  (prevProps, nextProps) => {
    if (prevProps.chatId !== nextProps.chatId) return false;
    if (prevProps.selectedVisibilityType !== nextProps.selectedVisibilityType)
      return false;

    return true;
  },
);
