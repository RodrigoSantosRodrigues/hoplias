import { streamObject, tool, type UIMessageStreamWriter } from 'ai';
import { z } from 'zod';
import type { Session } from 'next-auth';
import type { ChatMessage } from '@/lib/types';
import { generateUUID, renderChromosomesToCanvas } from '@/lib/utils';
import { getDocumentById, saveMessages } from '@/lib/db/queries';
import type { Suggestion } from '@/lib/db/schema';

import { myProvider } from '../providers';
import {
  artifactKinds,
  documentHandlersByArtifactKind,
} from '@/lib/artifacts/server';
import { getBySearch, getById, update, deletekariotype} from '../../services/kariotype-service';
import { segmentation } from '../../services/segmentation-service';
import { idiogram } from '../../services/kariogram-service';
import { 
  getBySearch as getBySearchIdiogram, 
  getById as getByIdIdiogram, 
  deleteIdiogram 
} from '../../services/idiogram-service';
import { preClassification, classification } from '../../services/classification-service';
import { centromere } from '../../services/centromere-service';
import { 
  getRequestPromptInputSegmentation, 
  validatePromptSegmentation,
  rebuildPromptSegmentation
} from '../prompts';
import { point } from 'drizzle-orm/pg-core';


interface requestInputSegmentationApiProps {
  partsImages: Array<Object>;
}

interface requestSegmentationApiProps {
  apiToken: string;
  session: Session;
  dataStream: UIMessageStreamWriter<ChatMessage>;
}

interface requestHopliasApiProps {
  apiToken: string;
}

interface UpdateChatSegmentationProps {
  session: Session;
  dataStream: UIMessageStreamWriter<ChatMessage>;
}

interface ResponseInputSegmentation {
  urlImage: string;
  imageResolution: number;
  fieldOfView: number;
  specieType: 'ANIMALS' | 'PLANTS' | 'HUMANS';
  ordenationType: 'SIZE' | 'CLASS_SIZE' | 'INDEX_CENTROMERIC' | 'CLASS_INDEX_CENTROMERIC';
} 


function attachUi(data: any, uiAction: { id: string; karyotypeId?: string; ideogramId?: string; step?: string }) {
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return { ...data, uiAction };
  }
  return { result: data, uiAction };
}

export const getKariotypesBySearch = ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Get the kariotypes created list by search parameters.',
  inputSchema: z.object({
    selectedPageSize: z.number(),
    selectedOrderOption: z.string(),
    currentPage: z.number(),
    search: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    selectedOptionsCity: z.string(),
    selectedOptionsStatus: z.string(),
  }),
  execute: async ({ 
    selectedPageSize, 
    selectedOrderOption,
    currentPage,
    search,
    startDate,
    endDate,
    selectedOptionsCity,
    selectedOptionsStatus,
  }) => {
    const response = await getBySearch(
      selectedPageSize,
      selectedOrderOption,
      currentPage,
      search,
      startDate,
      endDate,
      selectedOptionsCity,
      selectedOptionsStatus,
      apiToken,
    );

    const karioData = await response.data;
    return attachUi(karioData, { id: 'karyotype.list' });
  },
});

export const getKariotypeById = ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Get the kariotype started by id.',
  inputSchema: z.object({
    id: z.string(),
    page: z.number(),
    filter_type: z.string(),
  }),
  execute: async ({ 
    id, 
    page,
    filter_type,
  }) => {
    const response = await getById(
      id, 
      page,
      filter_type,
      apiToken,
    );

    const karioData = response.data;
    return attachUi(karioData, { id: 'karyotype.segmentation', karyotypeId: id });
  },
});

export const updateKariotypeById = ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Update kariotype by id.',
  inputSchema: z.object({
    id: z.string(),
    data: z.object({}),
  }),
  execute: async ({ 
    id, 
    data,
  }) => {
    const response = await update(
      id, 
      data,
      apiToken,
    );

    const karioData = response.data;
    return attachUi(karioData, { id: 'karyotype.segmentation', karyotypeId: id });
  },
});

export const removeKariotypeById = ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Remove kariotype by id.',
  inputSchema: z.object({
    id: z.string(),
  }),
  execute: async ({ 
    id,
  }) => {
    const response = await deletekariotype(
      id, 
      apiToken,
    );

    const karioData = response.data;
    return attachUi(karioData, { id: 'karyotype.list' });
  },
});

