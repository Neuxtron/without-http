import { createRef, useRef, useState } from "react"
import { httpMethods } from "../../_lib/constants";
import UrlSection from "./UrlSection"
import HeadersSection from "./HeadersSection.tsx"
import type RequestHeaders from "../../types/RequestHeaders.ts"
import BodySection from "./BodySection.tsx"
import { v4 } from "uuid";
import ResponseSection from "./ResponseSection.tsx";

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
  const [loading, setLoading] = useState(false)
  const [statusCode, setStatusCode] = useState<number | null>(null)

  //-------/ Helpers /-------/
  const sendRequest = async () => {
    let url = urlRef.current!.value
    if (!url.includes("http")) url = `http://${url}`
    const method = httpMethods[methodIndex]
    const headers: { [key: string]: string } = {}
    requestHeaders.forEach((header) => {
      const key = header.refs[0].current!.value
      const value = header.refs[1].current!.value
      if (key) headers[key] = value
    })
    const body = method !== "GET" ? requestBody.current : null

    if (!url) return

    console.log("URL:", url)
    console.log("METHOD", method)
    console.log("HEADERS:", headers)
    console.log("BODY:", requestBody.current)
    
    setLoading(true)
    try {
      const response = await fetch(url, { headers, method, body })
      const data = await response.json()
      setStatusCode(response.status)
      setResponseBody(JSON.stringify(data, null, 2))
    } catch (error) {
      console.error(error)
    }
    setLoading(false)
  }

  return (
    <>
      {/* URL Section */}
      <UrlSection
        ref={urlRef}
        methodIndex={methodIndex}
        setMethodIndex={setMethodIndex}
        sendRequest={sendRequest}
        loading={loading}
        statusCode={statusCode}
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
        <ResponseSection
          responseBody={responseBody}
          statusCode={statusCode}
        />
      </div>
    </>
  )
}