import { Popover, Button } from "@mui/material";
import { MdArrowDropDown } from "react-icons/md";
import { httpMethods } from "../../_lib/constants";
import { useState, type Dispatch, type MouseEventHandler, type SetStateAction } from "react";

interface UrlSectionProps {
  methodIndex: number
  setMethodIndex: Dispatch<SetStateAction<number>>
}
export default function UrlSection({ methodIndex, setMethodIndex }: UrlSectionProps) {
  //-------/ State /-------/
  const [methodsAnchor, setMethodsAnchor] = useState<HTMLButtonElement | null>(null)
  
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

  return (
    <div className="flex">
      <input
        type="text"
        className="flex-1 bg-white/5 outline-none text-white py-2 px-4"
        placeholder="Enter request URL"
      />

      <div className="mx-2 flex w-24 justify-center">
        <button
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

      <Button variant="contained" color="primary">Send</Button>
    </div>
  )
}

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