export const requestInputSegmentation = ({ partsImages }: requestInputSegmentationApiProps) => tool({
  description: 'Create input for segmentation of chromosomes.',
  inputSchema: z.object({}),
  execute: async ({}) => {
    const { elementStream } = streamObject({
      model: myProvider.languageModel('chat-model'),
      system: `Você é um assistente que orquestra parâmetros de análise de imagem usando experência do usuário e acessibilidade.\ 
      Por favor, indentifique a url da imagem com intenção de realizar a metáfase.\
      Isso é muito importante para os próximos passos. Max 1 url. Retorne os parâmetros da análise.`,
      prompt: getRequestPromptInputSegmentation(partsImages.map((part: any) => JSON.stringify(part.parts)).join('\n')),
      output: 'array',
      schema: z.object({
        urlImage: z.string(),
        imageResolution: z.number(),
        fieldOfView: z.number(),
        specieType: z.enum(['ANIMALS', 'PLANTS', 'HUMANS']).default('ANIMALS').describe('The specie type'),
        ordenationType: z.enum(['SIZE', 'CLASS_SIZE', 'INDEX_CENTROMERIC', 'CLASS_INDEX_CENTROMERIC']).default('CLASS_SIZE').describe('The ordenation type'),
      }),
    });

    for await (const element of elementStream) {
      return element as ResponseInputSegmentation;
    }
  },
});

export const requestSegmentation = ({ apiToken, session, dataStream }: requestSegmentationApiProps) => tool({
  description: 'Segmentation image of chromosomes',
  inputSchema: z.object({
    urlImage: z.string().regex(
      /^https:\/\/.*\.(jpg|jpeg|png|bmp|tif|tiff)(\?.*)?$/i,
      {
        message: '❌ The provided image URL is not valid or is not in an accepted format.\
          Please use a URL obtained from previous message parts.\
          Please send the correct URL again.',
      }
    ),
    blockValue: z.number(),
    hardProcess: z.boolean(),
    properties: z.object({
      image_resolution: z.number(),
      field_of_view: z.number(),
      specie_type: z.enum(['ANIMALS', 'PLANTS', 'HUMANS']).default('ANIMALS'),
      ordenation_type: z.enum(['SIZE', 'CLASS_SIZE', 'INDEX_CENTROMERIC', 'CLASS_INDEX_CENTROMERIC']).default('CLASS_SIZE'),
    }),
    title: z.string(),
    kind: z.enum(artifactKinds).default('image').describe('The kind of the document to be created'),
  }),
  outputSchema: z.object({
    id: z.string(),
    title: z.string(),
    kind: z.enum(artifactKinds),
    message: z.string(),
    uiAction: z.object({
      id: z.string(),
      karyotypeId: z.string().optional(),
      ideogramId: z.string().optional(),
      step: z.string().optional(),
    }).optional(),
  }),
  execute: async ({ 
    urlImage,
    blockValue,
    hardProcess,
    properties,
    title,
    kind,
  }) => {
    const responseImage = await fetch(urlImage);

    const contentType = responseImage.headers.get('content-type') || 'image/jpeg';
    const buffer = await responseImage.arrayBuffer();
    const base64Image = `data:image/${contentType};base64,${Buffer.from(buffer).toString('base64')}`;

    const response = await segmentation(
      base64Image,
      blockValue,
      hardProcess,
      properties,
      apiToken,
    );

    const karioData = response.data;
    
    console.log("-> Response.data", response.data);
    console.log("-> karioData.data.properties.id", karioData.data.properties.id);

    const imageObject = karioData.data.chromosomes.objects.find(
      (object: any) => object.type === 'image',
    );

    // INFO: Uncomment this when the suggestion is ready
    // if ( karioData?.data?.chromosomes?.objects && karioData.data.chromosomes.objects.length > 0) {
    //   karioData.data.chromosomes.objects[0].src = urlImage;
    // }

    // const imageStream = { src: imageObject.src };
    // const workareaWidth = imageObject?.width || 0;
    // const workareaHeight = imageObject?.height || 0;
    // const chromosomeObjects = karioData.data.chromosomes.objects.filter(
    //   (object: any) => object.type === 'polygon',
    // );

    const documentId = generateUUID();
    dataStream.write({
      type: 'data-kind',
      data: 'image',
      transient: true,
    });
    dataStream.write({
      type: 'data-id',
      data: documentId,
      transient: true,
    });
    dataStream.write({
      type: 'data-title',
      data: `${karioData.data.properties.id} - ${title}`,
      transient: true,
    });
    dataStream.write({
      type: 'data-clear',
      data: null,
      transient: true,
    });

    const documentHandler = documentHandlersByArtifactKind.find(
      (documentHandlerByArtifactKind) =>
        documentHandlerByArtifactKind.kind === 'image',
    );
    if (!documentHandler) {
      throw new Error(`No document handler found for kind: image`);
    }

    const canvasBase64 = await renderChromosomesToCanvas(
      karioData.data.chromosomes.objects,
      imageObject.width,
      imageObject.height,
    );

    console.log("-> canvasBase64", canvasBase64);
    await documentHandler.onLoadDocument({
      id: documentId,
      base64: canvasBase64.split(',')[1], // Buffer.from(buffer).toString('base64')
      url: urlImage,
      dataStream,
      session,
    });

    const document = await getDocumentById({ id: documentId });
    console.log("-> document", document);

    dataStream.write({ type: 'data-finish', data: null, transient: true });

    console.log("-> end", documentId);

    return {
      id: documentId,
      title: document.title,
      kind: 'image',
      message: 'A document have been added to the image',
      uiAction: { id: 'karyotype.segmentation', karyotypeId: karioData?.data?.properties?.id, step: 'segmentation' },
    };
  },
});

