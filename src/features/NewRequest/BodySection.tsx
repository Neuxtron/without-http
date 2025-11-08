import { Tabs, Tab } from "@mui/material";
import { useRef, useState, type RefObject } from "react";
import Collapsable from "../../_components/Collapsable";
import JsonTabView from "./JsonTabView";

interface BodySectionProps {
  requestBody: RefObject<string | FormData | null>
}
export default function BodySection({ requestBody }: BodySectionProps) {
  //-------/ Hooks /-------/
  const [value, setValue] = useState<number>(0);
  const jsonBody = useRef("")
  
  //-------/ Helpers /-------/
  const handleChange = (_: any, newValue: number) => {
    setValue(newValue);
  };
  const onJsonChange = (value: string) => {
    jsonBody.current = value
    requestBody.current = value
  }

  /**
   * Make sure to update parent's value when adding
   * a new body type
   */
  if (value === 0) {
    requestBody.current = null
  }
  if (value === 1) {
    requestBody.current = jsonBody.current
  }
  
  return (
    <Collapsable title="Request Body">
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
        <JsonTabView onJsonChange={onJsonChange} />
      </TabPanel>
    </div>
    </Collapsable>
  )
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
      <div className={`p-2 min-h-52 ${selected ? "" : "hidden"}`}>
        {children}
      </div>
    </div>
  );
}