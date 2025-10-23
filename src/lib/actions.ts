"use server";

import { z } from "zod";
import { db, type FloatMap } from "@/lib/db";
import { GenerateIdSchema, LookupIdSchema, VerifyIdSchema } from "@/lib/schema";
import { revalidatePath } from "next/cache";

// --- Helper function to generate a deterministic ID from a float ---
function generateIdForFloat(float: number): string {
  // Use a 64-bit buffer for double precision float
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  
  // Write the float value to the buffer
  view.setFloat64(0, float, false); // Big-endian

  // Read the bytes and convert to a hex string
  const hexString = Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return `0x${hexString}`;
}

// --- Action States ---
export interface GenerateState {
  message?: string;
  data?: FloatMap;
  error?: string;
}
export interface LookupState {
  message?: string;
  data?: FloatMap;
  error?: string;
}
export interface VerifyState {
    message?: string;
    data?: {
        verified: boolean;
        providedId: string;
        expectedId: string;
        float: number;
    };
    error?: string;
}

// --- Server Actions ---

export async function generateAndStoreId(
  prevState: GenerateState,
  formData: FormData
): Promise<GenerateState> {
  const validatedFields = GenerateIdSchema.safeParse({
    float: formData.get("float"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.float?.join(", "),
    };
  }

  const { float } = validatedFields.data;

  try {
    const existing = db.find(float);
    if (existing) {
      return {
        message: "ID for this float already exists.",
        data: existing,
      };
    }

    const newId = generateIdForFloat(float);
    const newFloatMap: FloatMap = {
      id: newId,
      floatValue: float,
      createdAt: new Date(),
    };

    const saved = db.save(newFloatMap);
    
    revalidatePath("/");

    return {
      message: "Successfully generated and stored new ID.",
      data: saved,
    };
  } catch (e) {
    return {
      error: "An unexpected error occurred.",
    };
  }
}

export async function lookupId(
  prevState: LookupState,
  formData: FormData
): Promise<LookupState> {
  const validatedFields = LookupIdSchema.safeParse({
    float: formData.get("float"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.float?.join(", "),
    };
  }

  const { float } = validatedFields.data;

  try {
    const result = db.find(float);

    if (result) {
      return {
        message: "ID found.",
        data: result,
      };
    } else {
      return {
        message: "No ID found for this float.",
      };
    }
  } catch (e) {
    return {
      error: "An unexpected error occurred.",
    };
  }
}

export async function verifyId(
  prevState: VerifyState,
  formData: FormData
): Promise<VerifyState> {
  const validatedFields = VerifyIdSchema.safeParse({
    float: formData.get("float"),
    id: formData.get("id"),
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    const errorMessage = Object.values(fieldErrors).flat().join(', ');
    return {
      error: errorMessage
    };
  }
  
  const { float, id } = validatedFields.data;
  
  try {
    const expectedId = generateIdForFloat(float);
    const verified = expectedId.toLowerCase() === id.toLowerCase();

    return {
      message: verified ? "Verification successful: ID is correct." : "Verification failed: ID is incorrect.",
      data: {
        verified,
        providedId: id,
        expectedId,
        float,
      }
    };
  } catch (e) {
    return {
        error: "An unexpected error occurred during verification."
    }
  }
}