export const updateChatSegmentation = ({ session, dataStream }: UpdateChatSegmentationProps) =>
  tool({
    description: 'Update user segmentation.',
    inputSchema: z.object({
      id: z.string().describe('The ID of the document to update')
    }),
    execute: async ({ id }) => {
      const document = await getDocumentById({ id });

      if (!document) {
        return {
          error: 'Document not found',
        };
      }

      const documentHandler = documentHandlersByArtifactKind.find(
        (documentHandlerByArtifactKind) =>
          documentHandlerByArtifactKind.kind === document.kind,
      );

      if (!documentHandler) {
        throw new Error(`No document handler found for kind: ${document.kind}`);
      }

      await documentHandler.onLoadDocument({
        id: document.id,
        base64: document.content ? document.content : '',
        url: '',
        dataStream,
        session,
      });

      dataStream.write({ type: 'data-finish', data: null, transient: true });

      return {
        id,
        title: document.title,
        kind: document.kind,
        content: 'The document has been updated successfully.',
      };
    },
  });

export const requestCentromere = ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Request centromere after image segmented.',
  inputSchema: z.object({
    objects: z.object({}),
    id: z.string(),
    blockValue: z.number(),
  }),
  execute: async ({ 
    objects,
    id,
    blockValue,
  }) => {
    const response = await centromere(
      objects,
      id,
      blockValue,
      apiToken,
    );

    const karioData = response.data;
    return attachUi(karioData, { id: 'karyotype.centromere', karyotypeId: id, step: 'centromere' });
  },
});

export const requestPreClassification= ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Request pre classification after process centromere.',
  inputSchema: z.object({
    objects: z.object({}),
    properties: z.object({}),
  }),
  execute: async ({ 
    objects,
    properties,
  }) => {
    const response = await preClassification(
      objects,
      properties,
      apiToken,
    );

    const karioData = response.data;
    const karyotypeId = karioData?.data?.properties?.id || karioData?.data?.id || (properties as { id?: string })?.id;
    return attachUi(karioData, { id: 'karyotype.classification', karyotypeId, step: 'classification' });
  },
});

export const requestClassification= ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Request classification after all process centromered.',
  inputSchema: z.object({
    properties: z.object({}),
    objects: z.object({}),
  }),
  execute: async ({ 
    properties,
    objects,
  }) => {
    const response = await classification(
      properties,
      objects,
      apiToken,
    );

    const karioData = await response.data;
    const karyotypeId = karioData?.data?.properties?.id || karioData?.data?.id || (properties as { id?: string })?.id;
    return attachUi(karioData, { id: 'karyotype.classification', karyotypeId, step: 'classification' });
  },
});

export const getIdiogramsBySearch = ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Get the idiograms created list by search parameters.',
  inputSchema: z.object({
    selectedPageSize: z.number(),
    selectedOrderOption: z.string(),
    currentPage: z.number(),
    search: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    selectedOptionsCity: z.string(),
    selectedOptionsStatus: z.string(),
  }),
  execute: async ({ 
    selectedPageSize, 
    selectedOrderOption,
    currentPage,
    search,
    startDate,
    endDate,
    selectedOptionsCity,
    selectedOptionsStatus,
  }) => {
    const response = await getBySearchIdiogram(
      selectedPageSize,
      selectedOrderOption,
      currentPage,
      search,
      startDate,
      endDate,
      selectedOptionsCity,
      selectedOptionsStatus,
      apiToken,
    );

    const karioData = await response.data;
    return attachUi(karioData, { id: 'ideogram.list' });
  },
});

export const getIdiogramById = ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Get the idiogram by id.',
  inputSchema: z.object({
    id: z.string(),
  }),
  execute: async ({ 
    id, 
  }) => {
    const response = await getByIdIdiogram(
      id, 
      apiToken,
    );

    const karioData = await response.data;
    return attachUi(karioData, { id: 'ideogram.editor', ideogramId: id });
  },
});

export const removeIdiogramById = ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Remove idiogram by id.',
  inputSchema: z.object({
    id: z.string(),
  }),
  execute: async ({ 
    id,
  }) => {
    const response = await deleteIdiogram(
      id, 
      apiToken,
    );

    const karioData = await response.data;
    return attachUi(karioData, { id: 'ideogram.list' });
  },
});

export const createOrUpdateIdiogram = ({ apiToken }: requestHopliasApiProps) => tool({
  description: 'Create or update idiogram',
  inputSchema: z.object({
    id: z.string(),
    text_converted: z.string(),
  }),
  execute: async ({ 
    id,
    text_converted,
  }) => {
    const response = await idiogram(
      id,
      text_converted,
      apiToken,
    );

    const karioData = await response.data;
    return attachUi(karioData, { id: 'ideogram.editor', ideogramId: id });
  },
});
