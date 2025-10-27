import { z } from "zod";

export const credentialSubmissionSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type CredentialSubmission = z.infer<typeof credentialSubmissionSchema>;
