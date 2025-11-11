
import { cn } from "@/lib/utils"
import Image from "next/image"

interface LogoProps extends React.ComponentProps<"svg"> {
  logoUrl?: string;
}

export function Logo({ className, logoUrl, ...props }: LogoProps) {
  if (logoUrl) {
    return (
      <div className={cn("relative", className)} style={{height: '2rem', width: 'auto', aspectRatio: '4/1'}}>
         <Image
            src={logoUrl}
            alt="Space Engineering Logo"
            fill
            className="object-contain"
            sizes="10vw"
          />
      </div>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 100"
      className={cn("h-10", className)}
      {...props}
    >
      <g>
        {/* Top-left Green Box - House */}
        <rect x="5" y="5" width="40" height="40" rx="2" fill="none" stroke="#6EBE44" strokeWidth="3"/>
        <path d="M12 25 L25 12 L38 25" stroke="#6EBE44" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 25 V 40 H 35 V 25" stroke="#6EBE44" strokeWidth="3" fill="none" />
        <rect x="22" y="32" width="6" height="8" stroke="#6EBE44" strokeWidth="3" fill="none" />
      </g>
      <g>
        {/* Top-right Blue Box - Floor Plan */}
        <rect x="55" y="5" width="40" height="40" rx="2" fill="none" stroke="#00529B" strokeWidth="3"/>
        <path d="M62 12 h10 v8 h-10z m13 0 h8 v15 h-8z m-13 11 h10 v15 h-10z m13 3 h8 v12 h-8z" stroke="#00529B" strokeWidth="0" fill="#00529B" />
         <path d="M72 12 h3 M62 23 v3 M75 27 v3 M85 27 v-3" stroke="#00529B" strokeWidth="3" fill="none" />
      </g>
      <g>
        {/* Bottom-left Orange Box - Presentation */}
        <rect x="5" y="55" width="40" height="40" rx="2" fill="none" stroke="#F5821F" strokeWidth="3"/>
        <path d="M15 65 h15 v12 h-15z" stroke="#F5821F" strokeWidth="2" fill="none" />
        <circle cx="18" cy="83" r="2" fill="#F5821F" />
        <circle cx="25" cy="83" r="2" fill="#F5821F" />
        <circle cx="32" cy="83" r="2" fill="#F5821F" />
        <circle cx="22" cy="63" r="2.5" fill="#F5821F" />
        <path d="M22 65 l-4 5 m-1 -3 h10" stroke="#F5821F" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </g>
      <g>
        {/* Bottom-right Red Box - Circuit */}
        <rect x="55" y="55" width="40" height="40" rx="2" fill="none" stroke="#D42E12" strokeWidth="3"/>
        <path d="M65 85 v-15 a5 5 0 0 1 10 0 v15 M75 85 v-20 a5 5 0 0 1 10 0 v20" stroke="#D42E12" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <circle cx="65" cy="85" r="3" fill="#D42E12"/>
        <circle cx="75" cy="85" r="3" fill="#D42E12"/>
        <circle cx="85" cy="85" r="3" fill="#D42E12"/>
      </g>
      
      <text x="110" y="48" fontFamily="Poppins, sans-serif" fontSize="38" fontWeight="bold" fill="#000000" className="group-data-[collapsible=icon]:hidden">Space</text>
      <text x="110" y="82" fontFamily="Poppins, sans-serif" fontSize="38" fontWeight="bold" fill="#000000" className="group-data-[collapsible=icon]:hidden">Engineering</text>
    </svg>
  )
}
