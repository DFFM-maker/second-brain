import { useState, useEffect } from "react";
import { DocumentCard } from "../components/library/DocumentCard";
import { Input } from "../components/ui/Input";
import { Header } from "../components/layout/Header";
import { Skeleton } from "../components/ui/Skeleton";

export function LibraryPage() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch("/api/documents")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDocuments(data.map(doc => ({
            name: doc.filename,
            type: doc.filename.split('.').pop() || "file",
            size: "N/A",
            updatedAt: "Recent",
            icon: "description"
          })));
        }
      })
      .catch((err) => console.error("Error fetching documents:", err))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <Header breadcrumbs={[{ label: "Workspace" }, { label: "Library", active: true }]} />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-white tracking-tight">Your Knowledge Base</h1>
            <p className="text-zinc-500 text-sm">Manage and organize the documents your Second Brain has access to.</p>
          </div>

          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-zinc-500 !text-[20px]">search</span>
            <Input className="pl-10" placeholder="Search documents..." />
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-32 bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <Skeleton className="w-10 h-10 rounded-lg" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {documents.map((doc, i) => (
                <DocumentCard key={i} {...doc} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
