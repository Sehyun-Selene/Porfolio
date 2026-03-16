import { z } from "zod";

export const ProfileSchema = z.object({
  name: z.string(),
  englishName: z.string(),
  nickname: z.string(),
  affiliation: z.string(),
  tagline: z.string(),
  imageUrl: z.string(),
});

export const SkillSchema = z.object({
  category: z.enum(["language", "tool"]),
  name: z.string(),
  level: z.enum(["native", "fluent", "intermediate", "beginner"]).optional(),
});

export const JourneyItemSchema = z.object({
  title: z.string(),
  period: z.string(),
  description: z.string(),
  type: z.enum(["education", "activity", "exchange", "volunteer"]),
});

export const ResumeSchema = z.object({
  summary: z.string(),
  pdfUrl: z.string(),
});

export type Profile = z.infer<typeof ProfileSchema>;
export type Skill = z.infer<typeof SkillSchema>;
export type JourneyItem = z.infer<typeof JourneyItemSchema>;
export type Resume = z.infer<typeof ResumeSchema>;
