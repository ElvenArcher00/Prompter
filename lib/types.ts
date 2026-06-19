export const MAX_REFERENCE_IMAGE_BYTES = 5 * 1024 * 1024;

export type BuildPromptRequest = {
  idea: string;
  imageDataUrl?: string;
};

export type BuildPromptResponse = {
  output: string;
};

export type BuildPromptError = {
  error: string;
};
