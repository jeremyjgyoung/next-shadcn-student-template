"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod/v3"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from "@/components/ui/field"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import type { ComponentDemoBundle } from "@/lib/component-types"
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

const commonProps = [
  {
    name: "className",
    type: "string",
    description: "Additional Tailwind classes.",
  },
] as const

/** Buttons trigger actions and come in several sizes and variants. */
function ButtonDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>Enroll</Button>
      <Button variant="secondary">Save draft</Button>
      <Button variant="outline">Syllabus</Button>
      <Button variant="ghost" size="sm">
        Help
      </Button>
    </div>
  )
}

const buttonCode = `import { Button } from "@/components/ui/button"

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>Enroll</Button>
      <Button variant="secondary">Save draft</Button>
      <Button variant="outline">Syllabus</Button>
      <Button variant="ghost" size="sm">Help</Button>
    </div>
  )
}`

/** Groups related buttons for toolbars and segmented actions. */
function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="outline" size="sm">
        Week
      </Button>
      <Button variant="outline" size="sm">
        Month
      </Button>
      <Button variant="outline" size="sm">
        Semester
      </Button>
    </ButtonGroup>
  )
}

const buttonGroupCode = `import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="outline" size="sm">Week</Button>
      <Button variant="outline" size="sm">Month</Button>
      <Button variant="outline" size="sm">Semester</Button>
    </ButtonGroup>
  )
}`

/** Binary choice control for forms and settings. */
function CheckboxDemo() {
  const [checked, setChecked] = React.useState(true)
  return (
    <div className="flex items-center space-x-2">
      <Checkbox
        id="honor"
        checked={checked}
        onCheckedChange={(v) => setChecked(v === true)}
      />
      <Label htmlFor="honor">I agree to the academic integrity policy</Label>
    </div>
  )
}

const checkboxCode = `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function CheckboxDemo() {
  return (
    <div className="flex items-center space-x-2">
      <Checkbox id="honor" />
      <Label htmlFor="honor">I agree to the academic integrity policy</Label>
    </div>
  )
}`

/** Filterable list with free text — useful for course or building search. */
function ComboboxDemo() {
  return (
    <div className="w-full max-w-sm">
      <Combobox>
        <ComboboxInput placeholder="Search study rooms…" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxItem value="north-1">North Hall — Room 104</ComboboxItem>
            <ComboboxItem value="north-2">North Hall — Room 210</ComboboxItem>
            <ComboboxItem value="lib-1">Library — Group study A</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

const comboboxCode = `import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

export function ComboboxDemo() {
  return (
    <Combobox>
      <ComboboxInput placeholder="Search study rooms…" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxItem value="north-1">North Hall — Room 104</ComboboxItem>
          <ComboboxItem value="north-2">North Hall — Room 210</ComboboxItem>
          <ComboboxItem value="lib-1">Library — Group study A</ComboboxItem>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}`

/** Date picker pairs a calendar with a popover for due dates and deadlines. */
function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline" className="w-full max-w-xs justify-start text-left font-normal" />
        }
      >
        <CalendarIcon className="mr-2 size-4" />
        {date ? format(date, "PPP") : "Pick a date"}
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </PopoverContent>
    </Popover>
  )
}

const datePickerCode = `import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <CalendarIcon className="mr-2 size-4" />
        {date ? format(date, "PPP") : "Pick a date"}
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </PopoverContent>
    </Popover>
  )
}`

/** Field primitives structure labels, descriptions, and errors for inputs. */
function FieldDemo() {
  return (
    <FieldSet className="max-w-md space-y-4">
      <FieldLegend>Notification preferences</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">Student email</FieldLabel>
          <Input id="email" type="email" placeholder="you@university.edu" />
          <FieldDescription>
            We send deadlines and grade posts here.
          </FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}

const fieldCode = `import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function FieldDemo() {
  return (
    <FieldSet className="max-w-md space-y-4">
      <FieldLegend>Notification preferences</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">Student email</FieldLabel>
          <Input id="email" type="email" placeholder="you@university.edu" />
          <FieldDescription>We send deadlines and grade posts here.</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}`

const registrationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  studentId: z.string().regex(/^\d{6}$/, "Use your 6-digit ID."),
})

