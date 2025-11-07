import { Tabs, Tab } from "@mui/material";
import { useState } from "react";
import JsonTabView from "./JsonTabView";

export default function BodyTabs() {
  const [value, setValue] = useState<number>(0);

  const handleChange = (_: any, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div className="w-full">
      {/* Tabs */}
      <Tabs
        value={value}
        onChange={handleChange}
        textColor="inherit"
        sx={{
          "& .MuiTabs-indicator": {
            backgroundColor: "white",
          },
          "& .MuiTab-root": {
            color: "white",
          },
        }}
      >
        <Tab label="None" />
        <Tab label="JSON" />
      </Tabs>

      {/* Tab Views */}
      <TabPanel value={value} index={0}>
        <p className="text-white/30 text-center p-4 text-sm italic">
          No body provided
        </p>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <JsonTabView />
      </TabPanel>
    </div>
  );
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  const selected = value === index

  return (
    <div
      role="tabpanel"
      hidden={!selected}
      {...other}
    >
      <div className={`p-2 min-h-64 ${selected ? "" : "hidden"}`}>
        {children}
      </div>
    </div>
  );
}