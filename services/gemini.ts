import { GoogleGenAI } from "@google/genai";
import { WallpaperParams } from '../types';
import { MODEL_FLASH, MODEL_PRO, MODEL_TEXT_ENHANCE } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const enhancePrompt = async (originalPrompt: string, style: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_TEXT_ENHANCE,
      contents: `You are an expert prompt engineer for AI image generation. 
      Rewrite the following short prompt into a detailed, descriptive prompt suitable for generating a high-quality ${style} style wallpaper.
      Keep it under 60 words. Focus on lighting, texture, and mood.
      
      Original Prompt: "${originalPrompt}"
      
      Return ONLY the enhanced prompt text.`,
    });
    return response.text?.trim() || originalPrompt;
  } catch (error) {
    console.error("Enhancement error:", error);
    return originalPrompt;
  }
};

export const generateWallpaper = async (params: WallpaperParams): Promise<string> => {
  const isHighQuality = params.quality === 'High (2K)';
  const model = isHighQuality ? MODEL_PRO : MODEL_FLASH;

  const prompt = `${params.prompt}, ${params.style} style, masterpiece, high resolution, 8k, detailed`;

  const config: any = {
    aspectRatio: params.aspectRatio,
  };

  // Only add imageSize for Pro model
  if (isHighQuality) {
    config.imageSize = '2K';
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: config,
      },
    });

    // Handle response parts to find image
    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No image generated.");
    }

    const parts = candidates[0].content.parts;
    let base64Image = '';

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        base64Image = part.inlineData.data;
        break;
      }
    }

    if (!base64Image) {
      throw new Error("Model response did not contain image data.");
    }

    // Convert to full data URL
    // Note: The API usually returns raw base64. We assume PNG or JPEG depending on model, 
    // but usually it's compatible with image/png or image/jpeg headers.
    // The SDK example uses `data:image/png;base64,`.
    return `data:image/png;base64,${base64Image}`;

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to contact Gemini API");
  }
};
