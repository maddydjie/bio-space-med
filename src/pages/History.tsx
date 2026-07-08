import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Loader2, FlaskConical } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { TISSUE_PRESETS, type TissueType } from "@/lib/bioprinting";

interface CalculationRow {
  id: string;
  tissue_type: string;
  cell_viability: number | null;
  flow_regime: string | null;
  created_at: string | null;
}

export default function History() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["calculations"],
    queryFn: async (): Promise<CalculationRow[]> => {
      const { data, error } = await supabase
        .from("calculations")
        .select("id, tissue_type, cell_viability, flow_regime, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("calculations").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["calculations"] });
      toast({ title: "Deleted", description: "Calculation removed." });
    },
    onError: () => {
      toast({ title: "Delete failed", description: "Please try again.", variant: "destructive" });
    },
  });

  const tissueLabel = (t: string) => TISSUE_PRESETS[t as TissueType]?.label ?? t;

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-semibold mb-8 tracking-tight">
          <span className="text-gradient">Calculation</span> History
        </h1>

        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {isError && (
          <p className="text-destructive">Failed to load your history. Please try again.</p>
        )}

        {!isLoading && !isError && (data?.length ?? 0) === 0 && (
          <Card className="p-12 border-muted text-center">
            <FlaskConical className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              No saved calculations yet. Run the Calculator while signed in to build your history.
            </p>
          </Card>
        )}

        <div className="space-y-3">
          {data?.map((row) => (
            <Card key={row.id} className="p-4 flex items-center justify-between border-muted">
              <div>
                <div className="font-semibold">{tissueLabel(row.tissue_type)}</div>
                <div className="text-sm text-muted-foreground">
                  {row.flow_regime ?? "—"} ·{" "}
                  {row.cell_viability != null ? `${row.cell_viability.toFixed(1)}% viability` : "—"}
                  {row.created_at ? ` · ${new Date(row.created_at).toLocaleDateString()}` : ""}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteMutation.mutate(row.id)}
                disabled={deleteMutation.isPending}
                aria-label="Delete calculation"
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
