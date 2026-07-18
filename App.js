import React, { useRef } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, {
  Marker,
  PROVIDER_GOOGLE,
} from "react-native-maps";

// University of Oklahoma campus
const INITIAL_REGION = {
  latitude: 35.2059,
  longitude: -97.4457,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

// Exactly four Oklahoma locations
const OKLAHOMA_MARKERS = [
  {
    id: 1,
    title: "University of Oklahoma",
    description: "OU campus in Norman, Oklahoma",
    latitude: 35.2059,
    longitude: -97.4457,
  },
  {
    id: 2,
    title: "Oklahoma State Capitol",
    description: "Oklahoma City, Oklahoma",
    latitude: 35.4922,
    longitude: -97.5033,
  },
  {
    id: 3,
    title: "Gathering Place",
    description: "Tulsa, Oklahoma",
    latitude: 36.1266,
    longitude: -95.9862,
  },
  {
    id: 4,
    title: "Wichita Mountains Wildlife Refuge",
    description: "Near Lawton, Oklahoma",
    latitude: 34.7653,
    longitude: -98.6962,
  },
];

export default function App() {
  const mapRef = useRef(null);

  // Returns the map to the University of Oklahoma
  const focusOnOU = () => {
    mapRef.current?.animateToRegion(INITIAL_REGION, 1000);
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={INITIAL_REGION}
        mapType="standard"
        zoomEnabled={true}
        scrollEnabled={true}
        rotateEnabled={true}
        pitchEnabled={true}
        showsCompass={true}
        showsBuildings={true}
      >
        {OKLAHOMA_MARKERS.map((location) => (
          <Marker
            key={location.id}
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            title={location.title}
            description={location.description}
          />
        ))}
      </MapView>

      <TouchableOpacity
        style={styles.focusButton}
        onPress={focusOnOU}
        activeOpacity={0.8}
      >
        <Text style={styles.focusButtonText}>Focus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  map: {
    flex: 1,
  },

  focusButton: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "#ffffff",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 5,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },

  focusButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222222",
  },
});