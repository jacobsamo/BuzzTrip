import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { Collection, CombinedMarker } from "@buzztrip/db/types";
import { ChevronDown, ChevronRight } from "lucide-react";
import DisplayMarkers from "@/components/shared/display-markers";

interface DisplayCollectionProps {
  collection: Collection;
  markers: CombinedMarker[] | null;
}

const DisplayCollection = ({ collection, markers }: DisplayCollectionProps) => {
  return (
    <Collapsible
      key={collection.collection_id}
      defaultOpen={true}
      className="group/collapsible"
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton>
            {collection.title}{" "}
            <ChevronRight className="ml-auto group-data-[state=open]/collapsible:hidden" />
            <ChevronDown className="ml-auto group-data-[state=closed]/collapsible:hidden" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <DisplayMarkers
            markers={markers}
            collectionId={collection.collection_id}
          />
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
};

export default DisplayCollection;
