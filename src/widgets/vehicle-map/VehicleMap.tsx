import React, { useEffect, useRef, useState } from "react"
import { Map, View } from "ol"
import TileLayer from "ol/layer/Tile"
import OSM from "ol/source/OSM"
import Overlay from "ol/Overlay"
import Feature from "ol/Feature"
import Point from "ol/geom/Point"
import VectorLayer from "ol/layer/Vector"
import VectorSource from "ol/source/Vector"
import { Icon, Style } from "ol/style"
import { fromLonLat } from "ol/proj"
import type { Vehicle } from "../../entities/vehicle/types"

interface Props {
  vehicles: Vehicle[]
}

export const VehicleMap = ({ vehicles }: Props) => {
  const mapRef = useRef<HTMLDivElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<Map | null>(null)
  const overlayRef = useRef<Overlay | null>(null)
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)

  useEffect(() => {
    if (!mapRef.current) return

    if (!mapInstance.current) {
      mapInstance.current = new Map({
        target: mapRef.current,
        layers: [
          new TileLayer({
            source: new OSM()
          })
        ],
        view: new View({
          center: fromLonLat([37.621676, 55.753332]),
          zoom: 10
        })
      })

      overlayRef.current = new Overlay({
        element: popupRef.current!,
        autoPan: { animation: { duration: 250 } }
      })
      mapInstance.current.addOverlay(overlayRef.current)
    }

    const features = vehicles.map((v) => {
      const feature = new Feature({
        geometry: new Point(fromLonLat([v.longitude, v.latitude])),
        vehicle: v
      })
      feature.setStyle(
        new Style({
          image: new Icon({
            src: "https://cdn-icons-png.flaticon.com/512/743/743007.png",
            scale: 0.05
          })
        })
      )
      return feature
    })

    const vectorLayer = new VectorLayer({
      source: new VectorSource({ features })
    })

    // Удаляем старый слой
    mapInstance.current.getLayers().forEach((layer) => {
      if (layer instanceof VectorLayer) mapInstance.current?.removeLayer(layer)
    })
    mapInstance.current.addLayer(vectorLayer)

    // Клик по карте
    mapInstance.current.on("singleclick", (evt) => {
      const feature = mapInstance.current!.forEachFeatureAtPixel(evt.pixel, (f) => f)
      if (feature) {
        const vehicle = feature.get("vehicle") as Vehicle
        setSelectedVehicle(vehicle)
        overlayRef.current?.setPosition(evt.coordinate)
      } else {
        setSelectedVehicle(null)
        overlayRef.current?.setPosition(undefined)
      }
    })
  }, [vehicles])

  return (
    <div style={{ position: "relative" }}>
      <div ref={mapRef} style={{ width: "100%", height: "500px" }} />
      <div
        ref={popupRef}
        style={{
          backgroundColor: "white",
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          minWidth: "150px"
        }}
      >
        {selectedVehicle ? (
          <>
            <strong>
              {selectedVehicle.name} {selectedVehicle.model}
            </strong>
            <p>Year: {selectedVehicle.year}</p>
            <p>Price: ${selectedVehicle.price}</p>
          </>
        ) : null}
      </div>
    </div>
  )
} // <- убедись, что это закрывает функцию