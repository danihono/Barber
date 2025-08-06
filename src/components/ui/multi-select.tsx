"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Check, X, ChevronsUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "./scroll-area"

export type Option = {
  value: string
  label: string
}

interface MultiSelectProps {
  options: Option[]
  selected: string[]
  onChange: (selected: string[]) => void
  className?: string
  placeholder?: string
}

function MultiSelect({
  options,
  selected,
  onChange,
  className,
  placeholder = "Selecione...",
  ...props
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false)

  const handleSelect = (value: string) => {
    const newSelected = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value]
    onChange(newSelected)
  }

  return (
    <Popover open={open} onOpenChange={setOpen} {...props}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("w-full justify-between h-auto min-h-10", className)}
          onClick={() => setOpen(!open)}
        >
          <div className="flex gap-1 flex-wrap">
            {selected.length > 0 ? (
              selected.map((value) => {
                const option = options.find((opt) => opt.value === value)
                return (
                  <Badge
                    key={value}
                    variant="secondary"
                    className="mr-1"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleSelect(value)
                    }}
                  >
                    {option?.label}
                    <X className="ml-1 h-3 w-3" />
                  </Badge>
                )
              })
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
          </div>
          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <ScrollArea className="max-h-72">
           <div className="p-1">
             {options.map((option) => (
                <Button
                    variant="ghost"
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    className="w-full justify-start font-normal gap-2"
                >
                    <div className="w-4 h-4 flex items-center justify-center">
                         <Check
                            className={cn(
                            "h-4 w-4",
                            selected.includes(option.value)
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                        />
                    </div>
                    {option.label}
                </Button>
            ))}
           </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}

export { MultiSelect }
export type { Option }
