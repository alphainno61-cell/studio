import { cn } from "@/lib/utils"

export function Logo({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={cn("h-6 w-6", className)}
      {...props}
    >
      <g>
        <rect x="5" y="5" width="40" height="40" rx="2" fill="none" stroke="#6EBE44" strokeWidth="5"/>
        <path d="M12 25 L25 12 L38 25" stroke="#6EBE44" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 25 V40 H35 V25" stroke="#6EBE44" strokeWidth="5" fill="none" />
        <rect x="20" y="30" width="10" height="10" stroke="#6EBE44" strokeWidth="5" fill="none" />
      </g>
      <g>
        <rect x="55" y="5" width="40" height="40" rx="2" fill="none" stroke="#00529B" strokeWidth="5"/>
        <path d="M60 10 h20 v5 h-20z m0 10 h5 v10 h-5z m10 0 h15 v5 h-15z m-10 15 h10 v10 h-10z m15 -5 h10 v15 h-10z" stroke="#00529B" strokeWidth="5" fill="#00529B"/>
      </g>
      <g>
        <rect x="5" y="55" width="40" height="40" rx="2" fill="none" stroke="#F5821F" strokeWidth="5"/>
        <path d="M15 65 h10 l5 5 v5 h-15 v-10z M22 62.5 a2.5 2.5 0 1 1 0-5 a2.5 2.5 0 0 1 0 5z M15 78 a2 2 0 1 1 0 4 a2 2 0 0 1 0-4z m8 0 a2 2 0 1 1 0 4 a2 2 0 0 1 0-4z m8 0 a2 2 0 1 1 0 4 a2 2 0 0 1 0-4z" stroke="#F5821F" strokeWidth="2" fill="#F5821F" />
        <path d="M22 65 l5 2.5" stroke="#F5821F" strokeWidth="2" fill="none"/>
      </g>
      <g>
        <rect x="55" y="55" width="40" height="40" rx="2" fill="none" stroke="#D42E12" strokeWidth="5"/>
        <path d="M65 85 v-15 a5 5 0 0 1 10 0 v15 M75 85 v-20 a5 5 0 0 1 10 0 v20 M85 85 v-10" stroke="#D42E12" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <circle cx="65" cy="85" r="3" fill="#D42E12"/>
        <circle cx="75" cy="85" r="3" fill="#D42E12"/>
        <circle cx="85" cy="85" r="3" fill="#D42E12"/>
      </g>
    </svg>
  )
}
