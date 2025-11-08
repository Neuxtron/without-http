import { useState } from "react"
import BodyTabs from "./BodyTabs"
import Collapsable from "../../_components/Collapsable"
import ReactCodeMirror from "@uiw/react-codemirror"
import { json } from "@codemirror/lang-json"
import { syntaxHighlighting } from "@codemirror/language";
import { jsonHighlightStyle } from "../../_lib/constants";
import UrlSection from "./UrlSection"
import HeadersSection from "./HeadersSection.tsx"
import type RequestHeaders from "../../types/RequestHeaders.ts"

export default function NewRequestPage() {
  //-------/ State /-------/
  const [methodIndex, setMethodIndex] = useState(0)
  const [requestHeaders, setRequestHeaders] = useState<RequestHeaders[]>([])

  return (
    <div className="p-8">

      {/* URL Section */}
      <UrlSection
        methodIndex={methodIndex}
        setMethodIndex={setMethodIndex}
      />

      {/* Header Section */}
      <HeadersSection
        requestHeaders={requestHeaders}
        setRequestHeaders={setRequestHeaders}
      />

      {/* Body Section */}
      <Collapsable title="Request Body">
        <BodyTabs />
      </Collapsable>

      {/* Response Section */}
      <p className="text-white/40 pb-2 pt-8">
        Response
      </p>
      {/* TODO: response auto formatted json / html */}
      <ReactCodeMirror
        style={{
          padding: "12px 0",
          backgroundColor: "#222",
          userSelect: "auto"
        }}
        editable={false}
        value="sakbfkajsnk"
        extensions={[
          json(),
          syntaxHighlighting(jsonHighlightStyle),
        ]}
      />
    </div>
  )
}