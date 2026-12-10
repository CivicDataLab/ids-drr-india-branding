import Image from "next/image";

import cdlLogo from "../assets/partners/cdlofficiallogo.png";
import osdmaLogo from "../assets/partners/OSDMA_logo.jpg";

export function PartnerLogos() {
    return (
        <div className="flex flex-row items-center gap-3 md:gap-5">
            <Image src={cdlLogo} width={64} height={64} alt="CivicDataLab Logo" className="object-contain" />
            <Image
                src={osdmaLogo}
                width={64}
                height={64}
                alt="OSDMA Logo"
                className="rounded-full object-cover"
            />
        </div>
    );
}
