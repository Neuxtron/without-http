import ReactCodeMirror from "@uiw/react-codemirror";
import { json } from "@codemirror/lang-json"
import { syntaxHighlighting } from "@codemirror/language";
import { jsonHighlightStyle } from "../../_lib/constants";
import { getStatusBgTw, getStatusTextTw } from "../../_lib/helpers";

interface ResponseSectionProps {
  responseBody: string
  statusCode: number | null
}
export default function ResponseSection({ responseBody, statusCode }: ResponseSectionProps) {
  return (
    <>
      <div className="flex items-center pb-2 pt-8">
        <p className="text-white/40">
          Response
        </p>
        {statusCode && (
          <div className={`
            py-2 px-4 rounded-lg h-fit ml-auto
            ${getStatusBgTw(statusCode)} ${getStatusTextTw(statusCode)}
          `}>
           Status: {statusCode} 
          </div>
        )}
      </div>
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
    </>
  )
}
