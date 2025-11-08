import type { RefObject } from "react"

export default interface RequestHeaders {
  id: string
  refs: RefObject<HTMLInputElement | null>[]
}