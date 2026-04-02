import { SearchX } from "lucide-react";

const NoResults = ({ query }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <SearchX className="w-16 h-16 text-muted-foreground mb-4" />
    <h2 className="text-xl font-semibold text-foreground mb-2">Natija topilmadi</h2>
    <p className="text-muted-foreground max-w-md">
      "<span className="text-primary font-medium">{query}</span>" bo'yicha hech qanday kino topilmadi. Boshqa so'z bilan qidirib ko'ring.
    </p>
  </div>
);

export default NoResults;