type RegistrationValues = z.infer<typeof registrationSchema>

/** Form connects react-hook-form + Zod for validated student registration. */
function FormDemo() {
  const form = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { name: "", studentId: "" },
  })

  function onSubmit(values: RegistrationValues) {
    console.info(values)
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-md space-y-4"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full name</FormLabel>
              <FormControl>
                <Input placeholder="Jordan Lee" {...field} />
              </FormControl>
              <FormDescription>As it appears on your ID card.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="studentId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Student ID</FormLabel>
              <FormControl>
                <Input inputMode="numeric" placeholder="123456" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit registration</Button>
      </form>
    </Form>
  )
}

const formCode = `import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod/v3"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const schema = z.object({
  name: z.string().min(2),
  studentId: z.string().regex(/^\\d{6}$/),
})

export function FormDemo() {
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { name: "", studentId: "" } })
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(console.log)} className="space-y-4 max-w-md">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full name</FormLabel>
              <FormControl>
                <Input placeholder="Jordan Lee" {...field} />
              </FormControl>
              <FormDescription>As on your ID card.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit registration</Button>
      </form>
    </Form>
  )
}`

/** Single-line text input for names, search, and short answers. */
function InputDemo() {
  return (
    <div className="w-full max-w-sm space-y-2">
      <Label htmlFor="course">Course code</Label>
      <Input id="course" placeholder="e.g. CS 201" />
    </div>
  )
}

const inputCode = `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function InputDemo() {
  return (
    <div className="w-full max-w-sm space-y-2">
      <Label htmlFor="course">Course code</Label>
      <Input id="course" placeholder="e.g. CS 201" />
    </div>
  )
}`

/** Input group adds prefixes, suffixes, and icons to a control. */
function InputGroupDemo() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon align="inline-start">
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="portal.example.edu/grades" />
    </InputGroup>
  )
}

const inputGroupCode = `import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"

export function InputGroupDemo() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon align="inline-start">
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="portal.example.edu/grades" />
    </InputGroup>
  )
}`

/** One-time passcode entry for verification flows. */
function InputOTPDemo() {
  return (
    <div className="space-y-2">
      <Label htmlFor="otp">2FA code</Label>
      <InputOTP maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  )
}

const inputOtpCode = `import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"

export function InputOTPDemo() {
  return (
    <div className="space-y-2">
      <Label>2FA code</Label>
      <InputOTP maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  )
}`

/** Accessible caption for a form control. */
function LabelDemo() {
  return (
    <div className="w-full max-w-sm space-y-2">
      <Label htmlFor="major">Declared major</Label>
      <Input id="major" placeholder="Computer Science" />
    </div>
  )
}

const labelCode = `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LabelDemo() {
  return (
    <div className="w-full max-w-sm space-y-2">
      <Label htmlFor="major">Declared major</Label>
      <Input id="major" placeholder="Computer Science" />
    </div>
  )
}`

/** Native HTML select styled to match the design system. */
function NativeSelectDemo() {
  return (
    <NativeSelect aria-label="Grading basis" className="w-full max-w-xs">
      <NativeSelectOption value="">Choose grading basis</NativeSelectOption>
      <NativeSelectOption value="letter">Letter grade (A–F)</NativeSelectOption>
      <NativeSelectOption value="pnp">Pass / No pass</NativeSelectOption>
      <NativeSelectOption value="audit">Audit</NativeSelectOption>
    </NativeSelect>
  )
}

