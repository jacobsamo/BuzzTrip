"use client";
import { useMapStore } from "@/components/providers/map-state-provider";
import { Marker, useMap } from "react-map-gl/mapbox";
import MarkerPin from "../google-maps/marker_pin";
import {
  draggable,
  dropTargetForElements,
  monitorForElements,
} from "@atlaskit/pragmatic-drag-and-drop";
import {
  DropIndicator,
  reorder,
} from "@atlaskit/pragmatic-drag-and-drop/util/reorder";
import { apiClient } from "@/server/api.client";

const DisplayMapData = () => {
  const { current: map } = useMap();
  const {
    activeLocation,
    markers,
    setActiveLocation,
    searchValue,
    setSearchValue,
    map: currentMap,
    setMarkers,
  } = useMapStore((store) => store);

  const onDragStart = ({ source }) => {
    // Optional: Add visual feedback when drag starts
  };

  const onDragEnd = async ({ location, source }) => {
    if (!markers || !currentMap || !location) return;

    const items = Array.from(markers);
    const updatedItems = reorder({
      list: items,
      startIndex: source.index,
      endIndex: location.index,
    });

    // Update orders
    const updatedOrders = updatedItems.map((item, index) => ({
      marker_id: item.marker_id,
      order: index,
    }));

    // Update backend
    await apiClient.map[":mapId"].markers.reorder.$put({
      param: { mapId: currentMap.map_id },
      json: { markerOrders: updatedOrders },
    });

    // Update local state
    setMarkers(updatedItems.map((item, index) => ({ ...item, order: index })));
  };

  return (
    <div
      {...dropTargetForElements({
        onDragStart,
        onDrop: onDragEnd,
      })}
    >
      {markers &&
        markers
          .sort((a, b) => a.order - b.order)
          .map((marker, index) => (
            <div
              key={marker.marker_id}
              {...draggable({
                id: marker.marker_id,
                data: { index },
              })}
            >
              <Marker
                latitude={marker.lat}
                longitude={marker.lng}
                onClick={() => {
                  map!.flyTo({ center: [marker.lat, marker.lng] });
                  setActiveLocation(marker);
                }}
              >
                <MarkerPin marker={marker} size={16} />
              </Marker>
              <DropIndicator />
            </div>
          ))}
    </div>
  );
};

export default DisplayMapData;
