import { useEffect, useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import axios from "axios";
import { useTheme } from "@mui/material";
import PageHeader from "../../PageHeader";

type TeamMember = {
  id: string;
  firstName: string;
  lastName: string;
  city?: string;
  country?: string;
  salary?: number;
};

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function GeoChart() {
  const theme = useTheme();
  const [data, setData] = useState<Record<string, number>>({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3002/team");

        const grouped: Record<string, number> = {};

        res.data.forEach((item: TeamMember) => {
          if (!item.country) return;
          grouped[item.country] = (grouped[item.country] || 0) + 1;
        });

        setData(grouped);
      } catch (error) {
        console.error("Error fetching team data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="h-800px w-full">
      {/* TITLE */}
      <PageHeader title="World Map" subtitle="Team distribution by country" />
      {/* MAP */}
      <ComposableMap
        style={{
          background: theme.palette.background.paper, // 👈 background theme
        }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const name = geo.properties.name;
              const count = data[name] || 0;

              // 🎨 THEME-BASED COLORS
              let fillColor =
                theme.palette.mode === "dark"
                  ? "#374151" // dark default
                  : "#e5e7eb"; // light default

              if (count >= 5) fillColor = theme.palette.primary.dark;
              else if (count >= 3) fillColor = theme.palette.primary.main;
              else if (count > 0) fillColor = theme.palette.primary.light;

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={fillColor}
                  stroke={theme.palette.divider}
                  data-tooltip-id="map"
                  data-tooltip-content={`${name} (${count})`}
                  style={{
                    default: { outline: "none" },
                    hover: {
                      outline: "none",
                      filter: "brightness(1.1)",
                      cursor: "pointer",
                    },
                    pressed: { outline: "none" },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      <Tooltip
        id="map"
        style={{
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary,
        }}
      />
    </div>
  );
}
