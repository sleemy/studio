"use client";

import { useFormState } from "react-dom";
import { useEffect, useRef } from "react";
import { generateAndStoreId, type GenerateState } from "@/lib/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/common/submit-button";
import { useToast } from "@/hooks/use-toast";
import { Binary, ClipboardCheck } from "lucide-react";
import { CopyButton } from "@/components/common/copy-button";

const initialState: GenerateState = {};

export function GenerateIdForm() {
  const [state, formAction] = useFormState(generateAndStoreId, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.error) {
      toast({ title: "Success", description: state.message });
      formRef.current?.reset();
    }
    if (state.error) {
      toast({ variant: "destructive", title: "Error", description: state.error });
    }
  }, [state, toast]);

  return (
    <div className="flex flex-col items-center gap-8">
      <Card className="w-full max-w-lg shadow-lg">
        <form action={formAction} ref={formRef}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Binary className="h-6 w-6 text-primary" />
              <CardTitle>Generate & Store ID</CardTitle>
            </div>
            <CardDescription>Enter a float to generate a unique 64-bit hex ID.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="float-generate">Float Number</Label>
              <Input
                id="float-generate"
                name="float"
                type="number"
                step="any"
                placeholder="e.g., 3.14159"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton className="w-full">Generate ID</SubmitButton>
          </CardFooter>
        </form>
      </Card>

      {state.data && (
        <Card className="w-full max-w-lg animate-fade-in-up">
          <CardHeader>
             <div className="flex items-center gap-3">
              <ClipboardCheck className="h-6 w-6 text-green-500" />
              <CardTitle>Result</CardTitle>
            </div>
            <CardDescription>{state.message}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border bg-secondary/50 p-4">
              <div>
                <p className="text-sm text-muted-foreground">Float Value</p>
                <p className="font-semibold">{state.data.floatValue}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Created At</p>
                <p className="font-semibold">{new Date(state.data.createdAt).toLocaleString()}</p>
              </div>
            </div>
            <div>
              <Label htmlFor="generated-id">Generated ID</Label>
              <div className="flex items-center gap-2">
                <code id="generated-id" className="font-code flex-grow rounded-md border bg-muted px-3 py-2 text-lg text-foreground">
                  {state.data.id}
                </code>
                <CopyButton textToCopy={state.data.id} />
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
