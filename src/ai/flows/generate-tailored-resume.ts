'use server';

/**
 * @fileOverview A resume generation AI agent that tailors a resume to a specific job description.
 *
 * - generateTailoredResume - A function that handles the resume generation process.
 * - GenerateTailoredResumeInput - The input type for the generateTailoredResume function.
 * - GenerateTailoredResumeOutput - The return type for the generateTailoredResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTailoredResumeInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description to tailor the resume to.'),
  name: z.string().describe('The name of the person.'),
  skills: z.string().describe('The skills of the person.'),
  projects: z.string().describe('The projects of the person.'),
  contactInformation: z.string().describe('The contact information of the person.'),
  socialMediaLinks: z.string().describe('The social media links of the person.'),
});
export type GenerateTailoredResumeInput = z.infer<typeof GenerateTailoredResumeInputSchema>;

const GenerateTailoredResumeOutputSchema = z.object({
  resume: z.string().describe('The tailored resume in markdown format.'),
});
export type GenerateTailoredResumeOutput = z.infer<typeof GenerateTailoredResumeOutputSchema>;

export async function generateTailoredResume(input: GenerateTailoredResumeInput): Promise<GenerateTailoredResumeOutput> {
  return generateTailoredResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTailoredResumePrompt',
  input: {schema: GenerateTailoredResumeInputSchema},
  output: {schema: GenerateTailoredResumeOutputSchema},
  prompt: `You are an expert resume writer. You will create a resume tailored to a specific job description.

Job Description: {{{jobDescription}}}

Name: {{{name}}}
Skills: {{{skills}}}
Projects: {{{projects}}}
Contact Information: {{{contactInformation}}}
Social Media Links: {{{socialMediaLinks}}}

Create a resume in markdown format that is tailored to the job description.`, // Ensure markdown format
});

const generateTailoredResumeFlow = ai.defineFlow(
  {
    name: 'generateTailoredResumeFlow',
    inputSchema: GenerateTailoredResumeInputSchema,
    outputSchema: GenerateTailoredResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
