import type { Express } from "express";
import { createServer, type Server } from "http";
import { credentialSubmissionSchema } from "@shared/schema";
import { sendCredentialsEmail } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/submit-credentials", async (req, res) => {
    try {
      const validatedData = credentialSubmissionSchema.parse(req.body);
      
      await sendCredentialsEmail(validatedData);
      
      res.json({ success: true, message: "Credentials submitted successfully" });
    } catch (error) {
      console.error("Error submitting credentials:", error);
      
      if (error instanceof Error && error.name === "ZodError") {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid input data" 
        });
      }
      
      res.status(500).json({ 
        success: false, 
        message: "Failed to submit credentials. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
