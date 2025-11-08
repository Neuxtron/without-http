import { createRef, useRef, useState } from "react"
import ReactCodeMirror from "@uiw/react-codemirror"
import { json } from "@codemirror/lang-json"
import { syntaxHighlighting } from "@codemirror/language";
import { httpMethods, jsonHighlightStyle } from "../../_lib/constants";
import UrlSection from "./UrlSection"
import HeadersSection from "./HeadersSection.tsx"
import type RequestHeaders from "../../types/RequestHeaders.ts"
import BodySection from "./BodySection.tsx"
import { v4 } from "uuid";

export default function NewRequestPage() {
  //-------/ Hooks /-------/
  const urlRef = createRef<HTMLInputElement>()
  const [methodIndex, setMethodIndex] = useState(0)
  const [requestHeaders, setRequestHeaders] = useState<RequestHeaders[]>([{
    id: v4(),
    refs: [createRef(), createRef()]
  }])
  const requestBody = useRef<null | string | FormData>(null)
  const [responseBody, setResponseBody] = useState("")

  //-------/ Helpers /-------/
  const sendRequest = async () => {
    const url = urlRef.current!.value
    const method = httpMethods[methodIndex]
    const headers: { [key: string]: string } = {}
    requestHeaders.forEach((header) => {
      const key = header.refs[0].current!.value
      const value = header.refs[1].current!.value
      headers[key] = value
    })
    const body = method !== "GET" ? requestBody.current : null

    if (!url) return

    console.log("URL:", url)
    console.log("METHOD", method)
    console.log("HEADERS:", headers)
    console.log("BODY:", requestBody.current)
    
    const response = await fetch(url, { headers, method, body })
    const data = await response.json()
    setResponseBody(JSON.stringify(data, null, 2))
  }

  return (
    <>
      {/* URL Section */}
      <UrlSection
        ref={urlRef}
        methodIndex={methodIndex}
        setMethodIndex={setMethodIndex}
        sendRequest={sendRequest}
      />

      <div className="p-8 pt-0">
        {/* Request Headers Section */}
        <HeadersSection
          requestHeaders={requestHeaders}
          setRequestHeaders={setRequestHeaders}
        />

        {/* Request Body Section */}
        <BodySection requestBody={requestBody} />

        {/* Response Section */}
        <p className="text-white/40 pb-2 pt-8">
          Response
        </p>
        <ReactCodeMirror
          style={{
            padding: "12px 0",
            backgroundColor: "#222",
            userSelect: "auto"
          }}
          editable={false}
          value={responseBody}
          extensions={[
            json(),
            syntaxHighlighting(jsonHighlightStyle),
          ]}
        />
      </div>
    </>
  )
}