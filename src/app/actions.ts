"use server";

import { generateTailoredResume } from "@/ai/flows/generate-tailored-resume";
import { z } from "zod";

const userProfile = {
  name: "Xinizen",
  skills: "TypeScript, React, Next.js, Node.js, Tailwind CSS, Prisma, PostgreSQL, Git, Docker, WebSockets, GraphQL, Stripe integration.",
  projects: `
- Project Alpha: A modern e-commerce platform with a focus on user experience, performance, and scalability. Built with Next.js, TypeScript, and Stripe for payments.
- Project Beta: A collaborative task management tool designed for small teams to organize, assign, and track their work seamlessly. Features real-time updates using WebSockets.
- Project Gamma: A personal blog and portfolio site built with a headless CMS (like Contentful or Sanity) for easy content management and a fast, static front-end (Gatsby) for optimal performance.
`,
  contactInformation: "Email: hello@xinizen.dev",
  socialMediaLinks: "GitHub: github.com/xinizen, LinkedIn: linkedin.com/in/xinizen",
};

const schema = z.object({
  jobDescription: z.string().min(50, { message: "Job description must be at least 50 characters." }),
});

type State = {
  message?: string | null;
  resume?: string | null;
  errors?: {
    jobDescription?: string[];
  }
};

export async function generateResumeAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = schema.safeParse({
    jobDescription: formData.get("jobDescription"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the job description.',
    };
  }

  try {
    const result = await generateTailoredResume({
      jobDescription: validatedFields.data.jobDescription,
      ...userProfile,
    });

    if (result.resume) {
      return { resume: result.resume, message: "Successfully generated resume!" };
    } else {
      return { message: "Failed to generate resume. The AI returned an empty result." };
    }
  } catch (error) {
    console.error("Error generating resume:", error);
    return { message: "An unexpected error occurred while generating the resume." };
  }
}
