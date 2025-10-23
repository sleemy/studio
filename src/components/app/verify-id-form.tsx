"use client";

import { useFormState } from "react-dom";
import { useEffect, useRef } from "react";
import { verifyId, type VerifyState } from "@/lib/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/common/submit-button";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheckIcon, ShieldAlert, CheckCircle, XCircle } from "lucide-react";

const initialState: VerifyState = {};

export function VerifyIdForm() {
  const [state, formAction] = useFormState(verifyId, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.error) {
      toast({ title: "Verification Result", description: state.message });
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
              <ShieldCheckIcon className="h-6 w-6 text-primary" />
              <CardTitle>Verify ID</CardTitle>
            </div>
            <CardDescription>Check if an ID is valid for a given float.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="float-verify">Float Number</Label>
              <Input
                id="float-verify"
                name="float"
                type="number"
                step="any"
                placeholder="e.g., 3.14159"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="id-verify">ID to Verify</Label>
              <Input
                id="id-verify"
                name="id"
                type="text"
                placeholder="e.g., 0x400921f9f01b866e"
                required
                className="font-code"
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton className="w-full">Verify</SubmitButton>
          </CardFooter>
        </form>
      </Card>

      {state.data && (
        <Card className={`w-full max-w-lg animate-fade-in-up ${state.data.verified ? 'border-green-500' : 'border-destructive'}`}>
          <CardHeader>
            <div className="flex items-center gap-3">
              {state.data.verified ? <ShieldCheckIcon className="h-6 w-6 text-green-500" /> : <ShieldAlert className="h-6 w-6 text-destructive" />}
              <CardTitle>Verification Result</CardTitle>
            </div>
            <CardDescription>{state.message}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className={`flex items-start gap-3 rounded-lg p-4 ${state.data.verified ? 'bg-green-100/50 dark:bg-green-900/20' : 'bg-red-100/50 dark:bg-red-900/20'}`}>
              {state.data.verified ? <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-500" /> : <XCircle className="h-5 w-5 flex-shrink-0 text-destructive" />}
              <p className="font-semibold">{state.data.verified ? "VALID" : "INVALID"}</p>
            </div>

            <div className="space-y-1">
              <p className="text-muted-foreground">Float Value</p>
              <p className="font-mono">{state.data.float}</p>
            </div>
             <div className="space-y-1">
              <p className="text-muted-foreground">Provided ID</p>
              <p className="font-code break-all">{state.data.providedId}</p>
            </div>
             <div className="space-y-1">
              <p className="text-muted-foreground">Expected ID</p>
              <p className="font-code break-all">{state.data.expectedId}</p>
            </div>

          </CardContent>
        </Card>
      )}
    </div>
  );
}