const nativeSelectCode = `import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"

export function NativeSelectDemo() {
  return (
    <NativeSelect aria-label="Grading basis" className="w-full max-w-xs">
      <NativeSelectOption value="">Choose grading basis</NativeSelectOption>
      <NativeSelectOption value="letter">Letter grade (A–F)</NativeSelectOption>
      <NativeSelectOption value="pnp">Pass / No pass</NativeSelectOption>
    </NativeSelect>
  )
}`

/** Radio groups pick one option from a short list. */
function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="in-person" className="max-w-sm gap-3">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="in-person" id="r1" />
        <Label htmlFor="r1">In-person lecture</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="hybrid" id="r2" />
        <Label htmlFor="r2">Hybrid</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="async" id="r3" />
        <Label htmlFor="r3">Async online</Label>
      </div>
    </RadioGroup>
  )
}

const radioGroupCode = `import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="in-person" className="gap-3">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="in-person" id="r1" />
        <Label htmlFor="r1">In-person lecture</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="hybrid" id="r2" />
        <Label htmlFor="r2">Hybrid</Label>
      </div>
    </RadioGroup>
  )
}`

/** Styled select menu for choosing from a list. */
function SelectDemo() {
  return (
    <Select defaultValue="fall">
      <SelectTrigger className="w-full max-w-xs">
        <SelectValue placeholder="Term" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="fall">Fall 2026</SelectItem>
        <SelectItem value="spring">Spring 2027</SelectItem>
        <SelectItem value="summer">Summer 2027</SelectItem>
      </SelectContent>
    </Select>
  )
}

const selectCode = `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function SelectDemo() {
  return (
    <Select defaultValue="fall">
      <SelectTrigger className="w-full max-w-xs">
        <SelectValue placeholder="Term" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="fall">Fall 2026</SelectItem>
        <SelectItem value="spring">Spring 2027</SelectItem>
      </SelectContent>
    </Select>
  )
}`

/** Slider picks a numeric value along a track — e.g. weekly study hours. */
function SliderDemo() {
  const [hours, setHours] = React.useState([12])
  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Study hours per week</span>
        <span className="tabular-nums text-muted-foreground">{hours[0]}h</span>
      </div>
      <Slider
        value={hours}
        onValueChange={(v) => setHours(Array.isArray(v) ? [...v] : [v])}
        max={40}
        step={1}
        className="w-full"
      />
    </div>
  )
}

const sliderCode = `import * as React from "react"
import { Slider } from "@/components/ui/slider"

export function SliderDemo() {
  const [hours, setHours] = React.useState([12])
  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Study hours per week</span>
        <span className="tabular-nums">{hours[0]}h</span>
      </div>
      <Slider value={hours} onValueChange={setHours} max={40} step={1} />
    </div>
  )
}`

/** Switch toggles a boolean setting on or off. */
function SwitchDemo() {
  const [on, setOn] = React.useState(true)
  return (
    <div className="flex items-center space-x-2">
      <Switch id="announce" checked={on} onCheckedChange={setOn} />
      <Label htmlFor="announce">Email me when a new grade is posted</Label>
    </div>
  )
}

const switchCode = `import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function SwitchDemo() {
  return (
    <div className="flex items-center space-x-2">
      <Switch id="announce" />
      <Label htmlFor="announce">Email me when a new grade is posted</Label>
    </div>
  )
}`

/** Multi-line text for essays, notes, and feedback. */
function TextareaDemo() {
  return (
    <div className="w-full max-w-md space-y-2">
      <Label htmlFor="reflection">Weekly reflection</Label>
      <Textarea
        id="reflection"
        placeholder="What did you learn in lab this week?"
        rows={4}
      />
    </div>
  )
}

const textareaCode = `import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function TextareaDemo() {
  return (
    <div className="w-full max-w-md space-y-2">
      <Label htmlFor="reflection">Weekly reflection</Label>
      <Textarea
        id="reflection"
        placeholder="What did you learn in lab this week?"
        rows={4}
      />
    </div>
  )
}`

