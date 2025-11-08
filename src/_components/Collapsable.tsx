import { useState, type ReactNode } from "react"
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md"

interface CollapsableProps {
  title: string
  children?: ReactNode
  defaultCollapsed?: boolean
}
export default function Collapsable({ title, children, defaultCollapsed = true }: CollapsableProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  
  const toggleCollapse = () => setCollapsed((prev) => !prev)
  
  return (
    <div className="pt-4 relative border-b border-neutral-700">
      <button
        className="
          flex items-center cursor-pointer py-1 text-white/40
          outline-none pl-2 pr-8 mb-2
        "
        onClick={toggleCollapse}
      >
        <CollapsableArrow
          collapsed={collapsed}
          className="absolute -translate-x-6 text-lg"
        />
        <p>{title}</p>
      </button>
      
      <span className={collapsed ? "": "hidden"}>
        {children}
      </span>
    </div>
  )
}

interface CollapsableArrowProps {
  collapsed: boolean
  className?: string
}
function CollapsableArrow({ collapsed, className }: CollapsableArrowProps) {
  if (collapsed) {
    return (
      <span className={className}>
        <MdKeyboardArrowDown />
      </span>
    )
  }
  return (
    <span className={className}>
      <MdKeyboardArrowRight />
    </span>
  )
}