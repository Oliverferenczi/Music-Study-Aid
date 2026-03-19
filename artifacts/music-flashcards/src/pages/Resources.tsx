import { Helmet } from "react-helmet-async";
import { AlertCircle } from "lucide-react";

export default function Resources() {
  return (
    <div className="space-y-6">
      <Helmet>
        <title>Free A-Level Music Revision Resources — Edexcel Set Works Notes</title>
        <meta name="description" content="Free Edexcel A-Level Music revision resources. Study materials and links for all 13 set works, DR T SMITH analysis notes and wider listening preparation for Component 3." />
        <link rel="canonical" href="https://alevelmusicrevision.uk/resources" />
      </Helmet>
      <header>
        <h1 className="text-3xl font-display font-bold">Resources</h1>
        <p className="text-sm text-muted-foreground mt-1">Study materials and helpful links for your revision.</p>
      </header>

      <div className="flex items-start gap-4 p-6 rounded-lg border border-amber-200 bg-amber-50">
        <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
        <div>
          <p className="font-semibold text-amber-900">Coming soon</p>
          <p className="text-sm text-amber-800 mt-1">
            We're preparing curated resources, practice links, and study materials. Check back soon!
          </p>
        </div>
      </div>
    </div>
  );
}
