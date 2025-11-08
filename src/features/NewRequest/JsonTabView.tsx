import ReactCodeMirror from "@uiw/react-codemirror";
import { json, jsonParseLinter } from "@codemirror/lang-json";
import { linter, lintGutter } from "@codemirror/lint";
import { syntaxHighlighting } from "@codemirror/language";
import { jsonHighlightStyle } from "../../_lib/constants";

interface JsonTabViewProps {
  onJsonChange: (value: string) => void
}
export default function JsonTabView({ onJsonChange }: JsonTabViewProps) {
  return (
    <ReactCodeMirror
      style={{
        padding: "12px 0",
        backgroundColor: "#222",
      }}
      onChange={onJsonChange}
      extensions={[
        json(),
        syntaxHighlighting(jsonHighlightStyle),
        linter(jsonParseLinter()),
        lintGutter()
      ]}
    />
  )
}
