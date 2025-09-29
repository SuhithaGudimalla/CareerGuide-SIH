import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export type PathwayDetails = {
  title: string;
  description?: string;
  salaryRange?: string;
  growthOutlook?: string;
  commonExams?: string[];
  topSkills?: string[];
  furtherStudy?: string[];
};

const InfoRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="mb-3">
    <div className="text-xs font-medium text-muted-foreground mb-1">{label}</div>
    <div>{children}</div>
  </div>
);

export default function PathwayCard({ open, details, onClose }: { open: boolean; details: PathwayDetails | null; onClose: () => void; }) {
  if (!details) return null;
  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{details.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {details.description && (
            <p className="text-sm text-muted-foreground">{details.description}</p>
          )}
          {details.salaryRange && (
            <InfoRow label="Typical Salary">
              <Badge variant="outline">{details.salaryRange}</Badge>
            </InfoRow>
          )}
          {details.growthOutlook && (
            <InfoRow label="Growth Outlook">
              <Badge variant="outline">{details.growthOutlook}</Badge>
            </InfoRow>
          )}
          {details.commonExams && details.commonExams.length > 0 && (
            <InfoRow label="Common Exams">
              <div className="flex flex-wrap gap-2">
                {details.commonExams.map((e) => (
                  <Badge key={e} variant="secondary">{e}</Badge>
                ))}
              </div>
            </InfoRow>
          )}
          {details.topSkills && details.topSkills.length > 0 && (
            <InfoRow label="Top Skills">
              <div className="flex flex-wrap gap-2">
                {details.topSkills.map((s) => (
                  <Badge key={s} variant="secondary">{s}</Badge>
                ))}
              </div>
            </InfoRow>
          )}
          {details.furtherStudy && details.furtherStudy.length > 0 && (
            <InfoRow label="Further Study Options">
              <div className="flex flex-wrap gap-2">
                {details.furtherStudy.map((s) => (
                  <Badge key={s} variant="secondary">{s}</Badge>
                ))}
              </div>
            </InfoRow>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}


