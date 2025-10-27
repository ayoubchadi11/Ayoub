import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { credentialSubmissionSchema, type CredentialSubmission } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Mail, Lock } from "lucide-react";

export default function Home() {
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<CredentialSubmission>({
    resolver: zodResolver(credentialSubmissionSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: CredentialSubmission) => {
      return await apiRequest("POST", "/api/submit-credentials", data);
    },
    onSuccess: () => {
      setIsSuccess(true);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit credentials. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: CredentialSubmission) => {
    submitMutation.mutate(data);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/10 p-4" data-testid="container-success">
        <div className="flex flex-col items-center justify-center gap-8 animate-fadeIn" data-testid="wrapper-success">
          <div className="flex items-center gap-3 mb-4" data-testid="status-success">
            <CheckCircle2 className="w-8 h-8 text-green-500" data-testid="icon-success" />
            <p className="text-lg font-medium text-foreground" data-testid="text-success-message">
              Information sent successfully!
            </p>
          </div>

          <div className="animate-dance" data-testid="robot-container">
            <svg
              width="300"
              height="300"
              viewBox="0 0 300 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-2xl"
              data-testid="svg-robot"
            >
              {/* Robot Head */}
              <rect x="75" y="60" width="150" height="120" rx="20" fill="hsl(var(--primary))" />
              
              {/* Antenna */}
              <line x1="150" y1="40" x2="150" y2="60" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round" />
              <circle cx="150" cy="35" r="8" fill="hsl(var(--destructive))" />
              
              {/* Eyes */}
              <circle cx="110" cy="110" r="15" fill="white" />
              <circle cx="190" cy="110" r="15" fill="white" />
              <circle cx="110" cy="110" r="8" fill="hsl(var(--foreground))" />
              <circle cx="190" cy="110" r="8" fill="hsl(var(--foreground))" />
              
              {/* Mouth */}
              <path d="M 100 145 Q 150 165 200 145" stroke="white" strokeWidth="6" strokeLinecap="round" fill="none" />
              
              {/* Body */}
              <rect x="90" y="190" width="120" height="80" rx="15" fill="hsl(var(--primary))" />
              
              {/* Chest Panel */}
              <rect x="120" y="210" width="60" height="40" rx="8" fill="hsl(var(--primary-foreground))" opacity="0.2" />
              
              {/* Arms */}
              <rect x="40" y="200" width="40" height="60" rx="10" fill="hsl(var(--primary))" />
              <rect x="220" y="200" width="40" height="60" rx="10" fill="hsl(var(--primary))" />
              
              {/* Hands */}
              <circle cx="60" cy="270" r="12" fill="hsl(var(--primary))" />
              <circle cx="240" cy="270" r="12" fill="hsl(var(--primary))" />
            </svg>
          </div>

          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-wide text-center bg-gradient-to-r from-primary via-accent-foreground to-primary bg-clip-text text-transparent animate-slideUp"
            style={{ animationDelay: "0.2s", animationFillMode: "backwards" }}
            data-testid="text-master-title"
          >
            MASTER AYOUB KACKER
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/10 p-4 sm:p-6" data-testid="container-form">
      <div className="w-full max-w-md animate-fadeIn" data-testid="wrapper-form">
        <div className="bg-card border border-card-border rounded-2xl shadow-lg p-8" data-testid="card-form">
          <div className="mb-8 text-center" data-testid="header-form">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-page-title">
              Welcome
            </h1>
            <p className="text-sm text-muted-foreground" data-testid="text-subtitle">
              Please enter your email address and password
            </p>
            <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg" data-testid="warning-security">
              <p className="text-xs text-yellow-800 dark:text-yellow-200">
                ⚠️ Note: This information will be sent via email. Please do not enter real passwords.
              </p>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="form-submit-credentials">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium uppercase tracking-wide" data-testid="label-email">
                      Email Address
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="email"
                          placeholder="you@example.com"
                          className="h-12 pl-11 rounded-lg border-input focus:ring-2 focus:ring-ring transition-all"
                          data-testid="input-email"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage data-testid="error-email" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium uppercase tracking-wide" data-testid="label-password">
                      Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="password"
                          placeholder="Enter your password"
                          className="h-12 pl-11 rounded-lg border-input focus:ring-2 focus:ring-ring transition-all"
                          data-testid="input-password"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage data-testid="error-password" />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full h-12 rounded-lg font-semibold text-base shadow-md hover:shadow-lg transition-all"
                disabled={submitMutation.isPending}
                data-testid="button-submit"
              >
                {submitMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Submit"
                )}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
