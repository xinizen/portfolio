"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { generateResumeAction } from "@/app/actions";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  message: null,
  resume: null,
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        "Generating..."
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Tailored Resume
        </>
      )}
    </Button>
  );
}

export function ResumeForm() {
  const [state, formAction] = useFormState(generateResumeAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.resume) {
       toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);
  
  const handleCopyToClipboard = () => {
    if (state.resume) {
      navigator.clipboard.writeText(state.resume).then(() => {
        toast({
          title: "Copied to clipboard!",
          description: "You can now paste the resume content.",
        });
      }).catch(err => {
         toast({
          variant: "destructive",
          title: "Failed to copy",
          description: "Could not copy text to clipboard.",
        });
      });
    }
  };


  return (
    <div>
      <form ref={formRef} action={formAction}>
        <div className="grid w-full gap-2.5">
          <Label htmlFor="jobDescription" className="font-semibold text-base">Job Description</Label>
          <Textarea
            id="jobDescription"
            name="jobDescription"
            placeholder="Paste the full job description here..."
            className="min-h-[150px] text-base"
            required
          />
           {state.errors?.jobDescription && (
            <p className="text-sm font-medium text-destructive">{state.errors.jobDescription[0]}</p>
           )}
        </div>
        <div className="mt-4">
          <SubmitButton />
        </div>
      </form>

      {state.resume && (
        <div className="mt-12">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Your Tailored Resume</CardTitle>
              <Button variant="ghost" size="icon" onClick={handleCopyToClipboard}>
                <Copy className="h-5 w-5" />
                <span className="sr-only">Copy to clipboard</span>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none p-4 bg-muted rounded-md overflow-x-auto">
                 <pre className="whitespace-pre-wrap break-words font-sans text-sm">{state.resume}</pre>
              </div>
               <p className="text-xs text-muted-foreground mt-2">
                Tip: You can paste this markdown content into an online converter to create a PDF.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
