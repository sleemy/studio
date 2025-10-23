import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/app/header";
import { GenerateIdForm } from "@/components/app/generate-id-form";
import { LookupIdForm } from "@/components/app/lookup-id-form";
import { VerifyIdForm } from "@/components/app/verify-id-form";

export default function Home() {
  return (
    <div className="container mx-auto min-h-screen px-4">
      <Header />
      <main className="pb-24">
        <Tabs defaultValue="generate" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto shadow-md">
            <TabsTrigger value="generate">Generate ID</TabsTrigger>
            <TabsTrigger value="lookup">Look Up ID</TabsTrigger>
            <TabsTrigger value="verify">Verify ID</TabsTrigger>
          </TabsList>
          <div className="mt-8">
            <TabsContent value="generate">
              <GenerateIdForm />
            </TabsContent>
            <TabsContent value="lookup">
              <LookupIdForm />
            </TabsContent>
            <TabsContent value="verify">
              <VerifyIdForm />
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}