/** Toggle is a pressed/unpressed button, often for formatting tools. */
function ToggleDemo() {
  return (
    <Toggle aria-label="Highlight" pressed>
      Highlight
    </Toggle>
  )
}

const toggleCode = `import { Toggle } from "@/components/ui/toggle"

export function ToggleDemo() {
  return (
    <Toggle aria-label="Highlight" pressed>
      Highlight
    </Toggle>
  )
}`

/** Toggle group selects one or many options in a related set. */
function ToggleGroupDemo() {
  return (
    <ToggleGroup multiple variant="outline" size="sm">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

const toggleGroupCode = `import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function ToggleGroupDemo() {
  return (
    <ToggleGroup multiple variant="outline" size="sm">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}`

/** List row layout for dense metadata (e.g. search results). */
function ItemDemo() {
  return (
    <Item variant="outline" className="max-w-md">
      <ItemContent>
        <ItemTitle>Office hours</ItemTitle>
        <ItemDescription>Wed 2–4 PM · TA: Alex Kim</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          Add to calendar
        </Button>
      </ItemActions>
    </Item>
  )
}

const itemCode = `import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"

export function ItemDemo() {
  return (
    <Item variant="outline" className="max-w-md">
      <ItemContent>
        <ItemTitle>Office hours</ItemTitle>
        <ItemDescription>Wed 2–4 PM · TA: Alex Kim</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">Add to calendar</Button>
      </ItemActions>
    </Item>
  )
}`

export const formsDemos: ComponentDemoBundle[] = [
  {
    slug: "button",
    name: "Button",
    category: "Forms",
    description: "Primary action control with variants and sizes.",
    code: buttonCode,
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
        default: '"default"',
        description: "Visual style.",
      },
      {
        name: "size",
        type: '"default" | "xs" | "sm" | "lg" | "icon" | ...',
        default: '"default"',
        description: "Height and padding.",
      },
    ],
    Demo: ButtonDemo,
  },
  {
    slug: "button-group",
    name: "Button Group",
    category: "Forms",
    description: "Groups adjacent buttons for segmented controls.",
    code: buttonGroupCode,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Stack direction.",
      },
    ],
    Demo: ButtonGroupDemo,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    category: "Forms",
    description: "Binary choice for forms and consent.",
    code: checkboxCode,
    props: [
      {
        name: "checked",
        type: "boolean | \"indeterminate\"",
        description: "Controlled checked state.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description: "Change handler.",
      },
    ],
    Demo: CheckboxDemo,
  },
  {
    slug: "combobox",
    name: "Combobox",
    category: "Forms",
    description: "Searchable list with keyboard navigation.",
    code: comboboxCode,
    props: [...commonProps],
    Demo: ComboboxDemo,
  },
  {
    slug: "date-picker",
    name: "Date Picker",
    category: "Forms",
    description: "Calendar plus popover for date selection.",
    code: datePickerCode,
    props: [
      {
        name: "mode",
        type: '"single" | "range" | "multiple"',
        default: '"single"',
        description: "Calendar selection mode (on Calendar).",
      },
    ],
    Demo: DatePickerDemo,
  },
  {
    slug: "field",
    name: "Field",
    category: "Forms",
    description: "Accessible field layout with label and description slots.",
    code: fieldCode,
    props: [...commonProps],
    Demo: FieldDemo,
  },
  {
    slug: "form",
    name: "Form",
    category: "Forms",
    description: "react-hook-form helpers with context for each field.",
    code: formCode,
    props: [
      {
        name: "control",
        type: "Control<TFieldValues>",
        description: "From useForm — wires field state.",
      },
      {
        name: "name",
        type: "FieldPath<TFieldValues>",
        description: "Field path in the schema.",
      },
    ],
    Demo: FormDemo,
  },
  {
    slug: "input",
    name: "Input",
    category: "Forms",
    description: "Single-line text input.",
    code: inputCode,
    props: [
      {
        name: "type",
        type: "HTMLInputTypeAttribute",
        default: '"text"',
        description: "Native input type.",
      },
    ],
    Demo: InputDemo,
  },
  {
    slug: "input-group",
    name: "Input Group",
    category: "Forms",
    description: "Groups inputs with addons and icons.",
    code: inputGroupCode,
    props: [...commonProps],
    Demo: InputGroupDemo,
  },
  {
    slug: "input-otp",
    name: "Input OTP",
    category: "Forms",
    description: "Slot-based OTP entry for verification codes.",
    code: inputOtpCode,
    props: [
      {
        name: "maxLength",
        type: "number",
        description: "Total number of characters.",
      },
    ],
    Demo: InputOTPDemo,
  },
  {
    slug: "item",
    name: "Item",
    category: "Forms",
    description: "Structured row for list-like content with actions.",
    code: itemCode,
    props: [
      {
        name: "variant",
        type: '"default" | "outline" | "muted"',
        default: '"default"',
        description: "Visual style.",
      },
    ],
    Demo: ItemDemo,
  },
  {
    slug: "label",
    name: "Label",
    category: "Forms",
    description: "Caption for a control; use htmlFor to associate with inputs.",
    code: labelCode,
    props: [
      {
        name: "htmlFor",
        type: "string",
        description: "ID of the labeled control.",
      },
    ],
    Demo: LabelDemo,
  },
  {
    slug: "native-select",
    name: "Native Select",
    category: "Forms",
    description: "Styled native select for simple option lists.",
    code: nativeSelectCode,
    props: [
      {
        name: "size",
        type: '"sm" | "default"',
        default: '"default"',
        description: "Control height.",
      },
    ],
    Demo: NativeSelectDemo,
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    category: "Forms",
    description: "Pick exactly one option from a set.",
    code: radioGroupCode,
    props: [
      {
        name: "value",
        type: "string",
        description: "Controlled selected value.",
      },
    ],
    Demo: RadioGroupDemo,
  },
  {
    slug: "select",
    name: "Select",
    category: "Forms",
    description: "Custom dropdown with keyboard support.",
    code: selectCode,
    props: [
      {
        name: "value",
        type: "string",
        description: "Controlled value.",
      },
    ],
    Demo: SelectDemo,
  },
  {
    slug: "slider",
    name: "Slider",
    category: "Forms",
    description: "Drag a thumb to pick a numeric value.",
    code: sliderCode,
    props: [
      {
        name: "max",
        type: "number",
        default: "100",
        description: "Maximum value.",
      },
      {
        name: "step",
        type: "number",
        default: "1",
        description: "Increment between stops.",
      },
    ],
    Demo: SliderDemo,
  },
  {
    slug: "switch",
    name: "Switch",
    category: "Forms",
    description: "Binary toggle for settings.",
    code: switchCode,
    props: [
      {
        name: "checked",
        type: "boolean",
        description: "Controlled on/off state.",
      },
    ],
    Demo: SwitchDemo,
  },
  {
    slug: "textarea",
    name: "Textarea",
    category: "Forms",
    description: "Multi-line text for longer answers.",
    code: textareaCode,
    props: [
      {
        name: "rows",
        type: "number",
        description: "Visible row count hint.",
      },
    ],
    Demo: TextareaDemo,
  },
  {
    slug: "toggle",
    name: "Toggle",
    category: "Forms",
    description: "Two-state button, often for formatting.",
    code: toggleCode,
    props: [
      {
        name: "pressed",
        type: "boolean",
        description: "Controlled pressed state.",
      },
    ],
    Demo: ToggleDemo,
  },
  {
    slug: "toggle-group",
    name: "Toggle Group",
    category: "Forms",
    description: "Multiple related toggles in one toolbar.",
    code: toggleGroupCode,
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        description: "Whether one or many toggles can be active.",
      },
    ],
    Demo: ToggleGroupDemo,
  },
]
