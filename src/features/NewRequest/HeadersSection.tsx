import { createRef, type Dispatch, type SetStateAction } from "react";
import Collapsable from "../../_components/Collapsable";
import styles from "./styles.module.scss"
import { MdAdd, MdOutlineDelete } from "react-icons/md";
import type RequestHeaders from "../../types/RequestHeaders";
import { v4 } from "uuid";
import { IconButton } from "@mui/material";

interface HeadersSectionProps {
  requestHeaders: RequestHeaders[]
  setRequestHeaders: Dispatch<SetStateAction<RequestHeaders[]>>
}
export default function HeadersSection({ requestHeaders, setRequestHeaders }: HeadersSectionProps) {
  const addHeaders = () => {
    const refs = [createRef<HTMLInputElement>(), createRef<HTMLInputElement>()]
    const newHeaders: RequestHeaders = { id: v4(), refs }
    setRequestHeaders((prev) => [...prev, newHeaders])
  }
  // OPTIMIZE: usecallback
  const removeHeaders = (removeIndex: number) => {
    setRequestHeaders((prev) => {
      console.log(removeIndex)
      return prev.filter((_, index) => index !== removeIndex)
    })
  }
  
  return (
    <Collapsable title="Request Headers" defaultCollapsed={false}>
      <table className={styles.headersTable}>
        <tbody>
          {requestHeaders.map((header, index) => {
            return (
              <tr key={header.id}>
                <td><input ref={header.refs[0]} type="text" /></td>
                <td>
                  <div className="flex">
                    <input ref={header.refs[1]} type="text" />

                    <IconButton
                      id={`header-${index}`}
                      onClick={() => removeHeaders(index)}
                    >
                      <MdOutlineDelete
                        className="text-red-400"
                        size={20}
                      />
                    </IconButton>
                  </div>
                </td>
              </tr>
            )
          })}
          <tr>
            <td colSpan={2}>
              <button
                className="w-full text-lg flex justify-center py-1 duration-100 hover:bg-white/10"
                onClick={addHeaders}
              >
                <MdAdd />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </Collapsable>
  )
}
