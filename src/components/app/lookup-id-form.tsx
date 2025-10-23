"use client";

import { useFormState } from "react-dom";
import { useEffect, useRef } from "react";
import { lookupId, type LookupState } from "@/lib/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/common/submit-button";
import { useToast } from "@/hooks/use-toast";
import { Search, ClipboardCheck, AlertCircle } from "lucide-react";
import { CopyButton } from "@/components/common/copy-button";

const initialState: LookupState = {};

export function LookupIdForm() {
  const [state, formAction] = useFormState(lookupId, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({ variant: "destructive", title: "Error", description: state.error });
    } else if (state.message && !state.data) {
        toast({ title: "Not Found", description: state.message });
    } else if (state.message && state.data) {
        toast({ title: "Success", description: state.message });
    }
  }, [state, toast]);
  
  return (
    <div className="flex flex-col items-center gap-8">
      <Card className="w-full max-w-lg shadow-lg">
        <form action={formAction} ref={formRef}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Search className="h-6 w-6 text-primary" />
              <CardTitle>Look Up ID</CardTitle>
            </div>
            <CardDescription>Enter a float to find its stored ID.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="float-lookup">Float Number</Label>
              <Input
                id="float-lookup"
                name="float"
                type="number"
                step="any"
                placeholder="e.g., 3.14159"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton className="w-full">Look Up</SubmitButton>
          </CardFooter>
        </form>
      </Card>

      {state.message && (
        <Card className={`w-full max-w-lg animate-fade-in-up ${state.data ? '' : 'border-amber-500'}`}>
          <CardHeader>
            <div className="flex items-center gap-3">
              {state.data ? <ClipboardCheck className="h-6 w-6 text-green-500" /> : <AlertCircle className="h-6 w-6 text-amber-500" />}
              <CardTitle>Result</CardTitle>
            </div>
            <CardDescription>{state.message}</CardDescription>
          </CardHeader>
          {state.data && (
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
                <Label htmlFor="lookup-id">Stored ID</Label>
                <div className="flex items-center gap-2">
                  <code id="lookup-id" className="font-code flex-grow rounded-md border bg-muted px-3 py-2 text-lg text-foreground">
                    {state.data.id}
                  </code>
                  <CopyButton textToCopy={state.data.id} />
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      )}
    </div>
  );
}
