import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from 'ai';
import { xai } from '@ai-sdk/xai';
import { openai } from '@ai-sdk/openai'
import { deepseek } from '@ai-sdk/deepseek';
import {
  artifactModel,
  chatModel,
  reasoningModel,
  titleModel,
} from './models.test';
import { isTestEnvironment } from '../constants';

export const myProvider = isTestEnvironment
  ? customProvider({
      languageModels: {
        'chat-model': chatModel,
        'chat-model-reasoning': reasoningModel,
        'title-model': titleModel,
        'artifact-model': artifactModel,
      },
    })
  : customProvider({
      languageModels: {
        // @ts-ignore
        'chat-model': xai('grok-2-vision-1212'), // openai('gpt-4o') |  anthropic('claude-3-5-sonnet')
        'chat-model-reasoning': wrapLanguageModel({
          model: xai('grok-3-mini-fast'),
          middleware: extractReasoningMiddleware({ tagName: 'think' }),
        }),
        // @ts-ignore
        'title-model': xai('grok-2-vision-1212'),
        'artifact-model': xai('grok-2-vision-1212'),
      },
      imageModels: {
        'small-model': xai.imageModel('grok-2-image-1212'),
      },
    });
