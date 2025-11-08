import { Popover, Button, LinearProgress } from "@mui/material";
import { MdArrowDropDown } from "react-icons/md";
import { httpMethods } from "../../_lib/constants";
import { forwardRef, useEffect, useState, type Dispatch, type FormEventHandler, type MouseEventHandler, type SetStateAction } from "react";
import { getStatusTextTw } from "../../_lib/helpers";

interface UrlSectionProps {
  methodIndex: number
  setMethodIndex: Dispatch<SetStateAction<number>>
  sendRequest: () => void
  loading: boolean
  statusCode: number | null
}
const UrlSection = forwardRef<HTMLInputElement, UrlSectionProps>((props: UrlSectionProps, urlRef) => {
  const { methodIndex, setMethodIndex, sendRequest, loading, statusCode } = props

  //-------/ State /-------/
  const [methodsAnchor, setMethodsAnchor] = useState<HTMLButtonElement | null>(null)
  const progressValue = useProgressValue(loading)

  //-------/ Constants /-------/
  const methodTwColors = [
    "text-green-300",
    "text-yellow-200",
    "text-blue-300",
    "text-red-400",
  ]
  const openMethods = Boolean(methodsAnchor);

  //-------/ Helpers /-------/
  const quickChangeHttpMethod = () => {
    if (methodIndex >= 3) {
      setMethodIndex(0)
      return
    }
    setMethodIndex((prev) => prev + 1)
  }
  const changeHttpMethod = (newIndex: number) => {
    setMethodIndex(newIndex)
    setMethodsAnchor(null)
  }

  const handleOpenMethods: MouseEventHandler<HTMLButtonElement> = (e) => {
    setMethodsAnchor(e.currentTarget)
  }
  const handleCloseMethods = () => {
    setMethodsAnchor(null)
  }

  const handleSubmit: FormEventHandler = (e) => {
    e.preventDefault()
    sendRequest()
  }

  const getStatusBorderTw = () => {
    if (!statusCode || loading) return "border-neutral-700"
    if (statusCode < 300) return "border-green-400"
    if (statusCode < 400) return "border-blue-400"
    return "border-red-400"
  }

  return (
    <form
      className={`
        flex sticky top-0 bg-background py-4 px-6 z-1 border-b
        ${getStatusBorderTw()}
      `}
      onSubmit={handleSubmit}
    >
      {/* URL Input */}
      <input
        ref={urlRef}
        type="text"
        className="flex-1 bg-white/5 outline-none text-white py-2 px-4"
        placeholder="Enter request URL"
      />

      {/* HTTP Method */}
      <div className="mx-2 flex w-24 justify-center">
        <button
          type="button"
          className={`
              px-2
              ${methodTwColors[methodIndex]}
            `}
          onClick={quickChangeHttpMethod}
        >
          {httpMethods[methodIndex]}
        </button>
        <button
          className="duration-200 hover:bg-white/20"
          type="button"
          onClick={handleOpenMethods}
        >
          <MdArrowDropDown size={24} />
        </button>
        <Popover
          open={openMethods}
          onClose={handleCloseMethods}
          anchorEl={methodsAnchor}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          slotProps={{
            paper: {
              className: "bg-[#222]!"
            }
          }}
        >
          <div className="text-white">
            {httpMethods.map((method, index) => {
              return (
                <HttpMethodItem
                  key={index}
                  name={method}
                  index={index}
                  setIndex={changeHttpMethod}
                  twColor={methodTwColors[index]}
                />
              )
            })}
          </div>
        </Popover>
      </div>

      {/* Send Button */}
      <Button
        variant="contained"
        color="primary"
        type="submit"
      >
        Send
      </Button>

      {/* Loading Indicator */}
      {loading || statusCode && (
        <span className={`
          w-full absolute bottom-0 left-0
          ${loading ? "text-white" : getStatusTextTw(statusCode)}
        `}>
          <LinearProgress
            color="inherit"
            variant={loading ? "indeterminate" : "determinate"}
            value={progressValue}
            sx={{
              height: 1.2,
              backgroundColor: "transparent",
              "&.MuiLinearProgress-root": {
                backgroundColor: "transparent",
              },
              "& .MuiLinearProgress-bar": {
                transition: "transform .8s ease-out",
              }
            }}
          />
        </span>
      )}
    </form>
  )
})

interface HttpMethodItemProps {
  name: string
  twColor: string
  setIndex: (index: number) => void
  index: number
}
function HttpMethodItem({ name, twColor, index, setIndex }: HttpMethodItemProps) {
  const handleClick = () => setIndex(index)

  return (
    <button
      className={`
        w-24 py-2 text-center flex flex-col duration-100 hover:bg-white/10
        ${twColor}
      `}
      onClick={handleClick}
    >
      {name}
    </button>
  )
}

function useProgressValue(loading: boolean) {
  const [progressValue, setProgressValue] = useState(0)
  
  useEffect(() => {
    loading ? setProgressValue(0) : setProgressValue(100)
  }, [loading])

  return progressValue
}

export default UrlSection